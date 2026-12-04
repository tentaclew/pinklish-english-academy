/* Pinklish — page "mywords": personal dictionary (saved + custom words, SRS status, training). */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "mw.titleA": "Мой", "mw.titleB": "словарь", "mw.sub": "Сохранённые и свои слова с интервальным повторением.",
      "mw.flash": "Повторить карточками", "mw.train": "Тренировать", "mw.tabSaved": "Из словаря ({n})", "mw.tabCustom": "Мои слова ({n})",
      "mw.add": "Добавить своё слово", "mw.en": "Английское слово", "mw.ru": "Перевод на русский", "mw.kk": "Перевод на казахский",
      "mw.added": "Слово добавлено", "mw.need": "Заполните английское слово и хотя бы один перевод", "mw.exists": "Это слово уже есть в вашем словаре",
      "mw.emptyT": "Словарь пока пуст", "mw.emptyP": "Сохраняйте слова из Большого словаря кнопкой «В мой словарь» или добавьте своё слово.",
      "mw.toDict": "Открыть Большой словарь", "mw.box": "Этап {b} из 5", "mw.new": "Новое", "mw.dueNow": "Повторить сейчас", "mw.dueOn": "Повтор: {d}",
      "mw.remove": "Убрать", "mw.delQ": "Удалить слово «{w}»?", "mw.delT": "Слово и его история повторений будут удалены.",
      "mw.filter": "Поиск в моём словаре", "mw.stats": "Всего: {n} · к повторению сейчас: {d}", "mw.noCustom": "Своих слов пока нет. Добавьте первое через форму.",
      "mw.noSaved": "Сохранённых слов пока нет.", "mw.missing": "Слово пока не найдено в словаре", "mw.back": "К моему словарю", "mw.trainTitle": "Тренировка моих слов",
      "mw.noMatch": "Ничего не найдено", "mw.removed": "Слово удалено",
    },
    kk: {
      "mw.titleA": "Менің", "mw.titleB": "сөздігім", "mw.sub": "Сақталған және өз сөздеріңіз — аралық қайталау әдісімен.",
      "mw.flash": "Карточкалармен қайталау", "mw.train": "Жаттықтыру", "mw.tabSaved": "Сөздіктен ({n})", "mw.tabCustom": "Өз сөздерім ({n})",
      "mw.add": "Өз сөзіңізді қосу", "mw.en": "Ағылшын сөзі", "mw.ru": "Орысша аудармасы", "mw.kk": "Қазақша аудармасы",
      "mw.added": "Сөз қосылды", "mw.need": "Ағылшын сөзін және кемінде бір аударманы толтырыңыз", "mw.exists": "Бұл сөз сөздігіңізде бар",
      "mw.emptyT": "Сөздік әзірге бос", "mw.emptyP": "Үлкен сөздіктен «Сөздігіме» батырмасымен сөз сақтаңыз немесе өз сөзіңізді қосыңыз.",
      "mw.toDict": "Үлкен сөздікті ашу", "mw.box": "{b}/5 кезең", "mw.new": "Жаңа", "mw.dueNow": "Қазір қайталау", "mw.dueOn": "Қайталау: {d}",
      "mw.remove": "Алып тастау", "mw.delQ": "«{w}» сөзін жою керек пе?", "mw.delT": "Сөз және оның қайталау тарихы жойылады.",
      "mw.filter": "Менің сөздігімнен іздеу", "mw.stats": "Барлығы: {n} · қазір қайталау керек: {d}", "mw.noCustom": "Өз сөздеріңіз әзірге жоқ. Біріншісін форма арқылы қосыңыз.",
      "mw.noSaved": "Сақталған сөздер әзірге жоқ.", "mw.missing": "Сөз сөздіктен әлі табылмады", "mw.back": "Менің сөздігіме", "mw.trainTitle": "Менің сөздерімді жаттықтыру",
      "mw.noMatch": "Ештеңе табылмады", "mw.removed": "Сөз жойылды",
    },
    en: {
      "mw.titleA": "My", "mw.titleB": "dictionary", "mw.sub": "Saved and custom words with spaced repetition.",
      "mw.flash": "Review with flashcards", "mw.train": "Practise", "mw.tabSaved": "From the dictionary ({n})", "mw.tabCustom": "My own words ({n})",
      "mw.add": "Add your own word", "mw.en": "English word", "mw.ru": "Russian translation", "mw.kk": "Kazakh translation",
      "mw.added": "Word added", "mw.need": "Fill in the English word and at least one translation", "mw.exists": "This word is already in your dictionary",
      "mw.emptyT": "Your dictionary is empty", "mw.emptyP": "Save words from the Big dictionary with “Save word” or add your own.",
      "mw.toDict": "Open the Big dictionary", "mw.box": "Stage {b} of 5", "mw.new": "New", "mw.dueNow": "Review now", "mw.dueOn": "Next review: {d}",
      "mw.remove": "Remove", "mw.delQ": "Delete “{w}”?", "mw.delT": "The word and its review history will be deleted.",
      "mw.filter": "Search my dictionary", "mw.stats": "Total: {n} · due now: {d}", "mw.noCustom": "No custom words yet. Add the first one with the form.",
      "mw.noSaved": "No saved words yet.", "mw.missing": "Word not found in the dictionary yet", "mw.back": "Back to my dictionary", "mw.trainTitle": "Practise my words",
      "mw.noMatch": "Nothing found", "mw.removed": "Word removed",
    },
  });

  const esc = (s) => PK.esc(s);
  const nrm = (s) => PK.norm(s).replace(/ё/g, "е");

  function srsBadge(key) {
    const s = PK.srs.info(key);
    if (!s || (!s.ok && !s.bad)) return `<span class="badge lav">${esc(PK.t("mw.new"))}</span>`;
    const box = Math.min(5, s.box || 0);
    const due = s.due || 0;
    const when = due <= Date.now() ? `<span class="badge warn">${esc(PK.t("mw.dueNow"))}</span>` : `<span class="badge">${esc(PK.t("mw.dueOn", { d: PK.fmtDate(new Date(due).toISOString()) }))}</span>`;
    return `<span class="badge pink">${esc(PK.t("mw.box", { b: box }))}</span>${when}`;
  }

  PK.page("mywords", {
    render(el) {
      let tab = "saved", query = "", alive = true;

      const savedKeys = () => PK.P().myWords.filter((k) => !String(k).startsWith("c_"));
      const custom = () => PK.P().custom || [];
      const trainWords = () => {
        const list = savedKeys().map((k) => PK.findWord(k)).filter(Boolean);
        custom().forEach((c) => { if (c.en && (c.ru || c.kk)) list.push(Object.assign({}, c, { ru: c.ru || c.kk })); });
        return list;
      };
      const dueCount = () => { const now = Date.now(); const p = PK.P(); return p.myWords.filter((k) => { const s = p.words[k]; return s && (s.due || 0) <= now; }).length; };

      function head() {
        const n = PK.P().myWords.length;
        return `<div class="page-head">
          <div><h1>${esc(PK.t("mw.titleA"))} <span class="hl">${esc(PK.t("mw.titleB"))}</span></h1><p>${esc(PK.t("mw.sub"))}</p></div>
          <div class="actions">
            <button class="btn" data-flash ${n ? "" : "disabled"}>${PK.icon("gallery-vertical-end")}${esc(PK.t("mw.flash"))}</button>
            <button class="btn btn-primary" data-train ${trainWords().length ? "" : "disabled"}>${PK.icon("dumbbell")}${esc(PK.t("mw.train"))}</button>
          </div></div>`;
      }

      function rowSaved(k) {
        const w = PK.findWord(k);
        if (!w) {
          return `<div class="list-row"><div class="grow"><div class="word-en">${esc(k)}</div><div class="small muted">${esc(PK.t("mw.missing"))}</div></div><button class="btn btn-ghost btn-sm btn-danger" data-unsave="${PK.attr(k)}">${PK.icon("trash-2")}<span>${esc(PK.t("mw.remove"))}</span></button></div>`;
        }
        return `<div class="list-row" style="flex-wrap:wrap">
          <div class="grow" style="min-width:180px">
            <div class="row" style="gap:8px"><button class="word-en" data-open="${PK.attr(k)}" style="border:0;background:none;padding:0;cursor:pointer;color:inherit">${esc(w.en)}</button>${w.lvl ? `<span class="lvl">${esc(w.lvl)}</span>` : ""}<span class="ipa">${esc(w.ipa || "")}</span></div>
            <div class="small soft-text">${esc(w.ru || "")}${w.kk ? " · " + esc(w.kk) : ""}</div>
            <div class="row mt8" style="gap:6px">${srsBadge(k)}</div>
          </div>
          ${PK.sayBtn(w.en, "en-US")}
          <button class="btn btn-ghost btn-sm btn-danger" data-unsave="${PK.attr(k)}">${PK.icon("trash-2")}<span>${esc(PK.t("mw.remove"))}</span></button>
        </div>`;
      }

      function rowCustom(c) {
        return `<div class="list-row" style="flex-wrap:wrap">
          <div class="grow" style="min-width:180px">
            <div class="word-en">${esc(c.en)}</div>
            <div class="small soft-text">${esc(c.ru || "—")} · ${esc(c.kk || "—")}</div>
            <div class="row mt8" style="gap:6px">${srsBadge(c.id)}</div>
          </div>
          ${c.en ? PK.sayBtn(c.en, "en-US") : ""}
          <button class="btn btn-ghost btn-sm btn-danger" data-del-custom="${PK.attr(c.id)}">${PK.icon("trash-2")}<span>${esc(PK.t("ui.delete"))}</span></button>
        </div>`;
      }

      function listHtml() {
        const q = nrm(query);
        if (tab === "saved") {
          let keys = savedKeys();
          if (!keys.length) return `<div class="empty">${PK.icon("bookmark-plus")}<p>${esc(PK.t("mw.noSaved"))}</p><a class="btn btn-soft mt12" href="#/dictionary">${PK.icon("book-a")}${esc(PK.t("mw.toDict"))}</a></div>`;
          if (q) keys = keys.filter((k) => { const w = PK.findWord(k); return nrm(k).includes(q) || (w && (nrm(w.ru).includes(q) || nrm(w.kk).includes(q))); });
          return keys.length ? `<div class="list">${keys.map(rowSaved).join("")}</div>` : `<div class="empty"><p>${esc(PK.t("mw.noMatch"))}</p></div>`;
        }
        let list = custom();
        if (!list.length) return `<div class="empty">${PK.icon("square-pen")}<p>${esc(PK.t("mw.noCustom"))}</p></div>`;
        if (q) list = list.filter((c) => nrm(c.en).includes(q) || nrm(c.ru).includes(q) || nrm(c.kk).includes(q));
        return list.length ? `<div class="list">${list.map(rowCustom).join("")}</div>` : `<div class="empty"><p>${esc(PK.t("mw.noMatch"))}</p></div>`;
      }

      function drawList() {
        const box = el.querySelector("[data-list]"); if (!box) return;
        box.innerHTML = listHtml(); PK.icons(box);
        el.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
        const ts = el.querySelector('[data-tab="saved"]'), tc = el.querySelector('[data-tab="custom"]');
        if (ts) ts.textContent = PK.t("mw.tabSaved", { n: savedKeys().length });
        if (tc) tc.textContent = PK.t("mw.tabCustom", { n: custom().length });
        const stt = el.querySelector("[data-stats]"); if (stt) stt.textContent = PK.t("mw.stats", { n: PK.P().myWords.length, d: dueCount() });
        const fb = el.querySelector("[data-flash]"); if (fb) fb.disabled = !PK.P().myWords.length;
        const tb = el.querySelector("[data-train]"); if (tb) tb.disabled = !trainWords().length;
      }

      function drawMain() {
        const total = PK.P().myWords.length + custom().filter((c) => !PK.P().myWords.includes(c.id)).length;
        el.innerHTML = `${head()}
          ${!total ? `<div class="card mb16"><div class="empty">${PK.icon("bookmark-heart")}<h2>${esc(PK.t("mw.emptyT"))}</h2><p class="mt8">${esc(PK.t("mw.emptyP"))}</p><a class="btn btn-primary mt16" href="#/dictionary">${PK.icon("book-a")}${esc(PK.t("mw.toDict"))}</a></div></div>` : ""}
          <div class="grid" style="grid-template-columns:minmax(0,2fr) minmax(0,1fr);align-items:start" data-cols>
            <div class="card">
              <div class="tabs" role="tablist">
                <button class="tab" data-tab="saved" role="tab"></button>
                <button class="tab" data-tab="custom" role="tab"></button>
              </div>
              <div class="row between mb8">
                <label class="search grow" style="max-width:360px"><span class="sr-only">${esc(PK.t("mw.filter"))}</span>${PK.icon("search")}<input class="input" type="search" data-filter placeholder="${PK.attr(PK.t("mw.filter"))}" autocomplete="off"/></label>
                <span class="small muted" data-stats></span>
              </div>
              <div data-list></div>
            </div>
            <form class="card stack" data-add>
              <h3>${PK.icon("plus")} ${esc(PK.t("mw.add"))}</h3>
              <div class="field"><label for="mw-en">${esc(PK.t("mw.en"))}</label><input class="input" id="mw-en" name="en" autocomplete="off" spellcheck="false" maxlength="80"/></div>
              <div class="field"><label for="mw-ru">${esc(PK.t("mw.ru"))}</label><input class="input" id="mw-ru" name="ru" autocomplete="off" maxlength="120"/></div>
              <div class="field"><label for="mw-kk">${esc(PK.t("mw.kk"))}</label><input class="input" id="mw-kk" name="kk" autocomplete="off" maxlength="120"/></div>
              <button class="btn btn-primary" type="submit">${PK.icon("plus")}${esc(PK.t("ui.add"))}</button>
            </form>
          </div>`;
        // single column on small screens
        const cols = el.querySelector("[data-cols]");
        const mq = window.matchMedia ? window.matchMedia("(max-width: 900px)") : null;
        if (mq && mq.matches) cols.style.gridTemplateColumns = "1fr";
        PK.icons(el);
        wire();
        drawList();
      }

      function wire() {
        el.querySelector("[data-flash]").onclick = () => PK.go("flashcards/my");
        el.querySelector("[data-train]").onclick = drawTrain;
        el.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => { tab = b.dataset.tab; drawList(); }));
        el.querySelector("[data-filter]").addEventListener("input", PK.debounce((e) => { query = e.target.value; drawList(); }, 180));
        el.querySelector("[data-list]").addEventListener("click", async (e) => {
          const op = e.target.closest("[data-open]");
          if (op) { PK.wordModal(op.dataset.open); return; }
          const un = e.target.closest("[data-unsave]");
          if (un) { const k = un.dataset.unsave; if (PK.isSaved(k)) PK.toggleSave(k); PK.toast(PK.t("dict.removedToast"), "bookmark-minus"); drawList(); return; }
          const dc = e.target.closest("[data-del-custom]");
          if (dc) {
            const id = dc.dataset.delCustom; const c = custom().find((x) => x.id === id); if (!c) return;
            const ok = await PK.confirm(PK.t("mw.delQ", { w: c.en }), PK.t("mw.delT"));
            if (!ok) return;
            const p = PK.P();
            p.custom = p.custom.filter((x) => x.id !== id);
            p.myWords = p.myWords.filter((k) => k !== id);
            delete p.words[id];
            PK.save(); PK.toast(PK.t("mw.removed"), "trash-2");
            if (alive && el.querySelector("[data-list]")) drawList();
          }
        });
        el.querySelector("[data-add]").onsubmit = (e) => {
          e.preventDefault();
          const f = e.target;
          const en = f.en.value.trim(), ru = f.ru.value.trim(), kk = f.kk.value.trim();
          if (!en || (!ru && !kk)) { PK.toast(PK.t("mw.need"), "info"); return; }
          const dup = custom().some((c) => PK.norm(c.en) === PK.norm(en)) || savedKeys().some((k) => PK.norm(k) === PK.norm(en));
          if (dup) { PK.toast(PK.t("mw.exists"), "info"); return; }
          PK.addCustomWord({ en, ru, kk });
          PK.checkAchievements && PK.checkAchievements();
          f.reset(); f.en.focus();
          PK.toast(PK.t("mw.added"), "check");
          tab = "custom";
          drawList();
        };
        // the global save handler may change saved state from the word modal
      }

      function drawTrain() {
        const words = trainWords();
        if (!words.length) return;
        el.innerHTML = `<div class="page-head"><div><h1>${esc(PK.t("mw.titleA"))} <span class="hl">${esc(PK.t("mw.titleB"))}</span></h1><p>${esc(PK.t("mw.trainTitle"))}</p></div>
          <div class="actions"><button class="btn" data-back>${PK.icon("arrow-left")}${esc(PK.t("mw.back"))}</button></div></div><div data-ex></div>`;
        PK.icons(el);
        el.querySelector("[data-back]").onclick = drawMain;
        const items = PK.wordItems(words, Math.min(10, Math.max(words.length, 4)), ["en-ru", "ru-en", "write-en", "audio", "en-kk", "write-ru"]);
        PK.exercise(el.querySelector("[data-ex]"), items, { skill: "vocabulary", xp: 10, title: PK.t("mw.trainTitle"), next: drawMain, nextLabel: PK.t("mw.back") });
      }

      drawMain();
      return () => { alive = false; };
    },
  });
})();
