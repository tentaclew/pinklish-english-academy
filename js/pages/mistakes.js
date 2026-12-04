/* Pinklish — page "mistakes": mistake review by category, training, manual fix/delete. */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "mk.titleA": "Работа над", "mk.titleB": "ошибками", "mk.sub": "Все неверные ответы собираются здесь. Два правильных ответа подряд — и ошибка исправлена.",
      "mk.train": "Тренировать ошибки", "mk.c.words": "Слова", "mk.c.translation": "Перевод", "mk.c.grammar": "Грамматика", "mk.c.spelling": "Орфография",
      "mk.c.listening": "Аудирование", "mk.c.pronunciation": "Произношение", "mk.yours": "Ваш ответ", "mk.count": "Повторов: {n}", "mk.streak": "Верно подряд: {n} из 2",
      "mk.markFixed": "Исправлено", "mk.fixed": "Исправленные ({n})", "mk.clearFixed": "Очистить исправленные",
      "mk.clearT": "Исправленные ошибки будут удалены без возможности восстановления.", "mk.delQ": "Удалить ошибку?", "mk.delT": "Запись будет удалена из списка без возможности восстановления.",
      "mk.emptyT": "Ошибок нет", "mk.emptyP": "Здесь появятся неверные ответы из уроков, практики и игр.", "mk.noOpen": "В этой категории нет открытых ошибок",
      "mk.back": "К списку ошибок", "mk.trainT": "Тренировка ошибок", "mk.noTrain": "Нет ошибок, которые можно потренировать", "mk.open": "Открытых: {n}",
      "mk.markedToast": "Ошибка отмечена как исправленная", "mk.deleted": "Удалено", "mk.noAnswer": "нет ответа",
    },
    kk: {
      "mk.titleA": "Қатемен", "mk.titleB": "жұмыс", "mk.sub": "Барлық қате жауаптар осында жиналады. Қатарынан екі дұрыс жауап берсеңіз, қате түзетілді деп саналады.",
      "mk.train": "Қателерді жаттықтыру", "mk.c.words": "Сөздер", "mk.c.translation": "Аударма", "mk.c.grammar": "Грамматика", "mk.c.spelling": "Емле",
      "mk.c.listening": "Тыңдалым", "mk.c.pronunciation": "Айтылым", "mk.yours": "Сіздің жауабыңыз", "mk.count": "Қайталанды: {n}", "mk.streak": "Қатарынан дұрыс: {n}/2",
      "mk.markFixed": "Түзетілді", "mk.fixed": "Түзетілгендер ({n})", "mk.clearFixed": "Түзетілгендерді тазалау",
      "mk.clearT": "Түзетілген қателер біржола жойылады.", "mk.delQ": "Қатені жою керек пе?", "mk.delT": "Жазба тізімнен біржола жойылады.",
      "mk.emptyT": "Қате жоқ", "mk.emptyP": "Мұнда сабақтардағы, жаттығулардағы және ойындардағы қате жауаптар пайда болады.", "mk.noOpen": "Бұл санатта ашық қате жоқ",
      "mk.back": "Қателер тізіміне", "mk.trainT": "Қателерді жаттықтыру", "mk.noTrain": "Жаттықтыруға болатын қате жоқ", "mk.open": "Ашық: {n}",
      "mk.markedToast": "Қате түзетілді деп белгіленді", "mk.deleted": "Жойылды", "mk.noAnswer": "жауап жоқ",
    },
    en: {
      "mk.titleA": "Mistake", "mk.titleB": "review", "mk.sub": "Every wrong answer lands here. Two correct answers in a row and the mistake is fixed.",
      "mk.train": "Practise mistakes", "mk.c.words": "Words", "mk.c.translation": "Translation", "mk.c.grammar": "Grammar", "mk.c.spelling": "Spelling",
      "mk.c.listening": "Listening", "mk.c.pronunciation": "Pronunciation", "mk.yours": "Your answer", "mk.count": "Times: {n}", "mk.streak": "Correct in a row: {n} of 2",
      "mk.markFixed": "Fixed", "mk.fixed": "Fixed ({n})", "mk.clearFixed": "Clear fixed",
      "mk.clearT": "Fixed mistakes will be deleted permanently.", "mk.delQ": "Delete this mistake?", "mk.delT": "The entry will be removed permanently.",
      "mk.emptyT": "No mistakes", "mk.emptyP": "Wrong answers from lessons, practice and games will appear here.", "mk.noOpen": "No open mistakes in this category",
      "mk.back": "Back to mistakes", "mk.trainT": "Mistake practice", "mk.noTrain": "Nothing to practise here", "mk.open": "Open: {n}",
      "mk.markedToast": "Marked as fixed", "mk.deleted": "Deleted", "mk.noAnswer": "no answer",
    },
  });

  const esc = (s) => PK.esc(s);
  const strip = (s) => String(s == null ? "" : s).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const CAT_ICON = { words: "book-a", translation: "languages", grammar: "book-open-check", spelling: "spell-check", listening: "headphones", pronunciation: "mic" };
  const SKILL = { words: "vocabulary", translation: "translation", grammar: "grammar", spelling: "vocabulary", listening: "listening", pronunciation: "speaking" };
  /** the exercise engine logs mistakes with q = text of the question; keep it identical so a correct answer "hits" the same record */
  const qHtml = (q) => (/[<>&]/.test(q) ? PK.esc(q) : q);

  function buildItems(list) {
    const all = PK.P().mistakes || [];
    const items = [];
    list.forEach((m) => {
      if (!m || !m.q || m.correct == null || m.correct === "") return;
      const cat = m.cat || "words";
      const base = { cat, skill: SKILL[cat] || "vocabulary", explain: m.explain || "", example: m.example || "", wordKey: m.wordKey || null };
      let qBase = String(m.q), say = null;
      // the engine stores q as "question — spoken text" when the item had audio; rebuild it the same way
      const sep = qBase.lastIndexOf(" — ");
      if (sep > 0 && /^[a-z0-9 ,.'’?!-]+$/i.test(qBase.slice(sep + 3))) { say = qBase.slice(sep + 3); qBase = qBase.slice(0, sep); }
      const w = m.wordKey ? PK.findWord(m.wordKey) : null;
      if (w && w.en && (w.ru || w.kk)) {
        const isEn = PK.norm(qBase) === PK.norm(w.en);
        let kind;
        if (isEn) kind = cat === "translation" ? "write-ru" : "en-ru";
        else if (say) kind = "audio";
        else kind = cat === "spelling" ? "write-en" : "ru-en";
        const ww = w.ru ? w : Object.assign({}, w, { ru: w.kk });
        const it = (PK.wordItems([ww], 1, [kind]) || [])[0];
        if (it && (it.type !== "choice" || (it.options || []).length >= 2)) {
          it.q = qHtml(qBase);
          if (say) it.say = say; else delete it.say;
          it.cat = cat; it.skill = base.skill;
          items.push(it);
          return;
        }
      }
      const correct = String(m.correct);
      const item = Object.assign({}, base, { q: qHtml(qBase) });
      if (say) { item.say = say; item.noSayAfter = true; }
      const given = String(m.given || "");
      const cw = correct.replace(/[.!?]$/, "").split(/\s+/);
      const gw = given.replace(/[.!?]$/, "").split(/\s+/);
      const others = Array.from(new Set(all.filter((x) => x !== m && x.correct && String(x.correct) !== correct && x.cat === cat).map((x) => String(x.correct))));
      if (!say && cw.length >= 3 && gw.length === cw.length && cw.slice().sort().join(" ").toLowerCase() === gw.slice().sort().join(" ").toLowerCase()) {
        items.push(Object.assign(item, { type: "order", answer: correct }));
      } else if (!say && others.length >= 2 && correct.length < 90) {
        items.push(Object.assign(item, { type: "choice", options: PK.shuffle([correct, ...PK.sample(others, 3)]), answer: correct }));
      } else {
        items.push(Object.assign(item, { type: "input", answer: [correct] }));
      }
    });
    return items;
  }

  PK.page("mistakes", {
    render(el, params) {
      let alive = true;
      let tab = params && PK.MISTAKE_CATS.includes(params[0]) ? params[0] : "all";
      const list = () => PK.P().mistakes || [];
      const open = () => list().filter((m) => !m.fixed && (tab === "all" || (m.cat || "words") === tab));
      const fixed = () => list().filter((m) => m.fixed && (tab === "all" || (m.cat || "words") === tab));
      const countOpen = (c) => list().filter((m) => !m.fixed && (c === "all" || (m.cat || "words") === c)).length;

      function row(m, isFixed) {
        const cat = m.cat || "words";
        return `<div class="list-row" style="align-items:flex-start;flex-wrap:wrap">
          <span class="ic-box">${PK.icon(CAT_ICON[cat] || "target")}</span>
          <div class="grow" style="min-width:200px">
            <div style="font-weight:600">${esc(strip(m.q))}</div>
            <div class="small mt8"><span class="muted">${esc(PK.t("mk.yours"))}:</span> <s style="color:var(--bad)">${esc(strip(m.given) || PK.t("mk.noAnswer"))}</s></div>
            ${m.correct != null && m.correct !== "" ? `<div class="small"><span class="muted">${esc(PK.t("ex.rightAnswer"))}:</span> <b style="color:var(--ok)">${esc(strip(m.correct))}</b></div>` : ""}
            ${m.explain ? `<div class="small soft-text mt8">${esc(strip(m.explain))}</div>` : ""}
            ${m.example ? `<div class="small muted">${esc(PK.t("ex.example"))}: ${esc(strip(m.example))}</div>` : ""}
            <div class="row mt8" style="gap:6px"><span class="badge">${esc(PK.t("mk.c." + cat))}</span><span class="badge ${m.count > 2 ? "warn" : ""}">${esc(PK.t("mk.count", { n: m.count || 1 }))}</span>${!isFixed ? `<span class="badge">${esc(PK.t("mk.streak", { n: Math.min(2, m.streak || 0) }))}</span>` : ""}<span class="tiny muted">${esc(PK.fmtDate(m.date))}</span></div>
          </div>
          <div class="row" style="gap:4px">
            ${!isFixed ? `<button class="btn btn-sm btn-soft" data-fix="${PK.attr(m.id)}">${PK.icon("check")}<span>${esc(PK.t("mk.markFixed"))}</span></button>` : ""}
            <button class="btn btn-sm btn-ghost btn-icon btn-danger" data-del="${PK.attr(m.id)}" title="${PK.attr(PK.t("ui.delete"))}" aria-label="${PK.attr(PK.t("ui.delete"))}">${PK.icon("trash-2")}</button>
          </div>
        </div>`;
      }

      function draw() {
        const total = list().length;
        const o = open(), f = fixed();
        el.innerHTML = `
          <div class="page-head"><div><h1>${esc(PK.t("mk.titleA"))} <span class="hl">${esc(PK.t("mk.titleB"))}</span></h1><p>${esc(PK.t("mk.sub"))}</p></div>
            <div class="actions"><button class="btn btn-primary" data-train ${buildItems(o).length ? "" : "disabled"}>${PK.icon("target")}${esc(PK.t("mk.train"))}</button></div></div>
          ${!total ? `<div class="card"><div class="empty">${PK.icon("circle-check")}<h2>${esc(PK.t("mk.emptyT"))}</h2><p class="mt8">${esc(PK.t("mk.emptyP"))}</p><a class="btn btn-soft mt16" href="#/practice">${PK.icon("dumbbell")}${esc(PK.t("nav.practice"))}</a></div></div>` : `
          <div class="card">
            <div class="tabs" role="tablist">
              ${["all", ...PK.MISTAKE_CATS].map((c) => `<button class="tab ${tab === c ? "on" : ""}" data-tab="${c}" role="tab">${esc(c === "all" ? PK.t("ui.all") : PK.t("mk.c." + c))} <span class="badge ${countOpen(c) ? "pink" : ""}" style="margin-left:4px">${countOpen(c)}</span></button>`).join("")}
            </div>
            <div class="small muted mb8">${esc(PK.t("mk.open", { n: o.length }))}</div>
            ${o.length ? `<div class="list">${o.map((m) => row(m, false)).join("")}</div>` : `<div class="empty">${PK.icon("circle-check")}<p>${esc(PK.t("mk.noOpen"))}</p></div>`}
            ${f.length ? `<div class="divider"></div><details><summary class="row between" style="cursor:pointer;list-style:none"><b>${PK.icon("chevron-right")} ${esc(PK.t("mk.fixed", { n: f.length }))}</b></summary>
              <div class="row mt12" style="justify-content:flex-end"><button class="btn btn-sm btn-ghost btn-danger" data-clear>${PK.icon("trash-2")}${esc(PK.t("mk.clearFixed"))}</button></div>
              <div class="list">${f.map((m) => row(m, true)).join("")}</div></details>` : ""}
          </div>`}`;
        PK.icons(el);
        const tb = el.querySelector("[data-train]"); if (tb) tb.onclick = train;
        el.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => { tab = b.dataset.tab; draw(); }));
        const clr = el.querySelector("[data-clear]");
        if (clr) clr.onclick = async () => {
          if (!(await PK.confirm(PK.t("mk.clearFixed"), PK.t("mk.clearT")))) return;
          const p = PK.P(); p.mistakes = p.mistakes.filter((m) => !(m.fixed && (tab === "all" || (m.cat || "words") === tab))); PK.save();
          PK.toast(PK.t("mk.deleted"), "trash-2"); if (alive) draw();
        };
        el.addEventListener("click", onClick);
      }

      async function onClick(e) {
        const fx = e.target.closest("[data-fix]");
        if (fx) {
          const m = list().find((x) => x.id === fx.dataset.fix);
          if (m) { m.fixed = true; m.streak = 2; m.fixedAt = new Date().toISOString(); PK.save(); PK.toast(PK.t("mk.markedToast"), "check"); }
          el.removeEventListener("click", onClick); draw(); return;
        }
        const dl = e.target.closest("[data-del]");
        if (dl) {
          const id = dl.dataset.del;
          el.removeEventListener("click", onClick);
          const ok = await PK.confirm(PK.t("mk.delQ"), PK.t("mk.delT"));
          if (ok) { const p = PK.P(); p.mistakes = p.mistakes.filter((x) => x.id !== id); PK.save(); PK.toast(PK.t("mk.deleted"), "trash-2"); }
          if (alive && !el.querySelector("[data-ex]")) draw();
        }
      }

      function train() {
        const src = open().slice().sort((a, b) => (b.count || 1) - (a.count || 1) || String(b.date).localeCompare(String(a.date))).slice(0, 12);
        const items = PK.shuffle(buildItems(src));
        if (!items.length) { PK.toast(PK.t("mk.noTrain"), "info"); return; }
        el.removeEventListener("click", onClick);
        el.innerHTML = `<div class="page-head"><div><h1>${esc(PK.t("mk.titleA"))} <span class="hl">${esc(PK.t("mk.titleB"))}</span></h1><p>${esc(PK.t("mk.trainT"))}</p></div>
          <div class="actions"><button class="btn" data-back>${PK.icon("arrow-left")}${esc(PK.t("mk.back"))}</button></div></div><div data-ex></div>`;
        PK.icons(el);
        el.querySelector("[data-back]").onclick = draw;
        PK.exercise(el.querySelector("[data-ex]"), items, { skill: "vocabulary", xp: 10, next: draw, nextLabel: PK.t("mk.back") });
      }

      draw();
      return () => { alive = false; el.removeEventListener("click", onClick); };
    },
  });
})();
