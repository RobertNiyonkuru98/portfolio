/* Site interactions: scroll reveal, work filter, copy-email, active nav. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Toast ---- */
  function showToast(message) {
    var el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-on");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("is-on"); }, 1800);
  }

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
      var match = key === "all" || card.getAttribute("data-cat").split(" ").indexOf(key) !== -1;
      card.hidden = !match;
      if (match) {
        shown += 1;
        card.classList.add("is-in");
        card.classList.remove("is-pop");
        void card.offsetWidth;
        card.classList.add("is-pop");
      }
    });
    /* Wide panels: the first card, plus the last one when the rest would leave a gap. */
    var visible = cards.filter(function (card) { return !card.hidden; });
    visible.forEach(function (card, i) {
      card.classList.toggle("is-wide", i === 0 || (i === visible.length - 1 && i % 2 === 1));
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
        showToast("Email copied to clipboard");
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

  /* ---- Scroll progress bar ---- */
  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  var onBar = function () {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = "scaleX(" + ratio + ")";
  };
  window.addEventListener("scroll", onBar, { passive: true });
  window.addEventListener("resize", onBar);
  onBar();

})();

/* ---- Work page tabs. Without JS both lists stay visible. ---- */
(function () {
  var list = document.querySelector('[role="tablist"]');
  if (!list) return;
  var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      panel.hidden = !on;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", t.id);
      if (on) panel.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
      select(tab);
      history.replaceState(null, "", tab.id === "tab-github" ? "#github" : location.pathname);
    });
    tab.addEventListener("keydown", function (e) {
      var step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (step) { e.preventDefault(); select(tabs[(i + step + tabs.length) % tabs.length], true); }
    });
  });
  list.hidden = false;
  select(tabs[location.hash === "#github" ? 1 : 0]);
})();

/* ---- Spotlight that follows the pointer across a project card.
   Plain-JS take on React Bits "SpotlightCard" (reactbits.dev). Mouse only. ---- */
(function () {
  if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
  document.querySelectorAll(".project, .cap").forEach(function (card) {
    card.classList.add("has-spotlight");
    card.addEventListener("pointermove", function (e) {
      var box = card.getBoundingClientRect();
      card.style.setProperty("--x", e.clientX - box.left + "px");
      card.style.setProperty("--y", e.clientY - box.top + "px");
    });
  });
})();

/* ---- One button stops everything that moves on its own. Remembered. ---- */
(function () {
  var btn = document.querySelector("[data-motion-toggle]");
  if (!btn) return;
  function set(off) {
    document.documentElement.classList.toggle("motion-off", off);
    btn.textContent = off ? "Play motion" : "Pause motion";
    window.dispatchEvent(new Event("motionchange"));
  }
  var saved = false;
  try { saved = localStorage.getItem("motion") === "off"; } catch (e) {}
  if (saved) set(true);
  btn.addEventListener("click", function () {
    var off = !document.documentElement.classList.contains("motion-off");
    set(off);
    try { localStorage.setItem("motion", off ? "off" : "on"); } catch (e) {}
  });
})();

/* ---- Case study contents: mark the section on screen. ---- */
(function () {
  var links = document.querySelectorAll(".toc a");
  if (!links.length || !("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) { a.classList.toggle("is-active", a.hash === "#" + entry.target.id); });
    });
  }, { rootMargin: "-20% 0px -60% 0px" });
  document.querySelectorAll(".case-card[id]").forEach(function (s) { io.observe(s); });
})();
