/* 行程總覽頁：渲染 21 天卡片（交通、計畫、住宿、景點照片） */
(function () {
  "use strict";

  var container = document.getElementById("days");

  // ---------- 今天是第幾天 ----------
  var TRIP_START = new Date(2027, 5, 3);   // Day 1 = 2027/6/3
  var rawDay = Math.round(
    (new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) - TRIP_START) / 86400000
  ) + 1;
  var tripDay = (rawDay >= 1 && rawDay <= DAYS.length) ? rawDay : null;

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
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
  // 資料裡只允許 <b> / <strong>、換行與網址連結，其餘一律轉義（與待辦頁一致）
  function rich(s) {
    return linkify(esc(s)).replace(/&lt;(\/?(?:b|strong))&gt;/g, "<$1>").replace(/\n/g, "<br>");
  }

  function gmapLink(gm) {
    return "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(gm[0]) +
           "&destination=" + encodeURIComponent(gm[1]) + "&travelmode=transit";
  }

  var STAY_TAG = { confirmed: "✅ 已確認", suggested: "💡 建議（尚未預訂）", hut: "🛖 山屋（需預約）" };

  var E = window.TripEdit;
  function redraw() {
    container.innerHTML = "";
    render();
    fillPhotos();
  }

  function render() {
    var lastPhase = null;
    DAYS.forEach(function (d) {
      if (d.phase !== lastPhase) {
        container.appendChild(el("div", "phase-header", esc(d.phase)));
        lastPhase = d.phase;
      }

      var card = el("article", "day-card" + (d.day === tripDay ? " is-today" : ""));
      card.id = "day-" + d.day;
      var head = el("div", "day-head");
      head.appendChild(el("span", "day-num", "Day " + d.day));
      if (d.date) head.appendChild(el("span", "day-date", esc(d.date)));
      if (d.day === tripDay) head.appendChild(el("span", "today-chip", "今天"));
      var titleEl = el("span", "day-title");
      head.appendChild(titleEl);
      E.bind(titleEl, "d" + d.day + ".title", d.title, esc, { label: "當日標題", oneline: true });
      card.appendChild(head);

      // 交通
      if (d.transport && d.transport.length) {
        var ts = el("div", "day-section");
        ts.appendChild(el("h4", null, "🚏 交通"));
        d.transport.forEach(function (t, ti) {
          var kb = "d" + d.day + ".tr[" + ti + "]";
          var leg = el("div", "leg");
          leg.appendChild(el("span", "icon", t.icon || "🚌"));
          var body = el("div", "body");

          var routeEl = el("span", "route");
          body.appendChild(routeEl);
          E.bind(routeEl, kb + ".route", t.route, rich, { label: "路線", oneline: true });

          var timeEl = el("span", "time");
          body.appendChild(timeEl);
          E.bind(timeEl, kb + ".time", t.time || "", esc, { label: "時間", oneline: true });

          if (t.gm) {
            var gl = el("a", "gmap", "📍 路線");
            gl.href = gmapLink(t.gm); gl.target = "_blank"; gl.rel = "noopener";
            body.appendChild(gl);
          }

          var noteEl = el("div", "note");
          body.appendChild(noteEl);
          E.bind(noteEl, kb + ".note", t.note || "", rich, { label: "交通備註" });

          leg.appendChild(body);
          ts.appendChild(leg);
        });
        card.appendChild(ts);
      }

      // 行程
      if (d.plan && d.plan.length) {
        var ps = el("div", "day-section");
        ps.appendChild(el("h4", null, "🗓 行程"));
        var ul = el("ul", "plan");
        d.plan.forEach(function (p, pi) {
          var li = el("li");
          ul.appendChild(li);
          E.bind(li, "d" + d.day + ".plan[" + pi + "]", p, rich, { label: "行程第 " + (pi + 1) + " 條" });
        });
        ps.appendChild(ul);
        card.appendChild(ps);
      }

      // 住宿
      if (d.stay && d.stay.status !== "none") {
        var ss = el("div", "day-section");
        ss.appendChild(el("h4", null, "🏨 住宿：" + esc(d.stay.city)));
        var box = el("div", "stay " + d.stay.status);
        box.appendChild(el("span", "tag", STAY_TAG[d.stay.status]));

        var nameEl = el("span", "stay-name");
        box.appendChild(nameEl);
        E.bind(nameEl, "d" + d.day + ".stay.name", d.stay.name, esc, { label: "住宿名稱", oneline: true });

        var stayNoteEl = el("span", "note");
        box.appendChild(stayNoteEl);
        E.bind(stayNoteEl, "d" + d.day + ".stay.note", d.stay.note || "", rich, { label: "住宿備註" });
        // 已訂房的訂單明細
        if (d.stay.booking) {
          var b = d.stay.booking;
          var who = [b.people ? b.people + " 人" : "", b.nights ? b.nights + " 晚" : ""]
                      .filter(Boolean).join("・");
          var bk = el("div", "booking");
          var kbk = "d" + d.day + ".bk";

          function bkRow(label, cls) {
            var row = el("div", "bk-row");
            row.appendChild(el("span", "bk-k", label));
            var v = el("span", "bk-v" + (cls ? " " + cls : ""));
            row.appendChild(v);
            bk.appendChild(row);
            return v;
          }

          E.bind(bkRow("房型"), kbk + ".room", b.room, function (v) {
            return esc(v) + (who ? '　<span class="bk-who">' + who + "</span>" : "");
          }, { label: "房型", oneline: true });

          E.bind(bkRow("方案"), kbk + ".board", b.board || "", esc, { label: "方案／含餐" });

          // 有些訂房確認單上沒有金額（例如 Agoda 的那一張），這時就不要印出 €undefined
          if (typeof b.total === "number") {
            var perHead = b.people ? "（每人 €" + Math.round(b.total / b.people) + "）" : "";
            var money = "總額 €" + b.total + perHead;
            // 只有知道付了多少訂金時才拆「已付／待付」，否則別亂宣稱是現場付
            if (typeof b.paid === "number") {
              money += "　已付 €" + b.paid + '　<strong class="bk-due">現場待付 €' + (b.total - b.paid) + "</strong>";
            }
            bkRow("費用").innerHTML = money;
          }
          // 房費以外、一定要在現場付的錢（例如點數兌換仍須自付的城市稅）
          if (b.onsite) {
            E.bind(bkRow("現場付"), kbk + ".onsite", b.onsite,
              function (v) { return '<strong class="bk-due">' + rich(v) + "</strong>"; },
              { label: "現場要付的錢" });
          }
          if (b.ref) {
            E.bind(bkRow("訂房編號"), kbk + ".ref", b.ref, esc, { label: "訂房編號", oneline: true });
          }
          box.appendChild(bk);
        }
        ss.appendChild(box);
        card.appendChild(ss);
      }

      // 注意事項
      if (d.warn && d.warn.length) {
        var ws = el("div", "day-section");
        var wb = el("div", "warn-box");
        var wul = el("ul");
        d.warn.forEach(function (w, wi) {
          var li = el("li");
          wul.appendChild(li);
          E.bind(li, "d" + d.day + ".warn[" + wi + "]", w,
            function (v) { return "⚠️ " + rich(v); }, { label: "注意事項第 " + (wi + 1) + " 條" });
        });
        wb.appendChild(wul);
        ws.appendChild(wb);
        card.appendChild(ws);
      }

      // 當日景點照片
      var pois = POIS.filter(function (p) { return p.day === d.day; });
      if (pois.length) {
        var hs = el("div", "day-section");
        hs.appendChild(el("h4", null, "📸 當日景點（" + pois.length + "）— 點卡片開地圖與語音導覽"));
        card.appendChild(hs);
        var CAP = 6;
        var strip = el("div", "photos");
        pois.forEach(function (p, i) {
          var a = el("a", "photo-card" + (i >= CAP ? " extra is-hidden" : ""));
          a.href = "index.html?poi=" + encodeURIComponent(p.id);
          var ph = el("div", "ph", "🏞");
          ph.setAttribute("data-wiki", p.wiki || "");
          a.appendChild(ph);
          a.appendChild(el("div", "cap", esc(p.name)));
          strip.appendChild(a);
        });
        card.appendChild(strip);

        // 景點多的日子預設只顯示 6 張，避免卡片變成無止盡的長條
        if (pois.length > CAP) {
          var more = el("button", "show-more", "▾ 顯示其餘 " + (pois.length - CAP) + " 個景點");
          more.addEventListener("click", function () {
            var hidden = strip.querySelectorAll(".extra.is-hidden");
            if (hidden.length) {
              // 展開時改成網格，避免橫向滑好幾千像素
              strip.classList.add("grid");
              strip.querySelectorAll(".extra").forEach(function (e) { e.classList.remove("is-hidden"); });
              more.textContent = "▴ 收合";
              fillPhotos();
            } else {
              strip.classList.remove("grid");
              strip.querySelectorAll(".extra").forEach(function (e) { e.classList.add("is-hidden"); });
              more.textContent = "▾ 顯示其餘 " + (pois.length - CAP) + " 個景點";
            }
          });
          card.appendChild(more);
        }
      }

      container.appendChild(card);
    });
  }

  E.mountBar(container.parentNode, redraw);

  function fillPhotos() {
    var slots = document.querySelectorAll(".ph[data-wiki]");
    for (var i = 0; i < slots.length; i++) {
      var t = slots[i].getAttribute("data-wiki");
      var src = Photos.get(t);
      if (src && !slots[i].querySelector("img")) {
        var img = document.createElement("img");
        img.loading = "lazy";
        img.alt = "";
        img.onerror = (function (slot) {
          return function () { slot.innerHTML = "🏞"; };
        })(slots[i]);
        img.src = src;
        slots[i].textContent = "";
        slots[i].appendChild(img);
      }
    }
  }

  // ---------- 天數快速跳轉列 ----------
  function buildDayNav() {
    var nav = document.getElementById("day-nav");
    DAYS.forEach(function (d) {
      var a = el("a", "day-chip" + (d.day === tripDay ? " is-today" : ""));
      a.href = "#day-" + d.day;
      a.textContent = d.day === tripDay ? "今天" : String(d.day);
      a.title = "Day " + d.day + "　" + d.date + "　" + d.title;
      nav.appendChild(a);
    });
    // 開啟時自動捲到今天
    if (tripDay) {
      var chip = nav.querySelector(".day-chip.is-today");
      if (chip) nav.scrollLeft = Math.max(0, chip.offsetLeft - nav.clientWidth / 2);
      var card = document.getElementById("day-" + tripDay);
      if (card) window.scrollTo({ top: card.offsetTop - 96, behavior: "auto" });
    }
  }

  render();
  buildDayNav();
  var titles = POIS.map(function (p) { return p.wiki; });
  Photos.loadAll(titles, fillPhotos, fillPhotos);
  fillPhotos(); // 已有快取時立即補上

  // 註冊 Service Worker（先開行程頁也能離線）
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
