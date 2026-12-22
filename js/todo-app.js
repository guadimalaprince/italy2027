/* 待辦頁：必訂項目、住宿安排、交通規劃（含罷工備案） */
(function () {
  "use strict";

  var KEY = "italy2027_todo_v1";
  var done = {};
  try { done = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { done = {}; }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {} }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  // 資料裡允許 <b> <strong> 與換行，其餘轉義
  // 把已轉義文字裡的 http(s) 網址變成可點連結。
  // 一定要在 esc() 之後跑：此時字串裡沒有真正的 < > " '，比對字元集又排除了這四個，
  // 所以網址不可能跳出 href 屬性。只放行 &amp;，因此遇到 &lt; 會停住，
  // 不會把後面的 <b> 吞進連結裡。開頭限定 https?:// ，javascript: 之類進不來。
  function linkify(escaped) {
    return escaped.replace(/https?:\/\/(?:[^\s<>"'&]|&amp;)+/g, function (u) {
      var tail = "";
      var m = /[.,;:!?)）」，。、]+$/.exec(u); // 句尾標點不算網址的一部分
      if (m) { tail = m[0]; u = u.slice(0, -tail.length); }
      if (!u) return tail;
      return '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + u + "</a>" + tail;
    });
  }
  function rich(s) {
    return linkify(esc(s)).replace(/&lt;(\/?(?:b|strong))&gt;/g, "<$1>").replace(/\n/g, "<br>");
  }

  var today = new Date();
  today = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  function daysUntil(iso) {
    if (!iso) return null;
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return Math.round((d - today) / 86400000);
  }
  function fmtDate(iso) {
    var p = iso.split("-");
    return p[0] + "/" + (+p[1]) + "/" + (+p[2]);
  }

  // ---------- 出發倒數 ----------
  function renderCountdown() {
    var n = daysUntil(TRIP_DEPART);
    var box = document.getElementById("countdown");
    if (n > 0) box.innerHTML = "距離出發還有 <strong>" + n + "</strong> 天　<span>（" + fmtDate(TRIP_DEPART) + " 台北起飛）</span>";
    else if (n === 0) box.innerHTML = "<strong>今天出發！</strong>";
    else box.innerHTML = "行程進行中或已結束";
  }

  // ---------- 勾選列 ----------
  function checkRow(id, cls) {
    var row = el("div", cls + (done[id] ? " is-done" : ""));
    var cb = el("input");
    cb.type = "checkbox";
    cb.id = "cb-" + id;
    cb.checked = !!done[id];
    cb.addEventListener("change", function () {
      if (cb.checked) done[id] = Date.now(); else delete done[id];
      save();
      row.classList.toggle("is-done", cb.checked);
      renderProgress();
    });
    row.appendChild(cb);
    return { row: row, cb: cb };
  }

  // ---------- 必訂項目 ----------
  function renderBook() {
    var box = document.getElementById("book-list");
    box.innerHTML = "";
    var list = MUST_BOOK.slice().sort(function (a, b) {
      // 先看 prio（最優先的項目就算「隨時可訂」也要排在最前面），再比開放日
      var pa = a.prio === undefined ? 50 : a.prio;
      var pb = b.prio === undefined ? 50 : b.prio;
      if (pa !== pb) return pa - pb;
      var da = a.opens ? daysUntil(a.opens) : 9999;
      var db = b.opens ? daysUntil(b.opens) : 9999;
      return da - db;
    });

    list.forEach(function (it) {
      // 已刪除的項目收成一條可復原的細列，不直接消失——免得誤刪救不回來
      if (E.isDeleted("t." + it.id)) {
        var rm = el("div", "is-removed");
        rm.appendChild(el("span", "is-removed-name", esc(E.get("t." + it.id + ".title", it.title))));
        var undo = el("button", "ed-btn", "復原");
        undo.type = "button";
        undo.addEventListener("click", function () { E.undelete("t." + it.id); renderBook(); renderProgress(); });
        rm.appendChild(undo);
        box.appendChild(rm);
        return;
      }
      var r = checkRow(it.id, "todo-item");
      var body = el("label", "ti-body");
      body.setAttribute("for", "cb-" + it.id);

      var head = el("div", "ti-head");
      head.appendChild(el("span", "ti-cat", esc(it.cat)));
      // prio 是排序用的權重（小的排前面），不是旗標——只有真正最前面的幾項才掛「最優先」，
      // 否則連「已解決」的項目也會被標成最優先，標籤就失去意義。
      if (it.prio !== undefined && it.prio <= 10) head.appendChild(el("span", "ti-prio", "🔥 最優先"));

      var n = daysUntil(it.opens);
      var chip;
      if (!it.opens) {   // null 或未填都算「隨時可訂」，不要讓 fmtDate 吃到 undefined
        chip = el("span", "ti-when now", "隨時可訂");
      } else if (n > 0) {
        chip = el("span", "ti-when " + (n <= 45 ? "soon" : "later"),
          fmtDate(it.opens) + " 開放（" + n + " 天後）");
      } else {
        chip = el("span", "ti-when now", fmtDate(it.opens) + " 已開放");
      }
      head.appendChild(chip);
      body.appendChild(head);

      var tEl = el("div", "ti-title");
      body.appendChild(tEl);
      E.bind(tEl, "t." + it.id + ".title", it.title, function (v) {
        return esc(v) + (it.who ? ' <span class="ti-who">' + esc(it.who) + "</span>" : "");
      }, { label: "待辦標題", oneline: true });

      // 原本沒有說明的項目也給一個空欄位，這樣要補筆記時有地方可以點
      var nEl = el("div", "ti-note");
      body.appendChild(nEl);
      E.bind(nEl, "t." + it.id + ".note", it.note || "", rich, { label: "待辦說明" });

      r.row.appendChild(body);

      if (it.url) {
        var a = el("a", "ti-link", "↗");
        a.href = it.url; a.target = "_blank"; a.rel = "noopener";
        a.setAttribute("aria-label", "開啟 " + it.title + " 官網");
        r.row.appendChild(a);
      }
      r.row.appendChild(E.delButton("t." + it.id, r.row, it.title, function () {
        renderBook(); renderProgress();
      }));
      box.appendChild(r.row);
    });
  }

  // ---------- 住宿安排（由 DAYS 生成） ----------
  var STAY_LABEL = { confirmed: "✅ 已訂", suggested: "💡 待訂", hut: "🛖 山屋", none: "—" };

  function renderStay() {
    var box = document.getElementById("stay-list");
    box.innerHTML = "";
    var lastCity = null;

    DAYS.forEach(function (d) {
      if (!d.stay || d.stay.status === "none") return;
      var isSame = /同前晚/.test(d.stay.name);
      var id = "stay-" + d.day;
      var r = checkRow(id, "stay-item " + d.stay.status + (isSame ? " is-cont" : ""));
      var body = el("label", "ti-body");
      body.setAttribute("for", "cb-" + id);

      var head = el("div", "ti-head");
      head.appendChild(el("span", "st-date", esc(d.date.replace(/\s.*/, ""))));
      head.appendChild(el("span", "st-badge " + d.stay.status, STAY_LABEL[d.stay.status] || ""));
      head.appendChild(el("span", "st-city", esc(d.stay.city)));
      body.appendChild(head);

      if (!isSame) {
        var snEl = el("div", "ti-title");
        body.appendChild(snEl);
        E.bind(snEl, "d" + d.day + ".stay.name", d.stay.name, esc, { label: "住宿名稱", oneline: true });
      }

      var b = d.stay.booking;
      if (b && typeof b.total === "number") {
        var money = esc(b.room) + "　總額 €" + b.total +
          (b.people ? "（" + b.people + " 人，每人 €" + Math.round(b.total / b.people) + "）" : "");
        if (typeof b.paid === "number") {
          money += "　已付 €" + b.paid + '　<strong class="bk-due">待付 €' + (b.total - b.paid) + "</strong>";
        }
        body.appendChild(el("div", "st-money", money));
      } else if (b) {
        // 確認單上沒有房費的訂房（Agoda 未印金額、或點數兌換）
        body.appendChild(el("div", "st-money", esc(b.room) +
          (b.onsite ? '　<strong class="bk-due">現場付 ' + rich(b.onsite) + "</strong>" : "") +
          (b.ref ? "　" + esc(b.ref) : "")));
      } else if (d.stay.note) {
        var snoteEl = el("div", "ti-note");
        body.appendChild(snoteEl);
        E.bind(snoteEl, "d" + d.day + ".stay.note", d.stay.note, rich, { label: "住宿備註" });
      }
      r.row.appendChild(body);
      box.appendChild(r.row);
      lastCity = d.stay.city;
    });

    // 山屋費用小計
    // 只算山屋（booking.hut）且有金額的訂房。不加 hut 判斷的話，
    // 旅館一旦填了金額也會被算進「山屋小計」。
    var bks = DAYS.filter(function (d) {
      return d.stay && d.stay.booking && d.stay.booking.hut &&
             typeof d.stay.booking.total === "number";
    });
    if (bks.length) {
      var total = 0, paid = 0;
      bks.forEach(function (d) { total += d.stay.booking.total; paid += d.stay.booking.paid; });
      var people = bks[0].stay.booking.people || 1;
      box.appendChild(el("div", "st-sum",
        "已訂山屋小計：總額 €" + total + "　已付 €" + paid +
        '　<strong class="bk-due">現場待付 €' + (total - paid) +
        "</strong>（每人約 €" + Math.round((total - paid) / people) +
        "）　— <b>AV1 三間（€546.50）都能刷卡；只有 Auronzo 的 €180 要現金</b>"));
    }
  }

  // ---------- 交通規劃 ----------
  var RISK = { high: "高", med: "中", low: "低" };

  function renderMove() {
    var box = document.getElementById("move-list");
    box.innerHTML = "";
    LEGS.forEach(function (lg) {
      var card = el("div", "leg-card risk-" + lg.risk);
      var head = el("div", "lc-head");
      head.appendChild(el("span", "lc-date", esc(lg.date)));
      head.appendChild(el("span", "lc-leg", lg.mode + " " + esc(lg.leg)));
      head.appendChild(el("span", "lc-risk " + lg.risk, "罷工風險 " + RISK[lg.risk]));
      card.appendChild(head);
      var planEl = el("div", "lc-plan");
      card.appendChild(planEl);
      E.bind(planEl, "lg." + lg.id + ".plan", lg.plan,
        function (v) { return "<b>主方案</b>　" + rich(v); }, { label: "主方案" });

      var fbEl = el("div", "lc-fb");
      card.appendChild(fbEl);
      E.bind(fbEl, "lg." + lg.id + ".fallback", lg.fallback,
        function (v) { return "<b>備案</b>　" + rich(v); }, { label: "備案" });
      box.appendChild(card);
    });
  }

  // ---------- 罷工總則 ----------
  function renderStrike() {
    var box = document.getElementById("strike-list");
    box.innerHTML = "";
    STRIKE_TIPS.forEach(function (s) {
      var d = el("div", "tip");
      d.appendChild(el("div", "tip-t", esc(s.t)));
      d.appendChild(el("div", "tip-d", rich(s.d)));
      box.appendChild(d);
    });
  }

  // ---------- 進度 ----------
  function renderProgress() {
    var live = MUST_BOOK.filter(function (i) { return !E.isDeleted("t." + i.id); });
    var bd = live.filter(function (i) { return done[i.id]; }).length;
    document.getElementById("book-progress").textContent = bd + " / " + live.length;
    var stays = DAYS.filter(function (d) { return d.stay && d.stay.status !== "none"; });
    var sd = stays.filter(function (d) { return done["stay-" + d.day]; }).length;
    document.getElementById("stay-progress").textContent = sd + " / " + stays.length;
  }

  // ---------- boot ----------
  var E = window.TripEdit;
  E.mountBar(document.getElementById("countdown").parentNode, function () {
    renderBook(); renderStay(); renderMove(); renderProgress();
  });

  renderCountdown();
  renderBook();
  renderStay();
  renderMove();
  renderStrike();
  renderProgress();

  document.getElementById("btn-reset-todo").addEventListener("click", function () {
    if (!confirm("確定清除所有勾選紀錄嗎？")) return;
    done = {};
    save();
    renderBook(); renderStay(); renderProgress();
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
