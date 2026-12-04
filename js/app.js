/* Boot. Runs after every data and page file has registered itself. */
(function () {
  "use strict";
  PK.topics = PK.topics || [];
  PK.grammar = PK.grammar || [];
  if (!PK.PAGES.notfound) {
    PK.page("notfound", { hidden: true, render(el) { el.innerHTML = `<div class="empty">${PK.icon("map")}<h2>${PK.esc(PK.t("nav.notfound"))}</h2><p class="mt8"><a href="#/dashboard">${PK.esc(PK.t("nav.dashboard"))}</a></p></div>`; } });
  }
  function start() { PK.boot(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
