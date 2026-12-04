/* Pinklish — grammar library, 12 tenses cheat sheet and grammar topic pages. */
(function () {
  "use strict";

  PK.addStrings({
    ru: {
      "gr.title": "*Грамматика* без зубрёжки", "gr.sub": "Простые объяснения, формулы, типичные ошибки и тесты — от A0 до C2.",
      "gr.search": "Найти тему: Present Perfect, артикли, пассив…", "gr.g.tenses": "Времена", "gr.g.verbs": "Глаголы", "gr.g.nouns": "Существительные и артикли", "gr.g.syntax": "Предложение и синтаксис", "gr.g.other": "Другое",
      "gr.sheet": "Шпаргалка: 12 времён", "gr.sheetSub": "Нажмите на время, чтобы открыть подробное объяснение.", "gr.present": "Present", "gr.past": "Past", "gr.future": "Future",
      "gr.t.present": "Настоящее", "gr.t.past": "Прошедшее", "gr.t.future": "Будущее",
      "gr.empty": "Темы грамматики пока не загружены", "gr.none": "Ничего не найдено", "gr.best": "Тест: {pct}%", "gr.topics": "{n} тем",
      "gr.notFound": "Тема не найдена", "gr.back": "Вся грамматика", "gr.simple": "Если коротко", "gr.formula": "Формула", "gr.rules": "Правила", "gr.examples": "Примеры",
      "gr.exceptions": "Исключения и особенности", "gr.mistakes": "Типичные ошибки", "gr.practice": "Практика", "gr.test": "Итоговый тест", "gr.testSub": "{n} заданий. Лучший результат сохраняется.",
      "gr.testStart": "Начать тест", "gr.bestScore": "Лучший результат: {pct}%", "gr.markers": "Маркеры", "gr.use": "Когда используем", "gr.open": "Открыть тему", "gr.prevT": "Предыдущая тема", "gr.nextT": "Следующая тема",
    },
    kk: {
      "gr.title": "Жаттаусыз *грамматика*", "gr.sub": "Қарапайым түсіндірмелер, формулалар, жиі кездесетін қателер және тесттер — A0-ден C2-ге дейін.",
      "gr.search": "Тақырып табу: Present Perfect, артикльдер, ырықсыз етіс…", "gr.g.tenses": "Шақтар", "gr.g.verbs": "Етістіктер", "gr.g.nouns": "Зат есімдер және артикльдер", "gr.g.syntax": "Сөйлем және синтаксис", "gr.g.other": "Басқа",
      "gr.sheet": "Шпаргалка: 12 шақ", "gr.sheetSub": "Толық түсіндірмені ашу үшін шақты басыңыз.", "gr.present": "Present", "gr.past": "Past", "gr.future": "Future",
      "gr.t.present": "Осы шақ", "gr.t.past": "Өткен шақ", "gr.t.future": "Келер шақ",
      "gr.empty": "Грамматика тақырыптары әлі жүктелмеген", "gr.none": "Ештеңе табылмады", "gr.best": "Тест: {pct}%", "gr.topics": "{n} тақырып",
      "gr.notFound": "Тақырып табылмады", "gr.back": "Барлық грамматика", "gr.simple": "Қысқаша айтқанда", "gr.formula": "Формула", "gr.rules": "Ережелер", "gr.examples": "Мысалдар",
      "gr.exceptions": "Ерекшеліктер мен айрықша жағдайлар", "gr.mistakes": "Жиі кездесетін қателер", "gr.practice": "Жаттығу", "gr.test": "Қорытынды тест", "gr.testSub": "{n} тапсырма. Ең жақсы нәтиже сақталады.",
      "gr.testStart": "Тестті бастау", "gr.bestScore": "Ең жақсы нәтиже: {pct}%", "gr.markers": "Белгілер", "gr.use": "Қашан қолданамыз", "gr.open": "Тақырыпты ашу", "gr.prevT": "Алдыңғы тақырып", "gr.nextT": "Келесі тақырып",
    },
    en: {
      "gr.title": "*Grammar* without cramming", "gr.sub": "Simple explanations, formulas, typical mistakes and tests — from A0 to C2.",
      "gr.search": "Find a topic: Present Perfect, articles, passive…", "gr.g.tenses": "Tenses", "gr.g.verbs": "Verbs", "gr.g.nouns": "Nouns and articles", "gr.g.syntax": "Sentences and syntax", "gr.g.other": "Other",
      "gr.sheet": "Cheat sheet: 12 tenses", "gr.sheetSub": "Tap a tense to open the full explanation.", "gr.present": "Present", "gr.past": "Past", "gr.future": "Future",
      "gr.t.present": "Present", "gr.t.past": "Past", "gr.t.future": "Future",
      "gr.empty": "Grammar topics are not loaded yet", "gr.none": "Nothing found", "gr.best": "Test: {pct}%", "gr.topics": "{n} topics",
      "gr.notFound": "Topic not found", "gr.back": "All grammar", "gr.simple": "In short", "gr.formula": "Formula", "gr.rules": "Rules", "gr.examples": "Examples",
      "gr.exceptions": "Exceptions and notes", "gr.mistakes": "Typical mistakes", "gr.practice": "Practice", "gr.test": "Final test", "gr.testSub": "{n} tasks. Your best result is saved.",
      "gr.testStart": "Start test", "gr.bestScore": "Best result: {pct}%", "gr.markers": "Markers", "gr.use": "When to use", "gr.open": "Open topic", "gr.prevT": "Previous topic", "gr.nextT": "Next topic",
    },
  });

  const hl = (s) => PK.esc(s).replace(/\*(.+?)\*/, '<span class="hl">$1</span>');
  const GROUPS = ["tenses", "verbs", "nouns", "syntax"];
  const ASPECTS = [["simple", "Simple"], ["continuous", "Continuous"], ["perfect", "Perfect"], ["perfectContinuous", "Perfect Continuous"]];
  const TIMES = ["present", "past", "future"];
  const arr = (o) => { const v = PK.T(o); return Array.isArray(v) ? v : v ? [v] : []; };
  const sorted = () => (PK.grammar || []).slice().sort((a, b) => PK.levelIdx(a.level) - PK.levelIdx(b.level));

  function injectCss() {
    if (document.getElementById("pk-grammar-css")) return;
    const st = document.createElement("style"); st.id = "pk-grammar-css";
    st.textContent = `
      .pk-tg{display:grid;grid-template-columns:110px repeat(4,minmax(0,1fr));gap:8px}
      .pk-tg .h{font-weight:600;font-size:13px;color:var(--ink-2);padding:8px 4px;align-self:end}
      .pk-tg .rh{font-family:var(--font-display);font-weight:600;font-size:15px;color:var(--ink);align-self:center;padding:8px 4px}
      .pk-tg .rh small{display:block;font-family:var(--font-ui);font-weight:500;font-size:12px;color:var(--ink-3)}
      .pk-tg button.tense-cell{text-align:left;cursor:pointer;font:inherit;color:inherit;transition:border-color var(--fast) var(--ease),box-shadow var(--fast) var(--ease),transform var(--fast) var(--ease)}
      .pk-tg button.tense-cell:hover{border-color:rgba(190,24,93,.35);box-shadow:var(--shadow-md);transform:translateY(-1px)}
      .pk-tg .f{font-family:ui-monospace,"SF Mono",Menlo,monospace;font-size:12px;background:var(--pink-50);color:var(--pink-800);border-radius:6px;padding:3px 6px;display:inline-block;margin:2px 0 6px}
      .pk-tg .ex{color:var(--ink-2);font-size:12.5px}
      .pk-tg .mk{color:var(--ink-3);font-size:12px;margin-top:4px}
      .pk-formula{display:inline-flex;align-items:center;font-family:ui-monospace,"SF Mono",Menlo,monospace;font-size:14px;font-weight:600;padding:8px 12px;border-radius:10px;background:var(--pink-50);color:var(--pink-800);border:1px solid rgba(190,24,93,.15);white-space:normal}
      @media (max-width:900px){.pk-tg{grid-template-columns:1fr !important}.pk-tg .h{display:none}.pk-tg .rh{padding-top:16px}}`;
    document.head.appendChild(st);
  }

  function tenseSheet() {
    const T = PK.tenses || [];
    if (!T.length) return "";
    const head = `<div class="h corner"></div>` + ASPECTS.map((a) => `<div class="h">${a[1]}</div>`).join("");
    const rows = TIMES.map((tm) => `<div class="rh">${PK.esc(PK.t("gr." + tm))}<small>${PK.esc(PK.t("gr.t." + tm))}</small></div>` + ASPECTS.map((a) => {
      const x = T.find((t) => t.time === tm && t.aspect === a[0]);
      if (!x) return `<div></div>`;
      return `<button class="tense-cell" data-tense="${PK.attr(x.id)}"><b>${PK.esc(x.name)}</b><span class="f">${PK.esc(x.formula || "")}</span>${x.ex ? `<div class="ex">${PK.esc(x.ex.en || "")}</div>` : ""}${x.markers ? `<div class="mk">${PK.esc(x.markers)}</div>` : ""}</button>`;
    }).join("")).join("");
    return `<div class="card pad-lg"><div class="card-head"><div><h2>${PK.icon("table")}${PK.esc(PK.t("gr.sheet"))}</h2><p class="small muted" style="margin:4px 0 0">${PK.esc(PK.t("gr.sheetSub"))}</p></div></div><div class="pk-tg">${head}${rows}</div></div>`;
  }
  function tenseModal(x) {
    const g = x.grammar && (PK.grammar || []).find((y) => y.id === x.grammar);
    PK.modal({
      title: x.name,
      body: `<span class="pk-formula">${PK.esc(x.formula || "")}</span>
        ${x.use ? `<p class="mt16"><span class="muted small">${PK.esc(PK.t("gr.use"))}:</span> ${PK.esc(PK.T(x.use))}</p>` : ""}
        ${x.markers ? `<p><span class="muted small">${PK.esc(PK.t("gr.markers"))}:</span> ${PK.esc(x.markers)}</p>` : ""}
        ${x.ex ? `<div class="card flat row nowrap">${PK.sayBtn(x.ex.en)}<div class="grow"><b>${PK.esc(x.ex.en)}</b><div class="small soft-text">${PK.esc(PK.T(x.ex))}</div></div></div>` : ""}`,
      actions: g ? [{ label: PK.t("gr.open"), primary: true, icon: "arrow-right", onClick: () => PK.go("grammar/" + g.id) }] : [{ label: PK.t("ui.close") }],
    });
  }

  function library(el) {
    injectCss();
    const list = sorted(); const p = PK.P();
    el.innerHTML = `
      <div class="page-head"><div><h1>${hl(PK.t("gr.title"))}</h1><p>${PK.esc(PK.t("gr.sub"))}</p></div></div>
      ${list.length ? `<label class="search mb24" style="display:block;max-width:560px">${PK.icon("search")}<input class="input" type="search" data-q placeholder="${PK.attr(PK.t("gr.search"))}" aria-label="${PK.attr(PK.t("ui.search"))}"/></label>` : ""}
      <div class="stack-lg" data-wrap><div data-groups class="stack-lg"></div>${tenseSheet()}</div>`;
    const box = el.querySelector("[data-groups]");
    const draw = (q) => {
      if (!list.length) { box.innerHTML = `<div class="card"><div class="empty">${PK.icon("book-open-check")}<p>${PK.esc(PK.t("gr.empty"))}</p></div></div>`; PK.icons(box); return; }
      const nq = PK.norm(q);
      const match = (g) => !nq || [g.id.replace(/-/g, " "), g.title && g.title.en, g.title && g.title.ru, g.title && g.title.kk, g.level].some((s) => PK.norm(s).includes(nq));
      const groups = GROUPS.concat(list.some((g) => !GROUPS.includes(g.group)) ? ["other"] : []);
      const html = groups.map((gr) => {
        const items = list.filter((g) => (gr === "other" ? !GROUPS.includes(g.group) : g.group === gr) && match(g));
        if (!items.length) return "";
        return `<section><div class="row mb16"><h2>${PK.esc(PK.t("gr.g." + gr))}</h2><span class="small muted">${PK.esc(PK.t("gr.topics", { n: items.length }))}</span></div><div class="grid gauto">${items.map((g) => {
          const best = p.notes["g_" + g.id];
          return `<a class="card link stack" href="#/grammar/${PK.attr(g.id)}" style="display:flex;flex-direction:column;gap:8px"><div class="row between nowrap"><span class="lvl">${PK.esc(g.level)}</span>${best != null ? `<span class="badge ${best >= 80 ? "ok" : "warn"} num">${PK.esc(PK.t("gr.best", { pct: best }))}</span>` : ""}</div><h3>${PK.esc(PK.L(g.title))}</h3>${PK.lang !== "en" && g.title && g.title.en ? `<div class="tiny muted">${PK.esc(g.title.en)}</div>` : ""}<p class="small soft-text" style="margin:0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${PK.esc(PK.T(g.simple))}</p></a>`;
        }).join("")}</div></section>`;
      }).join("");
      box.innerHTML = html || `<div class="card"><div class="empty">${PK.icon("search")}<p>${PK.esc(PK.t("gr.none"))}</p></div></div>`;
      PK.icons(box);
    };
    draw("");
    const qi = el.querySelector("[data-q]"); if (qi) qi.addEventListener("input", PK.debounce(() => draw(qi.value), 150));
    el.querySelector("[data-wrap]").addEventListener("click", (e) => {
      const c = e.target.closest("[data-tense]"); if (!c) return;
      const x = (PK.tenses || []).find((t) => t.id === c.dataset.tense); if (!x) return;
      const g = x.grammar && (PK.grammar || []).find((y) => y.id === x.grammar);
      if (g) PK.go("grammar/" + g.id); else tenseModal(x);
    });
  }

  function topicPage(el, id) {
    injectCss();
    const list = sorted(); const i = list.findIndex((g) => g.id === id); const g = list[i];
    if (!g) { el.innerHTML = `<div class="empty">${PK.icon("book-open-check")}<h2>${PK.esc(PK.t("gr.notFound"))}</h2><a class="btn mt16" href="#/grammar">${PK.icon("arrow-left")}${PK.esc(PK.t("gr.back"))}</a></div>`; return; }
    const prev = list[i - 1], next = list[i + 1];
    const title = PK.L(g.title); const sp = title.indexOf(" ");
    const titleHtml = sp > 0 ? `<span class="hl">${PK.esc(title.slice(0, sp))}</span>${PK.esc(title.slice(sp))}` : `<span class="hl">${PK.esc(title)}</span>`;
    const best = () => PK.P().notes["g_" + id];
    const rules = arr(g.rules), exc = arr(g.exceptions);
    el.innerHTML = `
      <div class="page-head"><div><div class="row small muted mb8"><span class="lvl">${PK.esc(g.level)}</span><span>${PK.esc(PK.t("gr.g." + (GROUPS.includes(g.group) ? g.group : "other")))}</span>${PK.lang !== "en" && g.title && g.title.en ? `<span>· ${PK.esc(g.title.en)}</span>` : ""}</div><h1>${titleHtml}</h1></div><div class="actions"><a class="btn" href="#/grammar">${PK.icon("arrow-left")}${PK.esc(PK.t("gr.back"))}</a></div></div>
      <div class="stack-lg">
        ${g.simple ? `<div class="callout" style="font-size:15px">${PK.icon("lightbulb")}<div><b>${PK.esc(PK.t("gr.simple"))}.</b> ${PK.esc(PK.T(g.simple))}</div></div>` : ""}
        ${(g.formula || []).length ? `<div class="card"><div class="card-head"><h3>${PK.icon("zap")}${PK.esc(PK.t("gr.formula"))}</h3></div><div class="row">${g.formula.map((f) => `<span class="pk-formula">${PK.esc(f)}</span>`).join("")}</div></div>` : ""}
        <div class="grid g2">
          ${rules.length ? `<div class="card"><div class="card-head"><h3>${PK.icon("list-checks")}${PK.esc(PK.t("gr.rules"))}</h3></div><ul style="margin:0;padding-left:20px;display:grid;gap:8px">${rules.map((r) => `<li>${PK.esc(r)}</li>`).join("")}</ul></div>` : ""}
          ${exc.length ? `<div class="card"><div class="card-head"><h3>${PK.icon("triangle-alert")}${PK.esc(PK.t("gr.exceptions"))}</h3></div><ul style="margin:0;padding-left:20px;display:grid;gap:8px">${exc.map((r) => `<li>${PK.esc(r)}</li>`).join("")}</ul></div>` : ""}
        </div>
        ${(g.examples || []).length ? `<div class="card"><div class="card-head"><h3>${PK.icon("list")}${PK.esc(PK.t("gr.examples"))}</h3></div><div class="list">${g.examples.map((x) => `<div class="list-row">${PK.sayBtn(x.en)}<div class="grow"><b>${PK.esc(x.en)}</b><div class="small soft-text">${PK.esc(PK.T(x))}</div></div></div>`).join("")}</div></div>` : ""}
        ${(g.mistakes || []).length ? `<div class="card"><div class="card-head"><h3>${PK.icon("circle-x")}${PK.esc(PK.t("gr.mistakes"))}</h3></div><div class="list">${g.mistakes.map((m) => `<div class="list-row" style="align-items:flex-start"><div class="grow"><div><s style="color:var(--bad)">${PK.esc(m.wrong)}</s> <span class="muted">→</span> <b style="color:var(--ok)">${PK.esc(m.right)}</b></div><div class="small soft-text">${PK.esc(PK.T(m))}</div></div>${PK.sayBtn(m.right)}</div>`).join("")}</div></div>` : ""}
        ${(g.tasks || []).length ? `<div class="card pad-lg"><div class="card-head"><h3>${PK.icon("dumbbell")}${PK.esc(PK.t("gr.practice"))}</h3></div><div data-practice></div></div>` : ""}
        ${(g.test || []).length ? `<div class="card pad-lg"><div class="card-head"><h3>${PK.icon("file-check")}${PK.esc(PK.t("gr.test"))}</h3><span class="badge ok num" data-best ${best() == null ? 'style="display:none"' : ""}>${PK.esc(PK.t("gr.bestScore", { pct: best() || 0 }))}</span></div><div data-test><p class="soft-text">${PK.esc(PK.t("gr.testSub", { n: g.test.length }))}</p><button class="btn btn-primary" data-test-start>${PK.icon("play")}${PK.esc(PK.t("gr.testStart"))}</button></div></div>` : ""}
        <div class="row between">${prev ? `<a class="btn" href="#/grammar/${PK.attr(prev.id)}">${PK.icon("arrow-left")}${PK.esc(PK.t("gr.prevT"))}</a>` : "<span></span>"}${next ? `<a class="btn btn-soft" href="#/grammar/${PK.attr(next.id)}">${PK.esc(PK.t("gr.nextT"))}${PK.icon("arrow-right")}</a>` : ""}</div>
      </div>`;
    const pr = el.querySelector("[data-practice]"); if (pr) PK.exercise(pr, g.tasks, { skill: "grammar" });
    const ts = el.querySelector("[data-test-start]");
    if (ts) ts.onclick = () => {
      PK.exercise(el.querySelector("[data-test]"), g.test, { skill: "grammar", xp: 12, onFinish(score, total) {
        const pct = Math.round((score / total) * 100); const P = PK.P();
        P.notes["g_" + id] = Math.max(P.notes["g_" + id] || 0, pct); PK.save();
        const b = el.querySelector("[data-best]"); if (b) { b.style.display = ""; b.textContent = PK.t("gr.bestScore", { pct: P.notes["g_" + id] }); }
      } });
    };
  }

  PK.page("grammar", {
    render(el, params) {
      if (params[0]) topicPage(el, params[0]); else library(el);
      return () => PK.stopSpeak();
    },
  });
})();
