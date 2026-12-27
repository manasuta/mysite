// js/main.js — behavior layer
(function () {
  "use strict";
  const D = (typeof PORTFOLIO_DATA !== "undefined") ? PORTFOLIO_DATA : { timeline: [], now: [] };
  const root = document.documentElement;
  const body = document.body;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  body.classList.add("js");

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ── Language ── */
  const savedLang = store.get("lang");
  let lang = savedLang
    || ((navigator.language || "ja").toLowerCase().startsWith("ja") ? "ja" : "en");

  function localize(scope, l) {
    l = l || lang;
    scope.querySelectorAll("[data-en]").forEach(el => {
      const v = el.getAttribute(l === "ja" ? "data-ja" : "data-en");
      if (v != null) el.innerHTML = v;
    });
  }
  function applyLang(l) {
    lang = l;
    body.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    localize(document, l);
    $$(".seg-btn").forEach(b => {
      const selected = b.dataset.lang === l;
      b.classList.toggle("is-on", selected);
      b.setAttribute("aria-pressed", String(selected));
    });
    $("#nav-burger")?.setAttribute("aria-label", l === "ja" ? "メニュー" : "Menu");
    applyTheme(theme);
    store.set("lang", l);
  }
  $$(".seg-btn").forEach(b => b.addEventListener("click", () => applyLang(b.dataset.lang)));

  /* ── Theme: auto → light → dark ── */
  const themeBtn = $("#theme-btn");
  const themeOrder = ["light", "dark", "auto"];
  const themeLabel = {
    ja: { auto: "自動 (システム連動)", light: "ライト", dark: "ダーク" },
    en: { auto: "System", light: "Light", dark: "Dark" }
  };
  let theme = store.get("theme") || "light";

  function applyTheme(t) {
    theme = t;
    if (t === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", t);
    if (themeBtn) {
      const label = lang === "ja" ? "外観モード: " + themeLabel.ja[t] : "Appearance: " + themeLabel.en[t];
      themeBtn.setAttribute("aria-label", label + (lang === "ja" ? "（タップで切替）" : " (switch theme)"));
      themeBtn.title = label;
    }
    store.set("theme", t);
  }
  if (themeBtn) themeBtn.addEventListener("click", () => {
    applyTheme(themeOrder[(themeOrder.indexOf(theme) + 1) % themeOrder.length]);
  });

  /* ── Timeline ── */
  const tl = $("#timeline");
  if (tl) {
    D.timeline.forEach(it => {
      const li = document.createElement("li");
      li.className = "tl-item" + (it.featured ? " featured" : "");
      let markHtml = "";
      if (it.badge) {
        const m = { award: "m-award", apple: "m-apple", intern: "m-intern" }[it.badge.kind] || "m-apple";
        markHtml = `<span class="tl-mark ${m}" data-en="${it.badge.label.en}" data-ja="${it.badge.label.ja}">${it.badge.label.ja}</span>`;
      }
      li.innerHTML =
        `<span class="tl-dot k-${it.kind}"></span>` +
        `<div class="tl-date">${it.date}</div>` +
        `<div class="tl-title" data-en="${esc(it.title.en)}" data-ja="${esc(it.title.ja)}">${it.title.ja}</div>` +
        `<p class="tl-body" data-en="${esc(it.body.en)}" data-ja="${esc(it.body.ja)}">${it.body.ja}</p>` +
        markHtml;
      if (it.link) {
        const link = document.createElement("a");
        link.href = it.link.href;
        link.className = "tl-link";
        link.dataset.ja = it.link.label.ja;
        link.dataset.en = it.link.label.en;
        li.appendChild(link);
      }
      tl.appendChild(li);
    });
  }

  /* ── Now ── */
  const ng = $("#now-grid");
  if (ng) {
    const statusText = {
      upcoming: { ja: "参加予定", en: "Upcoming" },
      active:   { ja: "活動中", en: "Active" },
      planning: { ja: "企画中", en: "Planning" }
    };
    D.now.forEach(n => {
      const st = statusText[n.status] || statusText.active;
      const card = document.createElement("article");
      card.className = "now-card";
      const logo = n.logo ? `<div class="now-logo"><img src="${n.logo}" alt="CYPR logo"></div>` : "";
      card.innerHTML = logo +
        `<span class="now-status s-${n.status}"><span class="nd"></span><span data-en="${st.en}" data-ja="${st.ja}">${st.ja}</span></span>` +
        `<h3 class="now-title" data-en="${esc(n.title.en)}" data-ja="${esc(n.title.ja)}">${n.title.ja}</h3>` +
        `<p class="now-body" data-en="${esc(n.body.en)}" data-ja="${esc(n.body.ja)}">${n.body.ja}</p>`;
      ng.appendChild(card);
    });
  }

  function esc(s) { return String(s).replace(/"/g, "&quot;"); }

  /* ── Apply language after dynamic render ── */
  applyLang(lang);

  /* ── Reveal on scroll ── */
  $$(".bento .widget").forEach((w, i) => w.style.setProperty("--i", i));
  const revealTargets = $$(".sec-head, .widget, .app-list, .tl-item, .now-card, .contact-card");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(el => el.classList.add("in"));
  } else {
    revealTargets.forEach(el => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealTargets.forEach(el => io.observe(el));
  }

  /* ── Mobile nav ── */
  const burger = $("#nav-burger");
  const navLinks = $("#nav-links");
  const mobileNav = window.matchMedia("(max-width: 860px)");
  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    navLinks.inert = !open && mobileNav.matches;
    burger.setAttribute("aria-expanded", String(open));
  }
  if (burger && navLinks) {
    setMenu(false);
    mobileNav.addEventListener("change", () => setMenu(false));
    burger.addEventListener("click", () => {
      const open = !navLinks.classList.contains("open");
      setMenu(open);
      if (open) $("a", navLinks).focus();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        setMenu(false);
        burger.focus();
      }
    });
    navLinks.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
    navLinks.addEventListener("focusout", e => {
      if (mobileNav.matches && !navLinks.contains(e.relatedTarget) && e.relatedTarget !== burger) setMenu(false);
    });
  }

  /* ── Active section in nav ── */
  const linkMap = {};
  $$(".nav-links a").forEach(a => { linkMap[a.getAttribute("href").slice(1)] = a; });
  const sections = $$("main section[id], header[id]");
  if ("IntersectionObserver" in window) {
    const so = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        const a = linkMap[e.target.id];
        if (!a) return;
        if (e.isIntersecting) {
          $$(".nav-links a").forEach(x => x.classList.remove("is-active"));
          a.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => so.observe(s));
  }

  /* ── Work detail sheet (App Store-style) ── */
  const sheet = $("#sheet");
  const sheetBody = $("#sheet-body");
  const rows = new Map($$(".app-row").map(row => [row.dataset.proj, row]));
  const back = $(".sheet-back", sheet);
  let activeId = null;
  let sheetTimer = null;

  function setBackgroundInert(value) {
    $$("body > .skip-link, body > nav, body > footer, main > :not(#work), #work > .wrap")
      .forEach(el => { el.inert = value; });
  }

  function openSheet(id) {
    const src = document.getElementById("src-" + id);
    if (!src || id === activeId) return;
    clearTimeout(sheetTimer);
    activeId = id;
    sheetBody.innerHTML = src.innerHTML;
    $(".detail-name", sheetBody).id = "sheet-title";
    localize(sheetBody);
    sheet.hidden = false;
    sheet.inert = false;
    void sheet.offsetWidth;
    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
    body.classList.add("sheet-open");
    setBackgroundInert(true);
    sheetBody.scrollTop = 0;
    back.focus({ preventScroll: true });
  }

  function closeSheet() {
    if (!activeId) return;
    const row = rows.get(activeId);
    activeId = null;
    sheet.classList.remove("open");
    body.classList.remove("sheet-open");
    setBackgroundInert(false);
    if (location.hash === "#work" || !location.hash) row.focus({ preventScroll: true });
    sheet.inert = true;
    sheet.setAttribute("aria-hidden", "true");
    const finish = () => { sheet.hidden = true; sheetBody.innerHTML = ""; };
    if (reduceMotion) finish();
    else sheetTimer = setTimeout(finish, 440);
  }

  function syncSheet() {
    const id = location.hash.slice(1);
    if (rows.has(id)) openSheet(id);
    else closeSheet();
  }

  function dismiss() {
    if (!activeId) return;
    if (history.state?.portfolioProject === activeId) {
      history.back();
    } else {
      // A shared link may have an unrelated site behind it in the history.
      history.replaceState(null, "", "#work");
      closeSheet();
      $("#work").scrollIntoView({ behavior: "instant" });
    }
  }

  if (sheet) {
    rows.forEach((row, id) => {
      row.addEventListener("click", () => {
        history.pushState({ portfolioProject: id }, "", "#" + id);
        openSheet(id);
      });
    });
    $$("[data-close]", sheet).forEach(el => el.addEventListener("click", dismiss));
    window.addEventListener("popstate", syncSheet);
    window.addEventListener("hashchange", syncSheet);
    document.addEventListener("keydown", e => {
      if (!activeId) return;
      if (e.key === "Escape") { e.preventDefault(); dismiss(); }
      if (e.key !== "Tab") return;
      const focusable = $$("button, [tabindex='0'], a[href]", sheet);
      const last = focusable.at(-1);
      if (e.shiftKey && document.activeElement === back) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        back.focus();
      }
    });
    syncSheet();
  }
})();
