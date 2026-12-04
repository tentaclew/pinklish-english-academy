/* Pinklish — page "dictionary": the big dictionary (search, filters, paginated list, word cards). */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "dc.titleA": "Большой", "dc.titleB": "словарь",
      "dc.sub": "Английские слова с транскрипцией, переводом на русский и казахский, примерами и озвучкой.",
      "dc.loaded": "Загружено слов: {n}", "dc.found": "Найдено: {n}", "dc.savedN": "В моём словаре: {n}",
      "dc.search": "Слово на английском, русском или казахском", "dc.allCats": "Все категории", "dc.allPos": "Все части речи",
      "dc.more": "Показать ещё", "dc.shown": "Показано {a} из {b}", "dc.none": "Ничего не найдено. Измените запрос или фильтры.",
      "dc.empty": "Словарь пока пуст или ещё загружается.", "dc.reset": "Сбросить фильтры", "dc.forms": "Формы", "dc.pr": "Произношение",
      "dc.us": "Американское произношение", "dc.uk": "Британское произношение", "dc.lvl": "Уровень", "dc.pos": "Часть речи",
    },
    kk: {
      "dc.titleA": "Үлкен", "dc.titleB": "сөздік",
      "dc.sub": "Транскрипциясы, орысша және қазақша аудармасы, мысалдары мен дыбысы бар ағылшын сөздері.",
      "dc.loaded": "Жүктелген сөздер: {n}", "dc.found": "Табылды: {n}", "dc.savedN": "Менің сөздігімде: {n}",
      "dc.search": "Ағылшынша, орысша немесе қазақша сөз", "dc.allCats": "Барлық санаттар", "dc.allPos": "Барлық сөз таптары",
      "dc.more": "Тағы көрсету", "dc.shown": "{b} сөздің {a} көрсетілді", "dc.none": "Ештеңе табылмады. Сұрауды немесе сүзгілерді өзгертіңіз.",
      "dc.empty": "Сөздік әзірге бос немесе әлі жүктелуде.", "dc.reset": "Сүзгілерді тазалау", "dc.forms": "Формалары", "dc.pr": "Айтылуы",
      "dc.us": "Американдық айтылым", "dc.uk": "Британдық айтылым", "dc.lvl": "Деңгей", "dc.pos": "Сөз табы",
    },
    en: {
      "dc.titleA": "Big", "dc.titleB": "dictionary",
      "dc.sub": "English words with transcription, Russian and Kazakh translations, examples and audio.",
      "dc.loaded": "Words loaded: {n}", "dc.found": "Found: {n}", "dc.savedN": "In my dictionary: {n}",
      "dc.search": "Word in English, Russian or Kazakh", "dc.allCats": "All categories", "dc.allPos": "All parts of speech",
      "dc.more": "Show more", "dc.shown": "Showing {a} of {b}", "dc.none": "Nothing found. Change the search or filters.",
      "dc.empty": "The dictionary is empty or still loading.", "dc.reset": "Reset filters", "dc.forms": "Forms", "dc.pr": "Pronunciation",
      "dc.us": "American pronunciation", "dc.uk": "British pronunciation", "dc.lvl": "Level", "dc.pos": "Part of speech",
    },
  });

  const PAGE = 60;
  const esc = (s) => PK.esc(s);
  const nrm = (s) => PK.norm(s).replace(/ё/g, "е");

  function injectCss() {
    if (document.getElementById("pk-css-dictionary")) return;
    const st = document.createElement("style");
    st.id = "pk-css-dictionary";
    st.textContent = `
      .dc-filters{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr) minmax(0,1fr);gap:12px}
      @media (max-width:900px){.dc-filters{grid-template-columns:1fr}}
      .dc-card{display:flex;flex-direction:column;gap:8px;cursor:pointer;transition:border-color var(--fast) var(--ease),box-shadow var(--fast) var(--ease)}
      .dc-card:hover{border-color:rgba(190,24,93,.28);box-shadow:var(--shadow-md)}
      .dc-card:focus-visible{outline:2px solid var(--pink-500);outline-offset:2px}
      .dc-card .tr{display:grid;grid-template-columns:auto 1fr;gap:2px 8px;font-size:14px}
      .dc-card .tr span{color:var(--ink-3);font-size:12px;font-weight:600;padding-top:2px}
      .dc-card .ex{border-left:2px solid var(--pink-100);padding-left:10px;font-size:14px}
      .dc-card .acts{display:flex;gap:8px;align-items:center;margin-top:auto;padding-top:4px;flex-wrap:wrap}
    `;
    document.head.appendChild(st);
  }

  function card(w) {
    const key = PK.wordKey(w);
    const exTr = PK.lang === "kk" && w.exKk ? w.exKk : w.exRu || w.exKk || "";
    return `<article class="card dc-card" data-open="${PK.attr(key)}" tabindex="0" role="button" aria-label="${PK.attr(w.en)}">
      <div class="row nowrap" style="align-items:flex-start">
        <div class="grow">
          <div class="word-en">${esc(w.en)}</div>
          <div class="ipa">${esc(w.ipa || "")}${w.pr ? ` · <span class="soft-text" title="${PK.attr(PK.t("dc.pr"))}">${esc(w.pr)}</span>` : ""}</div>
        </div>
        <button class="say" type="button" data-say="${PK.attr(w.en)}" data-lang="en-US" title="${PK.attr(PK.t("dc.us"))}" aria-label="${PK.attr(PK.t("dc.us"))}">${PK.icon("volume-2")}</button>
        <button class="say" type="button" data-say="${PK.attr(w.en)}" data-lang="en-GB" title="${PK.attr(PK.t("dc.uk"))}" aria-label="${PK.attr(PK.t("dc.uk"))}">${PK.icon("audio-lines")}</button>
      </div>
      <div class="row" style="gap:6px">
        ${w.lvl ? `<span class="lvl">${esc(w.lvl)}</span>` : ""}
        ${w.pos ? `<span class="badge">${esc(PK.t("pos." + w.pos))}</span>` : ""}
        ${w.cat ? `<span class="badge pink">${esc(PK.t("cat." + w.cat))}</span>` : ""}
      </div>
      <div class="tr"><span>RU</span><b>${esc(w.ru || "—")}</b><span>KZ</span><b>${esc(w.kk || "—")}</b></div>
      ${w.forms ? `<div class="small"><span class="muted">${esc(PK.t("dc.forms"))}:</span> <b>${esc(w.forms)}</b></div>` : ""}
      ${w.def ? `<div class="small soft-text"><span class="muted">${esc(PK.t("dict.meaning"))}:</span> ${esc(w.def)}</div>` : ""}
      ${w.ex ? `<div class="ex"><div>${esc(w.ex)}</div>${exTr ? `<div class="soft-text small">${esc(exTr)}</div>` : ""}</div>` : ""}
      ${w.syn && w.syn.length ? `<div class="small"><span class="muted">${esc(PK.t("dict.syn"))}:</span> ${esc(w.syn.join(", "))}</div>` : ""}
      ${w.ant && w.ant.length ? `<div class="small"><span class="muted">${esc(PK.t("dict.ant"))}:</span> ${esc(w.ant.join(", "))}</div>` : ""}
      <div class="acts">${PK.savedWordBtn(key)}</div>
    </article>`;
  }

  PK.page("dictionary", {
    render(el, params) {
      injectCss();
      const words = PK.words || [];
      const cats = Array.from(new Set(words.map((w) => w.cat).filter(Boolean))).sort((a, b) => PK.t("cat." + a).localeCompare(PK.t("cat." + b)));
      const poses = Array.from(new Set(words.map((w) => w.pos).filter(Boolean))).sort((a, b) => PK.t("pos." + a).localeCompare(PK.t("pos." + b)));
      const st = { q: "", lvl: "", cat: "", pos: "", shown: PAGE, list: [] };
      const p0 = params && params[0];
      if (p0 && PK.LEVEL_IDS.includes(p0)) st.lvl = p0;
      else if (p0 && cats.includes(p0)) st.cat = p0;

      const savedCount = () => PK.P().myWords.filter((k) => !String(k).startsWith("c_")).length;

      el.innerHTML = `
        <div class="page-head">
          <div><h1>${esc(PK.t("dc.titleA"))} <span class="hl">${esc(PK.t("dc.titleB"))}</span></h1><p>${esc(PK.t("dc.sub"))}</p></div>
          <div class="actions"><a class="btn" href="#/mywords">${PK.icon("bookmark-heart")}<span data-saved-n>${esc(PK.t("dc.savedN", { n: savedCount() }))}</span></a></div>
        </div>
        ${words.length ? `
        <div class="card mb16">
          <div class="dc-filters">
            <label class="search"><span class="sr-only">${esc(PK.t("ui.search"))}</span>${PK.icon("search")}<input class="input" type="search" data-q placeholder="${PK.attr(PK.t("dc.search"))}" autocomplete="off" spellcheck="false"/></label>
            <select class="select" data-cat aria-label="${PK.attr(PK.t("ui.category"))}"><option value="">${esc(PK.t("dc.allCats"))}</option>${cats.map((c) => `<option value="${PK.attr(c)}"${st.cat === c ? " selected" : ""}>${esc(PK.t("cat." + c))}</option>`).join("")}</select>
            <select class="select" data-pos aria-label="${PK.attr(PK.t("dc.pos"))}"><option value="">${esc(PK.t("dc.allPos"))}</option>${poses.map((c) => `<option value="${PK.attr(c)}">${esc(PK.t("pos." + c))}</option>`).join("")}</select>
          </div>
          <div class="chips scroll mt12" data-lvls role="group" aria-label="${PK.attr(PK.t("dc.lvl"))}">
            <button class="chip ${st.lvl ? "" : "on"}" data-lvl="">${esc(PK.t("ui.all"))}</button>
            ${PK.LEVEL_IDS.map((l) => `<button class="chip ${st.lvl === l ? "on" : ""}" data-lvl="${l}">${l}</button>`).join("")}
          </div>
          <div class="row between mt12 small"><span class="soft-text"><b>${esc(PK.t("dc.loaded", { n: PK.fmtNum(words.length) }))}</b> · <span data-found></span></span><button class="btn btn-ghost btn-sm" data-reset>${PK.icon("rotate-ccw")}${esc(PK.t("dc.reset"))}</button></div>
        </div>
        <div class="grid gauto" data-list></div>
        <div class="center mt24" data-more-wrap></div>` : `<div class="card"><div class="empty">${PK.icon("book-a")}<p>${esc(PK.t("dc.empty"))}</p></div></div>`}
      `;
      if (!words.length) return;

      const $ = (s) => el.querySelector(s);
      const listEl = $("[data-list]"), moreWrap = $("[data-more-wrap]"), foundEl = $("[data-found]");

      function filter() {
        const q = nrm(st.q);
        let out = words.filter((w) => (!st.lvl || w.lvl === st.lvl) && (!st.cat || w.cat === st.cat) && (!st.pos || w.pos === st.pos));
        if (q) {
          const scored = [];
          out.forEach((w) => {
            const en = nrm(w.en);
            let s = -1;
            if (en === q) s = 0;
            else if (en.startsWith(q)) s = 1;
            else if (en.includes(q)) s = 3;
            else {
              const ru = nrm(w.ru), kk = nrm(w.kk);
              if (ru.split(" ").includes(q) || kk.split(" ").includes(q)) s = 2;
              else if (ru.includes(q) || kk.includes(q)) s = 4;
              else if (w.forms && nrm(w.forms).includes(q)) s = 5;
            }
            if (s >= 0) scored.push([s, w]);
          });
          scored.sort((a, b) => a[0] - b[0] || a[1].en.length - b[1].en.length);
          out = scored.map((x) => x[1]);
        }
        return out;
      }

      function renderMore() {
        const total = st.list.length;
        const n = Math.min(st.shown, total);
        moreWrap.innerHTML = total > n
          ? `<div class="small muted mb8">${esc(PK.t("dc.shown", { a: n, b: total }))}</div><button class="btn" data-more>${PK.icon("plus")}${esc(PK.t("dc.more"))}</button>`
          : "";
        PK.icons(moreWrap);
      }

      function draw() {
        st.list = filter();
        st.shown = PAGE;
        foundEl.textContent = PK.t("dc.found", { n: PK.fmtNum(st.list.length) });
        listEl.innerHTML = st.list.length ? st.list.slice(0, st.shown).map(card).join("") : `<div class="card" style="grid-column:1/-1"><div class="empty">${PK.icon("search")}<p>${esc(PK.t("dc.none"))}</p></div></div>`;
        PK.icons(listEl);
        renderMore();
      }

      moreWrap.addEventListener("click", (e) => {
        if (!e.target.closest("[data-more]")) return;
        const from = st.shown;
        st.shown += PAGE;
        listEl.insertAdjacentHTML("beforeend", st.list.slice(from, st.shown).map(card).join(""));
        PK.icons(listEl);
        renderMore();
      });

      const qInput = $("[data-q]");
      const onSearch = PK.debounce(() => { st.q = qInput.value; draw(); }, 220);
      qInput.addEventListener("input", onSearch);
      $("[data-cat]").onchange = (e) => { st.cat = e.target.value; draw(); };
      $("[data-pos]").onchange = (e) => { st.pos = e.target.value; draw(); };
      $("[data-lvls]").onclick = (e) => {
        const b = e.target.closest("[data-lvl]"); if (!b) return;
        st.lvl = b.dataset.lvl;
        el.querySelectorAll("[data-lvl]").forEach((x) => x.classList.toggle("on", x === b));
        draw();
      };
      $("[data-reset]").onclick = () => {
        st.q = st.lvl = st.cat = st.pos = "";
        qInput.value = ""; $("[data-cat]").value = ""; $("[data-pos]").value = "";
        el.querySelectorAll("[data-lvl]").forEach((x) => x.classList.toggle("on", x.dataset.lvl === ""));
        draw();
      };

      // open the word modal (ignore clicks on buttons: speak / save are handled globally)
      const refreshSaved = () => { const s = el.querySelector("[data-saved-n]"); if (s) s.textContent = PK.t("dc.savedN", { n: savedCount() }); };
      listEl.addEventListener("click", (e) => {
        if (e.target.closest("[data-save-word]")) { setTimeout(refreshSaved, 0); return; }
        if (e.target.closest("button, a")) return;
        const c = e.target.closest("[data-open]"); if (c) PK.wordModal(c.dataset.open);
      });
      listEl.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        if (e.target.matches && e.target.matches("[data-open]")) { e.preventDefault(); PK.wordModal(e.target.dataset.open); }
      });

      // keep card buttons in sync when a word is saved from the word modal
      const onDocClick = (e) => {
        const b = e.target.closest && e.target.closest("[data-save-word]");
        if (!b || listEl.contains(b)) return;
        const k = b.dataset.saveWord;
        setTimeout(() => {
          listEl.querySelectorAll("[data-save-word]").forEach((x) => { if (x.dataset.saveWord === k) x.outerHTML = PK.savedWordBtn(k); });
          PK.icons(listEl); refreshSaved();
        }, 0);
      };
      document.addEventListener("click", onDocClick);

      draw();
      return () => document.removeEventListener("click", onDocClick);
    },
  });
})();
