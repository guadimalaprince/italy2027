/* 三餐頁：每天早／午／晚的安排，以及什麼時候該進超市 */
(function () {
  "use strict";

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  // 與行程頁、待辦頁同一套規則：先轉義，再把網址變連結，最後才放行 <b> 與換行。
  // 順序不能改——轉義後字串裡沒有真正的 < > " '，網址才不可能跳出 href 屬性。
  function linkify(escaped) {
    return escaped.replace(/https?:\/\/(?:[^\s<>"'&]|&amp;)+/g, function (u) {
      var tail = "";
      var m = /[.,;:!?)）」，。、]+$/.exec(u);
      if (m) { tail = m[0]; u = u.slice(0, -tail.length); }
      if (!u) return tail;
      return '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + u + "</a>" + tail;
    });
  }
  function rich(s) {
    return linkify(esc(s)).replace(/&lt;(\/?(?:b|strong))&gt;/g, "<$1>").replace(/\n/g, "<br>");
  }

  function kindOf(k) {
    return MEAL_KINDS[k] || { label: k, cls: "mk-out" };
  }

  // ---------- 統計 ----------
  function renderSummary() {
    var box = document.getElementById("meal-summary");
    if (!box) return;
    var n = { incl: 0, hut: 0, self: 0, out: 0, pack: 0, trail: 0, air: 0 };
    var kitchenNights = 0;
    MEALS.forEach(function (d) {
      ["bf", "ln", "dn"].forEach(function (slot) {
        if (d[slot] && n[d[slot].k] !== undefined) n[d[slot].k]++;
      });
      if (d.kitchen) kitchenNights++;
    });
    var paidOut = n.out;
    var covered = n.incl + n.hut + n.self;
    var rows = [
      ["🍳 自煮", n.self, "mk-self"],
      ["✅ 住宿含", n.incl, "mk-incl"],
      ["⛰ 山屋", n.hut, "mk-hut"],
      ["🍽 外食", paidOut, "mk-out"],
      ["🛍 先買好", n.pack, "mk-pack"],
      ["🎒 行動糧", n.trail, "mk-trail"]
    ];
    var html = '<div class="ms-grid">';
    rows.forEach(function (r) {
      html += '<div class="ms-cell"><span class="ms-n ' + r[2] + '">' + r[1] + '</span><span class="ms-l">' + r[0] + "</span></div>";
    });
    html += "</div>";
    html += '<p class="ms-foot">全程 <b>' + MEALS.length + "</b> 天、共 <b>" + (MEALS.length * 3) +
      "</b> 餐。其中 <b>" + covered + "</b> 餐不必另外找地方吃（住宿含、山屋、或自己煮），<b>" +
      kitchenNights + "</b> 晚的住宿有廚房。</p>";
    box.innerHTML = html;
  }

  // ---------- 每日卡片 ----------
  function mealRow(parent, icon, name, m, key, label) {
    if (!m) return;
    var k = kindOf(m.k);
    var row = el("div", "mrow");
    row.appendChild(el("span", "mrow-ic", icon));
    row.appendChild(el("span", "mrow-nm", esc(name)));
    row.appendChild(el("span", "mrow-tag " + k.cls, esc(k.label)));
    var tx = el("span", "mrow-tx");
    row.appendChild(tx);
    parent.appendChild(row);
    E.bind(tx, key, m.t || "", rich, { label: label });
  }

  function renderDays() {
    var wrap = document.getElementById("meal-days");
    if (!wrap) return;
    MEALS.forEach(function (d) {
      var card = el("article", "mday" + (d.kitchen ? " has-kitchen" : ""));
      var head = '<div class="mday-head">' +
        '<span class="mday-date">' + esc(d.date) + '<small>（' + esc(d.dow) + "）</small></span>" +
        '<span class="mday-city">' + esc(d.city) + "</span>";
      if (d.kitchen) head += '<span class="mday-kit">🍳 有廚房</span>';
      if (!d.booked) head += '<span class="mday-unbooked">住宿未訂</span>';
      head += "</div>";

      card.innerHTML = head;
      var km = "m." + d.date;

      var stayLine = el("div", "mday-stay");
      card.appendChild(stayLine);
      E.bind(stayLine, km + ".stay", d.stay,
        function (v) { return "🏨 " + esc(v); }, { label: "住宿", oneline: true });

      var meals = el("div", "mday-meals");
      card.appendChild(meals);
      mealRow(meals, "🌅", "早餐", d.bf, km + ".bf", "早餐");
      mealRow(meals, "☀️", "午餐", d.ln, km + ".ln", "午餐");
      mealRow(meals, "🌙", "晚餐", d.dn, km + ".dn", "晚餐");

      if (d.shop && d.shop.t) {
        var shop = el("div", "mshop lvl-" + esc(d.shop.lvl));
        shop.appendChild(el("span", "mshop-h", d.shop.lvl === "must" ? "🛒 一定要買" : "🛒 建議採買"));
        var shopT = el("span", "mshop-t");
        shop.appendChild(shopT);
        card.appendChild(shop);
        E.bind(shopT, km + ".shop", d.shop.t, rich, { label: "採買說明" });
      }

      // 原本沒有備註的日子也留一個空欄位，方便補記
      var noteEl = el("div", "mnote");
      card.appendChild(noteEl);
      E.bind(noteEl, km + ".note", d.note || "", rich, { label: "當日備註" });

      wrap.appendChild(card);
    });
  }

  // ---------- 採買總表 ----------
  function renderShopPlan() {
    var wrap = document.getElementById("shop-plan");
    if (!wrap) return;
    SHOP_PLAN.forEach(function (s) {
      var row = el("div", "sp-row lvl-" + s.lvl);
      row.innerHTML = '<div class="sp-when">' + esc(s.when) +
        (s.lvl === "must" ? '<span class="sp-must">必買</span>' : "") + "</div>";
      var ks = "sp." + (s.id || s.when);

      var whatEl = el("div", "sp-what");
      row.appendChild(whatEl);
      E.bind(whatEl, ks + ".what", s.what, rich, { label: "買什麼" });

      var whereEl = el("div", "sp-where");
      row.appendChild(whereEl);
      E.bind(whereEl, ks + ".where", s.where, rich, { label: "去哪買" });

      wrap.appendChild(row);
    });
  }

  var E = window.TripEdit;
  function redraw() {
    document.getElementById("meal-days").innerHTML = "";
    document.getElementById("shop-plan").innerHTML = "";
    renderDays();
    renderShopPlan();
  }

  var sumBox = document.getElementById("meal-summary");
  if (sumBox) E.mountBar(sumBox.parentNode, redraw);

  renderSummary();
  renderDays();
  renderShopPlan();
})();
