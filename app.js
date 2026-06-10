(function () {
  "use strict";

  var STAGES = {
    all:   "الكل",
    group: "دور المجموعات",
    r32:   "دور الـ 32",
    r16:   "دور الـ 16",
    qf:    "ربع النهائي",
    sf:    "نصف النهائي",
    third: "المركز الثالث",
    final: "النهائي",
  };

  var matches = (window.WC_MATCHES || []).slice().sort(function (a, b) {
    return new Date(a.utc) - new Date(b.utc);
  });

  var state = { stage: "all", query: "" };

  var container   = document.getElementById("matchesContainer");
  var emptyState  = document.getElementById("emptyState");
  var searchInput = document.getElementById("searchInput");
  var filtersEl   = document.getElementById("stageFilters");

  var dateFmt = new Intl.DateTimeFormat("ar", {
    weekday: "long", day: "numeric", month: "long",
    hour: "2-digit", minute: "2-digit",
  });

  // ---- بناء أزرار الفلترة ----
  Object.keys(STAGES).forEach(function (key) {
    if (key !== "all" && !matches.some(function (m) { return m.stage === key; })) return;
    var btn = document.createElement("button");
    btn.className = "filter-btn" + (key === "all" ? " active" : "");
    btn.textContent = STAGES[key];
    btn.setAttribute("role", "tab");
    btn.addEventListener("click", function () {
      state.stage = key;
      filtersEl.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      render();
    });
    filtersEl.appendChild(btn);
  });

  searchInput.addEventListener("input", function () {
    state.query = searchInput.value.trim().toLowerCase();
    render();
  });

  // ---- العد التنازلي ----
  function diffParts(target) {
    var ms = new Date(target) - Date.now();
    var live = ms <= 0;
    ms = Math.abs(ms);
    var d = Math.floor(ms / 86400000);
    var h = Math.floor((ms % 86400000) / 3600000);
    var m = Math.floor((ms % 3600000) / 60000);
    var s = Math.floor((ms % 60000) / 1000);
    return { d: d, h: h, m: m, s: s, live: live };
  }

  function pad(n) { return String(n).padStart(2, "0"); }

  function countdownHTML(target) {
    var p = diffParts(target);
    // اعتبر المباراة "جارية" أول ساعتين بعد البداية ثم "انتهت"
    var elapsedMs = Date.now() - new Date(target);
    if (p.live) {
      if (elapsedMs < 2 * 3600000) {
        return '<span class="status-live">🔴 جارية الآن</span>';
      }
      return '<span class="status-done">انتهت</span>';
    }
    return (
      '<div class="cd">' +
        unit(p.d, "يوم") + unit(p.h, "ساعة") + unit(p.m, "دقيقة") + unit(p.s, "ثانية") +
      "</div>"
    );
    function unit(v, label) {
      return '<div class="cd-unit"><span class="cd-num">' + pad(v) + '</span><span class="cd-lbl">' + label + "</span></div>";
    }
  }

  function matchCard(m) {
    var card = document.createElement("article");
    card.className = "match-card";
    card.dataset.utc = m.utc;
    var groupTag = m.group ? "المجموعة " + m.group : STAGES[m.stage];

    card.innerHTML =
      '<div class="match-top">' +
        '<span class="stage-tag">' + groupTag + "</span>" +
        '<span class="match-date">' + dateFmt.format(new Date(m.utc)) + "</span>" +
      "</div>" +
      '<div class="match-teams">' +
        '<div class="team"><span class="flag">' + m.home.flag + '</span><span class="tname">' + m.home.name + "</span></div>" +
        '<span class="vs">VS</span>' +
        '<div class="team"><span class="flag">' + m.away.flag + '</span><span class="tname">' + m.away.name + "</span></div>" +
      "</div>" +
      '<div class="match-venue">📍 ' + m.venue + " — " + m.city + "</div>" +
      '<div class="match-countdown">' + countdownHTML(m.utc) + "</div>";
    return card;
  }

  function filtered() {
    return matches.filter(function (m) {
      if (state.stage !== "all" && m.stage !== state.stage) return false;
      if (!state.query) return true;
      var hay = [m.home.name, m.away.name, m.venue, m.city, m.group || "", STAGES[m.stage]]
        .join(" ").toLowerCase();
      return hay.indexOf(state.query) !== -1;
    });
  }

  function render() {
    var list = filtered();
    container.innerHTML = "";
    emptyState.hidden = list.length !== 0;

    // تجميع حسب اليوم
    var groups = {};
    list.forEach(function (m) {
      var key = new Date(m.utc).toLocaleDateString("ar", { year: "numeric", month: "long", day: "numeric" });
      (groups[key] = groups[key] || []).push(m);
    });

    Object.keys(groups).forEach(function (day) {
      var h = document.createElement("h2");
      h.className = "day-heading";
      h.textContent = day;
      container.appendChild(h);
      var grid = document.createElement("div");
      grid.className = "match-grid";
      groups[day].forEach(function (m) { grid.appendChild(matchCard(m)); });
      container.appendChild(grid);
    });

    updateNextMatch();
  }

  function updateNextMatch() {
    var box = document.getElementById("nextMatchBox");
    var next = matches.find(function (m) { return new Date(m.utc) - Date.now() > 0; });
    if (!next) { box.hidden = true; return; }
    box.hidden = false;
    document.getElementById("nextTeams").textContent =
      next.home.flag + " " + next.home.name + "  ضد  " + next.away.name + " " + next.away.flag;
    var p = diffParts(next.utc);
    document.getElementById("nextCountdown").textContent =
      p.d + " يوم : " + pad(p.h) + " : " + pad(p.m) + " : " + pad(p.s);
  }

  // ---- تحديث العدّادات كل ثانية بدون إعادة بناء كامل ----
  function tick() {
    document.querySelectorAll(".match-card").forEach(function (card) {
      var cd = card.querySelector(".match-countdown");
      if (cd) cd.innerHTML = countdownHTML(card.dataset.utc);
    });
    updateNextMatch();
  }

  // عرض المنطقة الزمنية
  try {
    var tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    document.getElementById("tzLine").textContent = "منطقتك الزمنية: " + tz;
  } catch (e) {}

  // سنة الحقوق تلقائياً
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  render();
  setInterval(tick, 1000);
})();
