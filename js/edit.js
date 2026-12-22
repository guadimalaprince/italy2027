/* 就地編輯層 + 跨裝置同步（行程／待辦／三餐三頁共用）
 *
 * 原始資料放在 GitHub 的 js/*.js 裡，這一層只存「差異」：哪個欄位被改成什麼、
 * 哪個待辦被刪掉。差異同時寫進兩個地方：
 *   1. localStorage —— 離線也看得到、而且寫入當下就生效，不必等網路
 *   2. Supabase 的 trip_edits 表 —— 讓手機改的東西，電腦也看得到
 * 合併規則是「每個欄位各自比時間，新的贏」。
 *
 * ⚠️ 這個網站是公開的 GitHub Pages，下面那把 key 一定會出現在網頁原始碼裡，
 *    所以寫進來的東西等同公開。不要在編輯框裡打訂位代號、PIN 或其他憑證。
 *
 * 安全性：編輯後的文字一律走各頁自己的 rich()／esc() 再輸出，不另開 innerHTML
 * 的後門，所以從伺服器拉回來的內容就算被動手腳，也只會被當成文字顯示。
 */
(function () {
  "use strict";

  var SUPA_URL = "https://mzhksmbboftzfkcxzqfx.supabase.co";
  var SUPA_KEY = "sb_publishable_QQvN4pjEMpJyIUVhpB-BNQ_Z33zHYgg";
  var TRIP_ID = "italy2027";
  var TABLE = SUPA_URL + "/rest/v1/trip_edits";
  var POLL_MS = 45000;

  var K_STATE = "italy2027_sync_v1";
  var K_OLD_EDIT = "italy2027_edits";     // 舊格式，開站時搬一次
  var K_OLD_DEL = "italy2027_deleted";

  /* state[key] = { v: 文字, d: 是否已刪除, t: 毫秒時間戳 } */
  var state = {};
  var bars = [];
  var redrawFns = [];
  var net = "idle";       // idle | syncing | ok | offline
  var pushTimer = null;
  // 「還沒推上去」的標記直接寫在 state[key].p，跟著 localStorage 一起存——
  // 存在記憶體的話，離線編輯後一重新整理就會忘記要推，下一次 pull 還會把它清掉。
  function isPending(k) { return !!(state[k] && state[k].p); }
  function pendingKeys() { return Object.keys(state).filter(isPending); }

  function loadState() {
    try { state = JSON.parse(localStorage.getItem(K_STATE)) || {}; }
    catch (e) { state = {}; }

    // 從舊版的兩支 key 搬過來（只做一次）
    var migrated = false;
    try {
      var oldE = JSON.parse(localStorage.getItem(K_OLD_EDIT) || "null");
      if (oldE) {
        Object.keys(oldE).forEach(function (k) {
          if (!state[k]) { state[k] = { v: oldE[k], d: false, t: 1 }; migrated = true; }
        });
        localStorage.removeItem(K_OLD_EDIT);
      }
      var oldD = JSON.parse(localStorage.getItem(K_OLD_DEL) || "null");
      if (oldD) {
        Object.keys(oldD).forEach(function (k) {
          state[k] = { v: (state[k] || {}).v, d: true, t: oldD[k] || 1 };
          migrated = true;
        });
        localStorage.removeItem(K_OLD_DEL);
      }
    } catch (e) {}
    if (migrated) saveState();
  }

  function saveState() {
    try { localStorage.setItem(K_STATE, JSON.stringify(state)); } catch (e) {}
  }

  /* ---------- 讀取 ---------- */
  function get(key, fallback) {
    var r = state[key];
    return (r && r.v !== undefined && r.v !== null) ? r.v : fallback;
  }
  function isEdited(key) {
    var r = state[key];
    return !!(r && r.v !== undefined && r.v !== null);
  }
  function isDeleted(key) { return !!(state[key] && state[key].d); }
  function countEdits() {
    return Object.keys(state).filter(function (k) { return isEdited(k); }).length;
  }
  function countDeleted() {
    return Object.keys(state).filter(function (k) { return state[k].d; }).length;
  }

  /* ---------- 寫入（先存本機，再排程推上去） ---------- */
  function put(key, patch) {
    var r = state[key] || {};
    if (patch.hasOwnProperty("v")) r.v = patch.v;
    if (patch.hasOwnProperty("d")) r.d = patch.d;
    r.t = Date.now();
    r.p = 1;
    state[key] = r;
    saveState();
    schedulePush();
    refreshBars();
  }
  function set(key, val) { put(key, { v: val }); }
  function clear(key) { put(key, { v: null }); }
  function del(key) { put(key, { d: true }); }
  function undelete(key) { put(key, { d: false }); }

  function resetAll() {
    state = {};
    saveState();
    setNet("syncing");
    req("DELETE", "?trip_id=eq." + TRIP_ID)
      .then(function () { setNet("ok"); })
      .catch(function () { setNet("offline"); });
    refreshBars();
  }

  /* ---------- Supabase REST ---------- */
  function req(method, path, body, extraHeaders) {
    var h = {
      "apikey": SUPA_KEY,
      "Authorization": "Bearer " + SUPA_KEY,
      "Content-Type": "application/json"
    };
    if (extraHeaders) Object.keys(extraHeaders).forEach(function (k) { h[k] = extraHeaders[k]; });
    return fetch(TABLE + (path || ""), {
      method: method,
      headers: h,
      body: body ? JSON.stringify(body) : undefined
    }).then(function (res) {
      if (!res.ok) return res.text().then(function (t) { throw new Error(res.status + " " + t); });
      return res.status === 204 ? null : res.json().catch(function () { return null; });
    });
  }

  function schedulePush() {
    if (pushTimer) clearTimeout(pushTimer);
    // 連打字幾個欄位時合併成一次請求
    pushTimer = setTimeout(push, 600);
  }

  function push() {
    pushTimer = null;
    var keys = pendingKeys();
    if (!keys.length) return;
    var rows = keys.map(function (k) {
      var r = state[k] || {};
      return { trip_id: TRIP_ID, key: k, value: (r.v === undefined ? null : r.v), deleted: !!r.d };
    });
    setNet("syncing");
    req("POST", "", rows, { "Prefer": "resolution=merge-duplicates,return=minimal" })
      .then(function () {
        keys.forEach(function (k) { if (state[k]) delete state[k].p; });
        saveState();
        setNet("ok");
      })
      .catch(function () {
        setNet("offline");           // 標記留著，下次 pull 或重新整理再試
      });
  }

  /* ---------- 從伺服器拉回來並合併 ---------- */
  function pull(silent) {
    if (!silent) setNet("syncing");
    return req("GET", "?trip_id=eq." + TRIP_ID + "&select=key,value,deleted,updated_at")
      .then(function (rows) {
        var changed = false;
        var seen = {};
        (rows || []).forEach(function (row) {
          seen[row.key] = true;
          var t = Date.parse(row.updated_at) || 0;
          var mine = state[row.key];
          // 自己還沒推上去的改動優先，其餘比時間新舊
          if (isPending(row.key)) return;
          if (mine && mine.t >= t) return;
          var nv = (row.value === null ? undefined : row.value);
          var same = mine && mine.v === nv && !!mine.d === !!row.deleted;
          state[row.key] = { v: nv, d: !!row.deleted, t: t };
          if (!same) changed = true;
        });
        // 拉成功之後，伺服器那份就是真相：本機有、伺服器沒有的列代表它在別的
        // 裝置上被「復原」或「復原全部」清掉了，這裡要跟著清，否則復原永遠傳不過來。
        // 還沒推上去的改動（.p）不能清，那是這台裝置離線時寫的。
        Object.keys(state).forEach(function (k) {
          if (!seen[k] && !isPending(k)) { delete state[k]; changed = true; }
        });
        if (changed) { saveState(); redrawAll(); }
        else saveState();
        setNet("ok");
        refreshBars();
        return changed;
      })
      .catch(function () { setNet("offline"); return false; });
  }

  function setNet(s) { net = s; refreshBars(); }

  function redrawAll() { redrawFns.forEach(function (f) { try { f(); } catch (e) {} }); }

  /* ---------- DOM 小工具 ---------- */
  function elm(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  // 吃掉事件：待辦列是用 <label for> 包起來的，裡面任何點擊都會去切換勾選框，
  // 所以編輯器裡的每個互動都必須擋住冒泡與預設行為。
  function swallow(node) {
    ["click", "mousedown", "touchstart"].forEach(function (t) {
      node.addEventListener(t, function (ev) { ev.stopPropagation(); }, false);
    });
    node.addEventListener("click", function (ev) { ev.preventDefault(); }, false);
  }

  /* ---------- 可編輯欄位 ---------- */
  function bind(host, key, raw, render, opts) {
    opts = opts || {};
    if (!host) return;

    function paint() {
      host.innerHTML = render(get(key, raw));
      host.classList.toggle("is-edited", isEdited(key));
      var pen = elm("button", "ed-pen", "✏️");
      pen.type = "button";
      pen.title = "編輯" + (opts.label ? "：" + opts.label : "");
      pen.setAttribute("aria-label", "編輯" + (opts.label ? opts.label : "這個欄位"));
      pen.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation(); openEditor();
      });
      swallow(pen);
      host.appendChild(pen);
    }

    function openEditor() {
      var current = get(key, raw);
      host.innerHTML = "";
      host.classList.remove("is-edited");

      var box = elm("div", "ed-box");
      if (opts.label) box.appendChild(elm("div", "ed-label", opts.label));

      var input;
      if (opts.oneline) {
        input = elm("input", "ed-input");
        input.type = "text";
        input.value = current;
      } else {
        input = elm("textarea", "ed-ta");
        input.value = current;
        input.rows = Math.min(16, Math.max(3, String(current).split("\n").length + 1));
      }
      box.appendChild(input);

      box.appendChild(elm("div", "ed-hint",
        "可用的標記只有 <b>…</b> 與換行。儲存後會同步到其他裝置。"));
      box.appendChild(elm("div", "ed-warn",
        "⚠️ 這個網站是公開的，寫進來的內容等同公開——不要打訂位代號、PIN 或信用卡資料。"));

      var btns = elm("div", "ed-btns");
      var save = elm("button", "ed-btn ed-save", "儲存");
      save.type = "button";
      save.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        if (input.value === raw) clear(key); else set(key, input.value);
        paint();
      });

      var cancel = elm("button", "ed-btn", "取消");
      cancel.type = "button";
      cancel.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation(); paint();
      });

      btns.appendChild(save);
      btns.appendChild(cancel);

      if (isEdited(key)) {
        var revert = elm("button", "ed-btn ed-revert", "還原原文");
        revert.type = "button";
        revert.addEventListener("click", function (ev) {
          ev.preventDefault(); ev.stopPropagation(); clear(key); paint();
        });
        btns.appendChild(revert);
      }

      box.appendChild(btns);
      swallow(box);
      host.appendChild(box);

      input.focus();
      if (input.setSelectionRange) {
        try { input.setSelectionRange(input.value.length, input.value.length); } catch (e) {}
      }
      input.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") { ev.preventDefault(); paint(); }
        else if (ev.key === "Enter" && (ev.metaKey || ev.ctrlKey)) { ev.preventDefault(); save.click(); }
        else if (ev.key === "Enter" && opts.oneline) { ev.preventDefault(); save.click(); }
      });
    }

    paint();
  }

  /* ---------- 刪除鈕（目前只有待辦用） ---------- */
  function delButton(key, rowEl, label, onChange) {
    var btn = elm("button", "ed-del", "🗑");
    btn.type = "button";
    btn.title = "刪除這個待辦";
    btn.setAttribute("aria-label", "刪除待辦：" + (label || ""));
    btn.addEventListener("click", function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      del(key);
      if (onChange) onChange();
    });
    swallow(btn);
    return btn;
  }

  /* ---------- 頁首狀態列 ---------- */
  var NET_TXT = {
    idle: "", syncing: "同步中…", ok: "✅ 已同步到其他裝置", offline: "⚠️ 連不上伺服器，改動先存在這台裝置"
  };

  function mountBar(host, onRedraw) {
    if (!host) return;
    if (onRedraw) redrawFns.push(onRedraw);
    var bar = elm("div", "ed-bar");
    host.appendChild(bar);
    var entry = { el: bar, onRedraw: onRedraw };
    bars.push(entry);
    paintBar(entry);
  }

  function paintBar(entry) {
    var bar = entry.el;
    var ne = countEdits(), nd = countDeleted();
    bar.innerHTML = "";
    if (!ne && !nd && net !== "offline") { bar.classList.remove("is-on"); return; }
    bar.classList.add("is-on");

    var parts = [];
    if (ne) parts.push(ne + " 個欄位已編輯");
    if (nd) parts.push(nd + " 項已刪除");
    bar.appendChild(elm("span", "ed-bar-txt",
      (parts.length ? "✏️ " + parts.join("、") + "　" : "") + (NET_TXT[net] || "")));

    if (ne || nd) {
      var reset = elm("button", "ed-btn ed-revert", "復原全部");
      reset.type = "button";
      reset.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        if (!window.confirm("把所有編輯與刪除都復原成網站原本的內容？\n這會同時清掉其他裝置上的改動，而且無法取消。")) return;
        resetAll();
        redrawAll();
      });
      swallow(reset);
      bar.appendChild(reset);
    }
  }

  function refreshBars() { bars.forEach(paintBar); }

  /* ---------- 啟動 ---------- */
  loadState();

  // 開站先拉一次，之後只在分頁可見時輪詢，避免背景分頁一直打伺服器
  pull(true);
  setInterval(function () {
    if (document.visibilityState === "visible") { push(); pull(true); }
  }, POLL_MS);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") { push(); pull(true); }
  });
  window.addEventListener("online", function () { push(); pull(true); });

  window.TripEdit = {
    get: get, set: set, clear: clear,
    isEdited: isEdited, isDeleted: isDeleted,
    del: del, undelete: undelete,
    resetAll: resetAll,
    countEdits: countEdits, countDeleted: countDeleted,
    bind: bind, delButton: delButton,
    mountBar: mountBar, refreshBars: refreshBars,
    sync: function () { push(); return pull(); }
  };
})();
