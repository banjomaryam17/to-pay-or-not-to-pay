(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- theme toggle ---------- */
  var root = document.documentElement;
  try { var saved = localStorage.getItem("theme"); if (saved) root.setAttribute("data-theme", saved); } catch (e) {}
  var themeBtn = document.getElementById("theme-btn");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var current = root.getAttribute("data-theme");
    if (!current) current = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- ransom countdown ---------- */
  var timer = document.getElementById("ransom-timer");
  if (timer) {
    var end = Date.now() + 72 * 3600 * 1000 - 1000;
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var tick = function () {
      var s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      timer.textContent = pad(Math.floor(s / 3600)) + ":" + pad(Math.floor((s % 3600) / 60)) + ":" + pad(s % 60);
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---------- reading progress + current chapter ---------- */
  var progress = document.getElementById("progress");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".bar nav a"));
  var chapters = navLinks.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  var onScroll = function () {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = "scaleX(" + (h > 0 ? window.scrollY / h : 0) + ")";
    var current = -1;
    chapters.forEach(function (c, i) { if (c && c.getBoundingClientRect().top < window.innerHeight * 0.35) current = i; });
    navLinks.forEach(function (a, i) {
      if (i === current) {
        if (a.getAttribute("aria-current") !== "true") {
          a.setAttribute("aria-current", "true");
          var nav = a.closest("nav");
          if (nav) nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
        }
      } else a.removeAttribute("aria-current");
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- accessible tabs ---------- */
  document.querySelectorAll("[data-tabs]").forEach(function (group) {
    var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowRight" || k === "ArrowDown") n = tabs[(i + 1) % tabs.length];
        if (k === "ArrowLeft" || k === "ArrowUp") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === "Home") n = tabs[0];
        if (k === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  });

  /* ---------- glossary: open all ---------- */
  var openTerms = document.getElementById("open-terms");
  if (openTerms) openTerms.addEventListener("click", function () {
    var terms = document.querySelectorAll("details.term");
    var anyClosed = Array.prototype.some.call(terms, function (d) { return !d.open; });
    terms.forEach(function (d) { d.open = anyClosed; });
    openTerms.textContent = anyClosed ? "Close all" : "Open all";
  });

  /* ---------- utilitarianism switch ---------- */
  var utilVerdict = document.getElementById("util-verdict");
  var utilText = {
    act: { cls: "", head: "Paying might look justified.", body: "Judged on its own, paying could get systems running again quickly, keep the business alive and protect staff jobs. But there is no guarantee the criminals will decrypt anything." },
    rule: { cls: "no", head: "Paying is wrong.", body: "If every business followed the rule “pay when attacked”, ransomware would become more profitable and more businesses would keep getting hit." }
  };
  var setUtil = function (mode) {
    document.querySelectorAll("[data-util]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.util === mode ? "true" : "false"); });
    var t = utilText[mode];
    utilVerdict.className = "verdict " + t.cls;
    utilVerdict.innerHTML = "<b>" + t.head + "</b>" + t.body;
  };
  document.querySelectorAll("[data-util]").forEach(function (b) { b.addEventListener("click", function () { setUtil(b.dataset.util); }); });
  if (utilVerdict) setUtil("act");

  /* ---------- Kant: universalise the maxim ---------- */
  var world = document.getElementById("world");
  var kantBtn = document.getElementById("universalise");
  var kantVerdict = document.getElementById("kant-verdict");
  if (world) {
    for (var i = 0; i < 40; i++) world.appendChild(document.createElement("span"));
    world.children[0].classList.add("hit");
  }
  if (kantBtn) kantBtn.addEventListener("click", function () {
    var cells = Array.prototype.slice.call(world.children);
    var on = kantBtn.dataset.on === "1";
    if (on) {
      cells.forEach(function (c, i) { c.classList.toggle("hit", i === 0); });
      kantVerdict.hidden = true; kantBtn.textContent = "What if every business did this?"; kantBtn.dataset.on = "0";
      return;
    }
    var order = cells.slice(1).sort(function () { return Math.random() - 0.5; });
    order.forEach(function (c, i) { setTimeout(function () { c.classList.add("hit"); }, reduce ? 0 : i * 30); });
    setTimeout(function () { kantVerdict.hidden = false; }, reduce ? 0 : order.length * 30);
    kantBtn.textContent = "Reset"; kantBtn.dataset.on = "1";
  });

  /* ---------- Aristotle's mean ---------- */
  var meanRange = document.getElementById("mean-range");
  var meanOut = document.getElementById("mean-out");
  var meanText = [
    { cls: "no", head: "Cowardice", body: "Giving in and paying right away." },
    { cls: "", head: "Courage", body: "Getting ready before an attack happens, so that choosing not to pay is actually a possible choice, as Susquehanna Glass did." },
    { cls: "no", head: "Foolhardiness", body: "Refusing to pay without any backup plan, risking the loss of everything." }
  ];
  var setMean = function () {
    var t = meanText[+meanRange.value];
    meanOut.className = "verdict mean-out " + t.cls;
    meanOut.innerHTML = "<b>" + t.head + "</b>" + t.body;
    meanRange.setAttribute("aria-valuetext", t.head);
  };
  if (meanRange) { meanRange.addEventListener("input", setMean); setMean(); }

  /* ---------- decide first (dilemma 1) ---------- */
  document.querySelectorAll("[data-decide]").forEach(function (box) {
    var reply = box.querySelector(".reply");
    box.querySelectorAll("[data-choice]").forEach(function (b) {
      b.addEventListener("click", function () {
        box.querySelectorAll("[data-choice]").forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        reply.textContent = reply.getAttribute("data-reply-" + b.dataset.choice);
      });
    });
  });

  /* ---------- 72-hour clock (scrollytelling) ---------- */
  var ring = document.getElementById("clock-ring");
  var hoursEl = document.getElementById("clock-hours");
  var stageEl = document.getElementById("clock-label");
  var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
  var C = 2 * Math.PI * 50;
  if (ring) { ring.style.strokeDasharray = C; ring.style.strokeDashoffset = 0; }
  var setStep = function (step) {
    steps.forEach(function (s) { s.classList.toggle("active", s === step); });
    var h = +step.dataset.hours;
    hoursEl.textContent = h + "h";
    stageEl.textContent = step.dataset.stage;
    ring.style.strokeDashoffset = C * (1 - h / 72);
  };
  if (steps.length && ring) {
    setStep(steps[0]);
    var pickStep = function () {
      var line = window.innerHeight * 0.5, best = steps[0];
      steps.forEach(function (s) { if (s.getBoundingClientRect().top < line) best = s; });
      setStep(best);
    };
    window.addEventListener("scroll", pickStep, { passive: true });
    pickStep();
  }

  /* ---------- risk toggle (dilemma 3) ---------- */
  var riskLaw = document.getElementById("risk-law");
  var riskDetail = document.getElementById("risk-law-detail");
  var setRisk = function (level) {
    document.querySelectorAll("[data-risk]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.risk === level ? "true" : "false"); });
    if (level === "high") { riskLaw.textContent = "You must tell them."; riskDetail.textContent = "Without undue delay, and the DPC can order you to if you don't."; }
    else { riskLaw.textContent = "No legal duty to tell them."; riskDetail.textContent = "This is the gap where ethics becomes important."; }
  };
  document.querySelectorAll("[data-risk]").forEach(function (b) { b.addEventListener("click", function () { setRisk(b.dataset.risk); }); });
  if (riskLaw) setRisk("high");

  /* ---------- citations: highlight the reference ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.cite");
    if (!a) return;
    var ref = document.querySelector(a.getAttribute("href"));
    if (!ref) return;
    ref.classList.remove("flash"); void ref.offsetWidth; ref.classList.add("flash");
    setTimeout(function () { ref.classList.remove("flash"); }, 2200);
  });
})();
