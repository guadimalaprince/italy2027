/* 就地編輯層（行程／待辦／三餐三頁共用）
 *
 * 做法：GitHub Pages 是純靜態的，沒有後端可以寫回 js/*.js 資料檔，
 * 所以編輯結果存在瀏覽器的 localStorage，渲染時當成「覆蓋層」套在原始資料上。
 *   ⚠️ 因此編輯只留在「那一台裝置的那一個瀏覽器」裡：手機改的不會同步到電腦，
 *      清除瀏覽資料也會一起消失。要真正寫回網站，得改 js 資料檔再推上去。
 *
 * 安全性：編輯後的文字一律走各頁自己的 rich()／esc() 再輸出，
 * 不另開 innerHTML 的後門——所以使用者貼進 <script> 也只會被當成文字顯示。
 */
(function () {
  "use strict";

  var K_EDIT = "italy2027_edits";
  var K_DEL = "italy2027_deleted";

  function load(k) {
    try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; }
  }
  function store(k, obj) {
    try { localStorage.setItem(k, JSON.stringify(obj)); return true; }
    catch (e) { return false; }   // 無痕模式或容量滿
  }

  var edits = load(K_EDIT);
  var deleted = load(K_DEL);
  var bars = [];                  // 頁面上的「已編輯 N 項」列，改動後要刷新

  function get(key, fallback) {
    return Object.prototype.hasOwnProperty.call(edits, key) ? edits[key] : fallback;
  }
  function isEdited(key) {
    return Object.prototype.hasOwnProperty.call(edits, key);
  }
  function set(key, val) { edits[key] = val; store(K_EDIT, edits); refreshBars(); }
  function clear(key) { delete edits[key]; store(K_EDIT, edits); refreshBars(); }

  function isDeleted(key) { return !!deleted[key]; }
  function del(key) { deleted[key] = Date.now(); store(K_DEL, deleted); refreshBars(); }
  function undelete(key) { delete deleted[key]; store(K_DEL, deleted); refreshBars(); }

  function countEdits() { return Object.keys(edits).length; }
  function countDeleted() { return Object.keys(deleted).length; }

  function resetAll() {
    edits = {}; deleted = {};
    store(K_EDIT, edits); store(K_DEL, deleted);
  }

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

  /* 把一個欄位變成可編輯。
   *   host   : 要放「渲染後內容 + 鉛筆」的元素（內容會被接管，整個重畫）
   *   key    : 穩定的識別字串，例如 d7.plan[2]
   *   raw    : 資料檔裡的原始文字
   *   render : function(text) -> HTML 字串（用各頁自己的 rich/esc）
   *   opts   : { label: 顯示在編輯框上方的欄位名稱, oneline: true 表示用單行輸入 }
   */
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
        ev.preventDefault(); ev.stopPropagation();
        openEditor();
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
        var lines = String(current).split("\n").length;
        input.rows = Math.min(16, Math.max(3, lines + 1));
      }
      box.appendChild(input);

      box.appendChild(elm("div", "ed-hint",
        "可用的標記只有 <b>…</b> 與換行，其餘會原樣顯示。儲存後只留在這台裝置的瀏覽器裡。"));

      var btns = elm("div", "ed-btns");
      var save = elm("button", "ed-btn ed-save", "儲存");
      save.type = "button";
      save.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        var v = input.value;
        if (v === raw) clear(key); else set(key, v);
        paint();
      });

      var cancel = elm("button", "ed-btn", "取消");
      cancel.type = "button";
      cancel.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        paint();
      });

      btns.appendChild(save);
      btns.appendChild(cancel);

      if (isEdited(key)) {
        var revert = elm("button", "ed-btn ed-revert", "還原原文");
        revert.type = "button";
        revert.addEventListener("click", function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          clear(key); paint();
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
      // Ctrl/Cmd + Enter 儲存、Esc 取消
      input.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") { ev.preventDefault(); paint(); }
        else if (ev.key === "Enter" && (ev.metaKey || ev.ctrlKey)) { ev.preventDefault(); save.click(); }
        else if (ev.key === "Enter" && opts.oneline) { ev.preventDefault(); save.click(); }
      });
    }

    paint();
  }

  /* 刪除鈕（目前只有待辦用）。按下去先變成「已刪除，可復原」，不會直接消失，
   * 免得誤刪之後找不回來。 */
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

  /* 頁首的狀態列：有幾項被改過、一鍵復原全部 */
  function mountBar(host, onReset) {
    if (!host) return;
    var bar = elm("div", "ed-bar");
    host.appendChild(bar);
    bars.push({ el: bar, onReset: onReset });
    paintBar(bars[bars.length - 1]);
  }

  function paintBar(entry) {
    var bar = entry.el;
    var ne = countEdits(), nd = countDeleted();
    bar.innerHTML = "";
    if (!ne && !nd) { bar.classList.remove("is-on"); return; }
    bar.classList.add("is-on");

    var parts = [];
    if (ne) parts.push(ne + " 個欄位已編輯");
    if (nd) parts.push(nd + " 項已刪除");
    bar.appendChild(elm("span", "ed-bar-txt", "✏️ " + parts.join("、") +
      "（只存在這台裝置的瀏覽器）"));

    var reset = elm("button", "ed-btn ed-revert", "復原全部");
    reset.type = "button";
    reset.addEventListener("click", function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      if (!window.confirm("把所有編輯與刪除都復原成網站原本的內容？這個動作無法取消。")) return;
      resetAll();
      refreshBars();
      if (entry.onReset) entry.onReset();
    });
    swallow(reset);
    bar.appendChild(reset);
  }

  function refreshBars() { bars.forEach(paintBar); }

  window.TripEdit = {
    get: get,
    set: set,
    clear: clear,
    isEdited: isEdited,
    isDeleted: isDeleted,
    del: del,
    undelete: undelete,
    resetAll: resetAll,
    countEdits: countEdits,
    countDeleted: countDeleted,
    bind: bind,
    delButton: delButton,
    mountBar: mountBar,
    refreshBars: refreshBars
  };
})();
