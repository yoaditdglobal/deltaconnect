/* Delta Connect — page behaviour: events list, join form, nav and reveal. */
(function () {
  var doc = document.documentElement;
  doc.classList.add("js");

  /* ---------- helpers ---------- */
  var MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  var ICON = {
    clock: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    screen: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>'
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeUrl(u) {
    return /^https?:\/\//i.test(u || "") ? u : "";
  }
  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function today() {
    var d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }
  function isOnline(e) { return e.type === "online"; }
  function typeLabel(e) { return isOnline(e) ? "Online" : "In person"; }

  /* ---------- events ---------- */
  var all = (window.DELTA_CONNECT_EVENTS || []).filter(function (e) { return parseDate(e.date); });
  var now = today();
  var upcoming = all.filter(function (e) { return parseDate(e.date) >= now; })
    .sort(function (a, b) { return parseDate(a.date) - parseDate(b.date); });
  var past = all.filter(function (e) { return parseDate(e.date) < now; })
    .sort(function (a, b) { return parseDate(b.date) - parseDate(a.date); });

  function card(e) {
    var d = parseDate(e.date);
    var big = e.dateLabel ? "" : String(d.getDate());
    var small = e.dateLabel ? e.dateLabel : DAYS[d.getDay()] + "<br>" + MONTHS[d.getMonth()] + " " + d.getFullYear();
    var url = safeUrl(e.link);
    var label = esc(e.linkLabel || (url ? "Register" : "Get an invite"));
    var btn = url
      ? '<a class="btn btn--grad" href="' + esc(url) + '" target="_blank" rel="noopener">' + label + ' <span class="arr">→</span></a>'
      : '<a class="btn btn--grad" href="#join" data-interest="' + (isOnline(e) ? "online" : "in-person") + '">' + label + ' <span class="arr">→</span></a>';
    return '<article class="evcard reveal" data-type="' + esc(e.type) + '">' +
      '<div class="evcard__top"><span class="evtype' + (isOnline(e) ? " evtype--online" : "") + '">' + typeLabel(e) + "</span>" +
      (e.placeholder ? '<span class="evflag" title="Sample event: replace in assets/events.js">Placeholder</span>' : "") + "</div>" +
      '<div class="evdate">' + (big ? "<b>" + big + "</b>" : "") + "<span" + (big ? "" : ' style="font-size:18px;color:#fff"') + ">" + (e.dateLabel ? esc(small) : small) + "</span></div>" +
      "<h3>" + esc(e.title) + "</h3>" +
      '<p class="evcard__sum">' + esc(e.summary) + "</p>" +
      '<div class="evmeta">' +
        (e.time ? "<span>" + ICON.clock + esc(e.time) + "</span>" : "") +
        (e.location ? "<span>" + (isOnline(e) ? ICON.screen : ICON.pin) + esc(e.location) + "</span>" : "") +
      "</div>" + btn + "</article>";
  }

  var list = document.getElementById("evlist");
  var empty = document.getElementById("evempty");
  var filter = document.getElementById("evfilter");

  function renderUpcoming(kind) {
    if (!list) return;
    var shown = upcoming.filter(function (e) { return kind === "all" || e.type === kind; });
    list.innerHTML = shown.map(card).join("");
    list.hidden = shown.length === 0;
    if (empty) empty.hidden = shown.length !== 0;
    observe(list.querySelectorAll(".reveal"));
  }

  if (filter) {
    // hide the filter when there's only one kind of event to choose from
    var kinds = {};
    upcoming.forEach(function (e) { kinds[e.type] = 1; });
    if (Object.keys(kinds).length < 2) filter.hidden = true;
    filter.addEventListener("click", function (ev) {
      var b = ev.target.closest("button[data-kind]");
      if (!b) return;
      filter.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      renderUpcoming(b.getAttribute("data-kind"));
    });
  }

  // past events listed in events.js (the July 2026 Summit has its own recap card)
  var pastList = document.getElementById("pastlist");
  if (pastList && past.length) {
    pastList.innerHTML = past.map(function (e) {
      var d = parseDate(e.date);
      var rec = safeUrl(e.recording);
      var img = /^[\w\/.-]+\.(png|jpe?g|webp)$/i.test(e.image || "") ? e.image : "";
      var pic = img ? '<img src="' + esc(img) + '" alt="' + esc(e.imageAlt || e.title) + '" loading="lazy"' +
        (e.imagePosition ? ' style="object-position:' + esc(e.imagePosition) + '"' : "") + ">" : "";
      return '<article class="pastrow reveal' + (img ? " pastrow--img" : "") + '">' +
        (img ? (rec ? '<a class="pastrow__img" href="' + esc(rec) + '" target="_blank" rel="noopener" tabindex="-1">' + pic + "</a>" : '<div class="pastrow__img">' + pic + "</div>") : "") +
        '<div class="t"><div class="pastrow__meta"><span class="evtype' + (isOnline(e) ? " evtype--online" : "") + '">' + typeLabel(e) + "</span>" +
        '<span class="d">' + d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear() + "</span></div>" +
        "<h3>" + esc(e.title) + "</h3>" + (e.summary ? "<p>" + esc(e.summary) + "</p>" : "") + "</div>" +
        (rec ? '<a class="btn" href="' + esc(rec) + '" target="_blank" rel="noopener">▶ Watch the replay</a>' : "") +
        "</article>";
    }).join("");
    pastList.hidden = false;
  }

  // "Get an invite" buttons pre-select the matching interest in the join form
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest("a[data-interest]");
    if (!a) return;
    var r = document.querySelector('#joinForm input[name="interest"][value="' + a.getAttribute("data-interest") + '"]');
    if (r) r.checked = true;
  });

  /* ---------- join form (Netlify Forms via AJAX, plain POST without JS) ---------- */
  var form = document.getElementById("joinForm");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var err = form.querySelector(".jform__err");
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var btn = form.querySelector('button[type="submit"]');
      btn.setAttribute("aria-disabled", "true");
      var body = new URLSearchParams(new FormData(form)).toString();
      fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          form.innerHTML = '<div class="jform__ok" role="status"><b>You\'re on the list.</b><p>We\'ll send you the next invite as soon as dates are set.</p></div>';
        })
        .catch(function () {
          btn.removeAttribute("aria-disabled");
          if (err) { err.hidden = false; }
        });
    });
  }

  /* ---------- nav + progress bar ---------- */
  var nav = document.getElementById("nav");
  var bar = document.getElementById("scrollbar");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    if (nav) nav.classList.toggle("is-stuck", y > 12);
    if (bar) {
      var max = doc.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  /* ---------- reveal on scroll ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }) : null;
  function observe(nodes) {
    Array.prototype.forEach.call(nodes, function (el, i) {
      el.style.transitionDelay = (i % 3) * 90 + "ms";
      if (io) io.observe(el); else el.classList.add("in");
    });
  }

  renderUpcoming("all");
  observe(document.querySelectorAll(".reveal:not(.evcard)"));
  onScroll();
})();
