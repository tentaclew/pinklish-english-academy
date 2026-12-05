/* Pinklish — поведение эффектов интерфейса (порт MagicUI без зависимостей).
   Единственная точка входа: PK.fx.mount(root) — идемпотентна, зовётся после каждого рендера. */
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  var PK = (G.PK = G.PK || {});
  var fx = (PK.fx = PK.fx || {});

  fx.reduced = function () {
    return !!(G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  /* NumberTicker: один раз досчитывает до значения, когда попадает в зону видимости. */
  function ticker(el) {
    var target = parseFloat(el.getAttribute("data-ticker"));
    if (!isFinite(target)) return;
    var dec = parseInt(el.getAttribute("data-ticker-dec") || "0", 10);
    var locale = PK.lang === "en" ? "en-US" : PK.lang === "kk" ? "kk-KZ" : "ru-RU";
    var fmt = function (v) {
      try { return new Intl.NumberFormat(locale, { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(v); }
      catch (e) { return String(Math.round(v)); }
    };
    if (fx.reduced() || !G.IntersectionObserver) { el.textContent = fmt(target); return; }
    el.textContent = fmt(0);
    var box = el.getBoundingClientRect();
    if (box.top < (G.innerHeight || 0) && box.bottom > 0) { runNow(); return; }
    function runNow() {
      var t0 = 0, dur = 1300;
      var step = function (t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / dur);
        el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step); else el.textContent = fmt(target);
      };
      requestAnimationFrame(step);
    }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) if (entries[i].isIntersecting) { io.disconnect(); runNow(); return; }
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
  }

  /* BlurFade: появление при прокрутке. */
  function reveal(el) {
    if (fx.reduced() || !G.IntersectionObserver) { el.classList.add("in"); return; }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) { entries[i].target.classList.add("in"); io.unobserve(entries[i].target); }
      }
    }, { rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
  }

  /* MagicCard: подсветка следует за курсором. */
  function spot(el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
    el.addEventListener("pointerleave", function () {
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
    });
  }

  /* Marquee: дублируем дорожку, чтобы цикл был бесшовным. */
  function marquee(el) {
    var track = el.querySelector(".fx-track");
    if (!track || el.children.length > 1) return;
    var copy = track.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    el.appendChild(copy);
  }

  var kinds = [
    ["[data-ticker]", ticker],
    ["[data-reveal]", reveal],
    [".fx-spot", spot],
    [".fx-marquee", marquee],
  ];

  fx.mount = function (root) {
    var scope = root || document;
    for (var k = 0; k < kinds.length; k++) {
      var sel = kinds[k][0], fn = kinds[k][1];
      var list = PK.$$(sel, scope);
      if (scope.matches && scope.matches(sel)) list.unshift(scope);
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        if (el.dataset.fxDone) continue;
        el.dataset.fxDone = "1";
        try { fn(el); } catch (err) { console.error("fx " + sel, err); }
      }
    }
  };
})();
