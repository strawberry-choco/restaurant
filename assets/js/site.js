/* 02 — Panda Club */
(function () {
  "use strict";

  var STORAGE = "tokyo-panda-lang";
  var lang = "de";
  try { lang = localStorage.getItem(STORAGE) || "de"; } catch (e) {}

  var leaf = '<svg class="leaf" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 4c-8.5 0-14 4.2-14 10a6 6 0 0 0 6 6c5.8 0 8-5.5 8-16Z"/><path d="M4 21c1.8-5.4 5.5-9.2 11-12"/></svg>';

  var t = {
    de: {
      locale: "de-AT",
      showAllergens: "Allergene zeigen",
      hideAllergens: "Allergene ausblenden",
      openNow: "Jetzt offen",
      until: "bis",
      opensAt: "Öffnet",
      closedToday: "Dienstag Ruhetag",
      closed: "Zu",
      tomorrow: "morgen",
      dishes: "Gerichte",
      openMenu: "Menü öffnen",
      closeMenu: "Menü schließen",
      lunchIncludes: "Inklusive pikante Suppe, Frühlingsrolle oder Minirolle und Reis."
    },
    en: {
      locale: "en-IE",
      showAllergens: "Show allergens",
      hideAllergens: "Hide allergens",
      openNow: "Open now",
      until: "until",
      opensAt: "Opens",
      closedToday: "Closed on Tuesdays",
      closed: "Closed",
      tomorrow: "tomorrow",
      dishes: "dishes",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      lunchIncludes: "Includes hot and sour soup, spring roll or mini roll, and rice."
    }
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function price(v) {
    return new Intl.NumberFormat(t[lang].locale, { style: "currency", currency: "EUR" }).format(v);
  }

  /* --- language --------------------------------------------------------- */

  function applyAttributes() {
    $$("[data-de-title]").forEach(function (el) {
      var v = el.getAttribute("data-" + lang + "-title");
      if (v) el.textContent = v;
    });
    $$("[data-de-alt]").forEach(function (el) {
      var v = el.getAttribute("data-" + lang + "-alt");
      if (v) el.setAttribute("alt", v);
    });
    $$("[data-de-aria]").forEach(function (el) {
      var v = el.getAttribute("data-" + lang + "-aria");
      if (v) el.setAttribute("aria-label", v);
    });
    $$("[data-de-desc]").forEach(function (el) {
      var v = el.getAttribute("data-" + lang + "-desc");
      if (v) el.setAttribute("content", v);
    });
  }

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    try { localStorage.setItem(STORAGE, lang); } catch (e) {}
    applyAttributes();
    updateStatus();
    updateNavLabel();
    renderMenu();
    renderLunch();
    updateAllergenBtn();
  }

  /* --- opening hours ---------------------------------------------------- */

  function viennaNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Vienna", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      var h = parseInt(o.hour, 10);
      if (h === 24) h = 0;
      return { day: o.weekday, minutes: h * 60 + parseInt(o.minute, 10) };
    } catch (e) {
      var d = new Date();
      return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()], minutes: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function nextOpen(now) {
    var order = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    var i = order.indexOf(now.day);
    for (var n = 1; n <= 7; n++) {
      var cand = order[(i + n) % 7];
      if (cand !== "Tue") {
        var names = lang === "de"
          ? { Mon: "Mo.", Tue: "Di.", Wed: "Mi.", Thu: "Do.", Fri: "Fr.", Sat: "Sa.", Sun: "So." }
          : { Mon: "Mon", Tue: "Tue", Wed: "Wed", Thu: "Thu", Fri: "Fri", Sat: "Sat", Sun: "Sun" };
        return names[cand] + " 11:00";
      }
    }
    return "11:00";
  }

  function statusState(now) {
    var tt = t[lang];
    if (now.day === "Tue") return { open: false, text: tt.closedToday + " · " + tt.opensAt + " " + nextOpen(now) };
    var m = now.minutes;
    if (m < 660) return { open: false, text: tt.opensAt + " 11:00" };
    if (m < 900) return { open: true, text: tt.openNow + " · " + tt.until + " 15:00" };
    if (m < 1020) return { open: false, text: tt.opensAt + " 17:00" };
    if (m < 1320) return { open: true, text: tt.openNow + " · " + tt.until + " 22:00" };
    return { open: false, text: tt.closed + " · " + tt.opensAt + " " + nextOpen(now) };
  }

  function updateStatus() {
    var s = statusState(viennaNow());
    $$("[data-open-text]").forEach(function (el) { el.textContent = s.text; });
    $$("[data-open-dot]").forEach(function (el) {
      el.classList.toggle("is-open", s.open);
      el.classList.toggle("is-closed", !s.open);
    });
    $$(".status-pill").forEach(function (el) {
      el.classList.toggle("is-open", s.open);
      el.classList.toggle("is-closed", !s.open);
    });
  }

  /* --- menu ------------------------------------------------------------- */

  function itemMarkup(item) {
    var desc = item["desc" + cap(lang)];
    var allergens = item.allergens && item.allergens.length
      ? '<span class="allergens">(' + esc(item.allergens.join(", ")) + ')</span>' : "";
    return '<li class="menu-item" data-veg="' + (item.veg ? "1" : "0") + '">' +
      '<span class="no">' + esc(item.no || "") + '</span>' +
      '<span class="name">' + esc(item[lang]) + allergens +
        (desc ? '<span class="desc">' + esc(desc) + '</span>' : "") +
      '</span>' +
      '<span class="leader" aria-hidden="true"></span>' +
      '<span class="price">' + price(item.price) + '</span>' +
    '</li>';
  }

  function renderMenu() {
    var root = $("[data-menu-root]");
    if (!root || !window.TOKYO_MENU) return;
    var data = window.TOKYO_MENU;
    var total = 0;
    var html = data.groups.map(function (group) {
      var cards = group.categories.map(function (catId) {
        var cat = data.categories[catId];
        total += cat.items.length;
        var note = cat["note" + cap(lang)];
        return '<article class="menu-card" id="cat-' + catId + '">' +
          '<h3>' + esc(cat[lang]) + '<span class="cat-count" data-total="' + cat.items.length + '">' + cat.items.length + '</span></h3>' +
          (note ? '<p class="cat-note">' + esc(note) + '</p>' : "") +
          '<ul class="menu-items">' + cat.items.map(itemMarkup).join("") + '</ul>' +
        '</article>';
      }).join("");
      return '<section class="menu-group" id="gruppe-' + group.id + '" data-menu-group>' +
        '<header class="group-head"><h2>' + esc(group[lang]) + '</h2></header>' +
        '<div class="menu-card-grid">' + cards + '</div>' +
      '</section>';
    }).join("");
    root.innerHTML = html;
    $$("[data-dish-count]").forEach(function (el) { el.textContent = total; });
    observeGroups();
    applyVegFilter();
  }

  function renderLunch() {
    var root = $("[data-lunch-root]");
    if (!root || !window.TOKYO_MENU) return;
    var data = window.TOKYO_MENU;
    root.innerHTML = data.lunch.items.map(function (item) {
      var a = item.allergens && item.allergens.length
        ? '<span class="allergens">(' + esc(item.allergens.join(", ")) + ')</span>' : "";
      return '<li class="lunch-item">' +
        '<span class="no">' + esc(item.no) + '</span>' +
        '<span class="name">' + esc(item[lang]) + a + '</span>' +
        '<span class="leader" aria-hidden="true"></span>' +
        '<span class="price">' + price(item.price) + '</span>' +
      '</li>';
    }).join("");
    var inc = $("[data-lunch-includes]");
    if (inc) inc.textContent = t[lang].lunchIncludes;
  }

  var groupIO = null;
  function observeGroups() {
    var links = $$(".chips a");
    var groups = $$("[data-menu-group]");
    if (!links.length || !groups.length || !("IntersectionObserver" in window)) return;
    if (groupIO) groupIO.disconnect();
    groupIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) {
          l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id);
        });
      });
    }, { rootMargin: "-38% 0px -52% 0px", threshold: 0 });
    groups.forEach(function (g) { groupIO.observe(g); });
  }

  function updateAllergenBtn() {
    var btn = $("[data-toggle-allergens]");
    if (!btn) return;
    var hidden = document.body.classList.contains("hide-allergens");
    btn.setAttribute("aria-pressed", hidden ? "true" : "false");
    var de = $(".l-de", btn);
    var en = $(".l-en", btn);
    if (de || en) {
      if (de) de.textContent = hidden ? t.de.showAllergens : t.de.hideAllergens;
      if (en) en.textContent = hidden ? t.en.showAllergens : t.en.hideAllergens;
    } else {
      btn.textContent = hidden ? t[lang].showAllergens : t[lang].hideAllergens;
    }
  }

  var vegOnly = false;

  function applyVegFilter() {
    var btn = $("[data-veg-filter]");
    document.body.classList.toggle("only-veg", vegOnly);

    $$(".menu-card").forEach(function (card) {
      var items = $$(".menu-item", card);
      var shown = vegOnly ? items.filter(function (li) { return li.getAttribute("data-veg") === "1"; }) : items;
      card.classList.toggle("is-empty", shown.length === 0);
      var count = $(".cat-count", card);
      if (count) count.textContent = shown.length;
    });

    $$(".menu-group").forEach(function (group) {
      var hasCards = !vegOnly || $$(".menu-card", group).some(function (card) {
        return !card.classList.contains("is-empty");
      });
      group.classList.toggle("is-empty", !hasCards);
    });

    $$(".chips a").forEach(function (link) {
      var target = $(link.getAttribute("href"));
      link.classList.toggle("is-empty", !!target && target.classList.contains("is-empty"));
    });

    if (btn) btn.setAttribute("aria-pressed", vegOnly ? "true" : "false");
  }

  function initVegFilter() {
    var btn = $("[data-veg-filter]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      vegOnly = !vegOnly;
      applyVegFilter();
    });
    applyVegFilter();
  }

  /* --- ui --------------------------------------------------------------- */

  function initLang() {
    $$("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () { applyLang(lang === "de" ? "en" : "de"); });
    });
  }

  function updateNavLabel() {
    var burger = $(".burger");
    if (!burger) return;
    var open = document.body.classList.contains("nav-open");
    burger.setAttribute("aria-label", open ? t[lang].closeMenu : t[lang].openMenu);
  }

  function closeNav(focusBurger) {
    var burger = $(".burger");
    document.body.classList.remove("nav-open");
    if (burger) {
      burger.setAttribute("aria-expanded", "false");
      if (focusBurger) burger.focus();
    }
    updateNavLabel();
  }

  function initNav() {
    var burger = $(".burger");
    if (!burger) return;
    updateNavLabel();

    burger.addEventListener("click", function () {
      var open = !document.body.classList.contains("nav-open");
      document.body.classList.toggle("nav-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      updateNavLabel();
      if (open) {
        var first = $(".main-nav a");
        if (first) setTimeout(function () { first.focus(); }, 80);
      }
    });

    $$(".main-nav a").forEach(function (a) {
      a.addEventListener("click", function () { closeNav(false); });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) closeNav(true);
    });

    document.addEventListener("click", function (e) {
      if (!document.body.classList.contains("nav-open")) return;
      if (e.target.closest(".main-nav") || e.target.closest(".burger")) return;
      closeNav(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820 && document.body.classList.contains("nav-open")) closeNav(false);
    });
  }

  function initAllergens() {
    var btn = $("[data-toggle-allergens]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      document.body.classList.toggle("hide-allergens");
      updateAllergenBtn();
    });
    updateAllergenBtn();
  }

  function initReveal() {
    var els = $$("[data-pop]");
    if (!els.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    document.documentElement.classList.add("reveal-ready");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  function initMisc() {
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    $$("[data-print]").forEach(function (btn) { btn.addEventListener("click", function () { window.print(); }); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyAttributes();
    initLang();
    initNav();
    initAllergens();
    initVegFilter();
    initReveal();
    initMisc();
    updateStatus();
    renderMenu();
    renderLunch();
    setInterval(updateStatus, 60000);
  });
})();
