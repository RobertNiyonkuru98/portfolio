/* Site interactions: scroll reveal, work filter, copy-email, active nav. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Scroll reveal (staggered within a group) ---- */
  var revealables = document.querySelectorAll(".reveal");
  if (revealables.length) {
    if (reduce || !("IntersectionObserver" in window)) {
      revealables.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      var groups = new Map();
      revealables.forEach(function (el) {
        var parent = el.parentElement;
        var n = groups.get(parent) || 0;
        groups.set(parent, n + 1);
        el.style.setProperty("--d", Math.min(n, 5) * 70 + "ms");
      });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      revealables.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---- Work filters (home + work page) ---- */
  var filters = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-cat]"));
  var empty = document.querySelector("[data-empty]");
  var count = document.querySelector("[data-count]");

  function applyFilter(key) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = key === "all" || card.getAttribute("data-cat") === key;
      card.hidden = !match;
      if (match) {
        shown += 1;
        card.classList.add("is-in");
      }
    });
    filters.forEach(function (f) {
      f.setAttribute("aria-pressed", String(f.getAttribute("data-filter") === key));
    });
    if (empty) empty.classList.toggle("is-visible", shown === 0);
    if (count) count.textContent = (shown < 10 ? "0" : "") + shown + (shown === 1 ? " project" : " projects");
  }

  if (filters.length && cards.length) {
    filters.forEach(function (f) {
      f.addEventListener("click", function () { applyFilter(f.getAttribute("data-filter")); });
    });
    var reset = document.querySelector("[data-reset]");
    if (reset) reset.addEventListener("click", function () { applyFilter("all"); });
  }

  /* ---- Copy email ---- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var label = btn.querySelector("[data-copy-label]") || btn;
    var original = label.textContent;
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      var done = function () {
        label.textContent = "Copied";
        btn.classList.add("is-copied");
        setTimeout(function () { label.textContent = original; btn.classList.remove("is-copied"); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(function () { window.location.href = "mailto:" + value; });
      } else {
        window.location.href = "mailto:" + value;
      }
    });
  });

  /* ---- Active section in nav (home) ---- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[href^='#']"));
  if (navLinks.length && "IntersectionObserver" in window) {
    var map = {};
    navLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && map[entry.target.id]) {
          navLinks.forEach(function (a) { a.classList.remove("is-active"); });
          map[entry.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }

  /* ---- Header hairline softens on scroll ---- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.style.boxShadow = window.scrollY > 8 ? "0 8px 24px -20px rgba(27,33,28,.35)" : "none";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
