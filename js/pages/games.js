/* Pinklish — page "games": 10 learning games with difficulty, timer, score and personal records. */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "g.titleA": "Образовательные", "g.titleB": "игры", "g.sub": "Учите слова и грамматику в игре. Рекорды сохраняются в вашем профиле.",
      "g.d.match": "Соединяйте слова и переводы на время", "g.d.memory": "Найдите пары: слово и перевод", "g.d.speed": "Слово мелькает — выберите перевод, темп растёт",
      "g.d.puzzle": "Соберите слово из перемешанных букв", "g.d.builder": "Расставьте слова в предложении по порядку", "g.d.listen": "Прослушайте слово и выберите его",
      "g.d.battle": "60 секунд быстрых вопросов по грамматике", "g.d.translate": "Переведите как можно больше слов за 60 секунд", "g.d.spelling": "Прослушайте и напишите слово без ошибок",
      "g.d.daily": "10 вопросов дня, бонус XP один раз в день",
      "g.record": "Рекорд: {n}", "g.noRecord": "Рекорда пока нет", "g.diff": "Сложность", "g.easy": "Лёгкая (A0–A1)", "g.medium": "Средняя (A2–B1)", "g.hard": "Сложная (B2–C2)",
      "g.play": "Играть", "g.again": "Сыграть ещё", "g.back": "Все игры", "g.stop": "Закончить", "g.score": "Очки", "g.lives": "Жизни: {n}", "g.round": "Раунд {a} из {b}",
      "g.over": "Игра окончена", "g.newRecord": "Новый рекорд", "g.yourScore": "Ваш результат: {n}", "g.noWords": "Для этой игры пока не хватает слов",
      "g.noGrammar": "Грамматические задания ещё не загружены", "g.noSent": "Для этой игры пока нет предложений", "g.skip": "Пропустить", "g.listenAgain": "Прослушать ещё раз",
      "g.spellPh": "Напишите слово", "g.trPh": "Перевод на русский или казахский", "g.moves": "Ходы: {n}", "g.answerWas": "Правильно: {w}",
      "g.dailyDone": "Сегодняшний вызов пройден: {n} из 10. Новый — завтра.", "g.dailyBonus": "Бонус дня: +{n} XP", "g.dailyInfo": "Вопросы одинаковые весь день. Бонус начисляется за первую попытку.",
      "g.hint": "Подсказка", "g.letters": "Букв: {n}", "g.pairs": "Пары: {a} из {b}", "g.xp": "Получено XP: {n}",
    },
    kk: {
      "g.titleA": "Білім", "g.titleB": "ойындары", "g.sub": "Сөздер мен грамматиканы ойын арқылы үйреніңіз. Рекордтар профиліңізде сақталады.",
      "g.d.match": "Сөздер мен аудармаларды уақытқа сәйкестендіріңіз", "g.d.memory": "Жұптарды табыңыз: сөз және аударма", "g.d.speed": "Сөз жылт етеді — аудармасын таңдаңыз, қарқын артады",
      "g.d.puzzle": "Араласқан әріптерден сөз құраңыз", "g.d.builder": "Сөйлемдегі сөздерді ретімен қойыңыз", "g.d.listen": "Сөзді тыңдап, оны таңдаңыз",
      "g.d.battle": "Грамматикадан 60 секундтық жылдам сұрақтар", "g.d.translate": "60 секундта мүмкіндігінше көп сөзді аударыңыз", "g.d.spelling": "Тыңдап, сөзді қатесіз жазыңыз",
      "g.d.daily": "Күннің 10 сұрағы, XP бонусы күніне бір рет",
      "g.record": "Рекорд: {n}", "g.noRecord": "Рекорд әзірге жоқ", "g.diff": "Күрделілік", "g.easy": "Жеңіл (A0–A1)", "g.medium": "Орташа (A2–B1)", "g.hard": "Қиын (B2–C2)",
      "g.play": "Ойнау", "g.again": "Тағы ойнау", "g.back": "Барлық ойындар", "g.stop": "Аяқтау", "g.score": "Ұпай", "g.lives": "Өмір: {n}", "g.round": "{b} раундтың {a}-сі",
      "g.over": "Ойын аяқталды", "g.newRecord": "Жаңа рекорд", "g.yourScore": "Сіздің нәтижеңіз: {n}", "g.noWords": "Бұл ойынға сөздер әзірге жеткіліксіз",
      "g.noGrammar": "Грамматика тапсырмалары әлі жүктелмеген", "g.noSent": "Бұл ойынға әзірге сөйлемдер жоқ", "g.skip": "Өткізу", "g.listenAgain": "Қайта тыңдау",
      "g.spellPh": "Сөзді жазыңыз", "g.trPh": "Орысша немесе қазақша аудармасы", "g.moves": "Жүрістер: {n}", "g.answerWas": "Дұрысы: {w}",
      "g.dailyDone": "Бүгінгі сынақ орындалды: 10 сұрақтың {n}-і дұрыс. Жаңасы — ертең.", "g.dailyBonus": "Күн бонусы: +{n} XP", "g.dailyInfo": "Сұрақтар күні бойы бірдей. Бонус бірінші әрекет үшін беріледі.",
      "g.hint": "Кеңес", "g.letters": "Әріп саны: {n}", "g.pairs": "Жұптар: {a}/{b}", "g.xp": "Алынған XP: {n}",
    },
    en: {
      "g.titleA": "Learning", "g.titleB": "games", "g.sub": "Learn words and grammar through play. Records are saved to your profile.",
      "g.d.match": "Match words and translations against the clock", "g.d.memory": "Find pairs: word and translation", "g.d.speed": "A word flashes — pick the translation, the pace goes up",
      "g.d.puzzle": "Unscramble the letters", "g.d.builder": "Put the words of a sentence in order", "g.d.listen": "Hear a word and pick it",
      "g.d.battle": "60 seconds of quick grammar questions", "g.d.translate": "Translate as many words as you can in 60 seconds", "g.d.spelling": "Hear the word and spell it",
      "g.d.daily": "10 questions of the day, bonus XP once a day",
      "g.record": "Record: {n}", "g.noRecord": "No record yet", "g.diff": "Difficulty", "g.easy": "Easy (A0–A1)", "g.medium": "Medium (A2–B1)", "g.hard": "Hard (B2–C2)",
      "g.play": "Play", "g.again": "Play again", "g.back": "All games", "g.stop": "Stop", "g.score": "Score", "g.lives": "Lives: {n}", "g.round": "Round {a} of {b}",
      "g.over": "Game over", "g.newRecord": "New record", "g.yourScore": "Your score: {n}", "g.noWords": "Not enough words for this game yet",
      "g.noGrammar": "Grammar tasks are not loaded yet", "g.noSent": "No sentences for this game yet", "g.skip": "Skip", "g.listenAgain": "Listen again",
      "g.spellPh": "Type the word", "g.trPh": "Russian or Kazakh translation", "g.moves": "Moves: {n}", "g.answerWas": "Answer: {w}",
      "g.dailyDone": "Today's challenge is done: {n} of 10. A new one comes tomorrow.", "g.dailyBonus": "Daily bonus: +{n} XP", "g.dailyInfo": "Same questions all day. The bonus is for the first attempt.",
      "g.hint": "Hint", "g.letters": "Letters: {n}", "g.pairs": "Pairs: {a} of {b}", "g.xp": "XP earned: {n}",
    },
  });

  const esc = (s) => PK.esc(s);
  const fg = (s) => String(s || "").split(/[,;]/)[0].replace(/\(.*?\)/g, "").trim();
  const tr = (w) => fg(PK.lang === "kk" && w.kk ? w.kk : w.ru || w.kk);
  const glossList = (w) => [w.ru, w.kk].filter(Boolean).join(",").split(/[,;]/).map((s) => s.replace(/\(.*?\)/g, "").trim()).filter(Boolean);
  const T = (o) => (o && typeof o === "object" && !Array.isArray(o) ? PK.T(o) || PK.L(o) : String(o == null ? "" : o));
  const kindText = (it) => (it && it.kind && typeof it.kind === "object" ? [it.kind.ru, it.kind.kk, it.kind.en].join(" ") : String((it && it.kind) || ""));
  const RANGES = { easy: [0, 1], medium: [2, 3], hard: [4, 6] };
  const BONUS = 30;

  const GAMES = [
    { id: "match", name: "Word match", icon: "shuffle", skill: "vocabulary" },
    { id: "memory", name: "Memory game", icon: "layout-grid", skill: "vocabulary" },
    { id: "speed", name: "Speed reading", icon: "zap", skill: "vocabulary" },
    { id: "puzzle", name: "Word puzzle", icon: "puzzle", skill: "vocabulary" },
    { id: "builder", name: "Sentence builder", icon: "blocks", skill: "grammar" },
    { id: "listen", name: "Listening challenge", icon: "headphones", skill: "listening" },
    { id: "battle", name: "Grammar battle", icon: "swords", skill: "grammar" },
    { id: "translate", name: "Translation challenge", icon: "languages", skill: "vocabulary" },
    { id: "spelling", name: "Spelling bee", icon: "spell-check", skill: "listening" },
    { id: "daily", name: "Daily challenge", icon: "calendar-check", skill: "vocabulary" },
  ];

  function injectCss() {
    if (document.getElementById("pk-css-games")) return;
    const st = document.createElement("style");
    st.id = "pk-css-games";
    st.textContent = `
      .g-hud{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;flex-wrap:wrap}
      .g-hud .timer{font-size:22px}
      .g-hud .g-score{color:var(--pink-700)}
      .g-mem{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
      .g-mem button{aspect-ratio:1/1;border-radius:var(--r-md);border:1px solid var(--line-2);background:var(--pink-50);cursor:pointer;font-weight:600;font-size:14px;padding:6px;display:grid;place-items:center;text-align:center;word-break:break-word;line-height:1.2;color:var(--pink-700)}
      .g-mem button.open{background:var(--surface);color:var(--ink)}
      .g-mem button.done{background:var(--ok-bg);border-color:var(--ok);color:var(--ok);cursor:default}
      .g-mem button.bad{background:var(--bad-bg);border-color:var(--bad);color:var(--bad)}
      @media (max-width:640px){.g-mem button{font-size:12px}.g-mem.n16{grid-template-columns:repeat(4,minmax(0,1fr))}}
      .g-tbar{height:6px;border-radius:999px;background:var(--surface-3);overflow:hidden;margin:8px 0 16px}
      .g-tbar i{display:block;height:100%;background:var(--pink-500);transition:width 100ms linear}
      .g-shake{animation:gshake 300ms}
      @keyframes gshake{0%,100%{transform:none}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
      .g-note{min-height:24px;text-align:center;font-weight:600;margin-top:12px}
      .g-note.ok{color:var(--ok)} .g-note.bad{color:var(--bad)}
    `;
    document.head.appendChild(st);
  }

  /* seeded random for the daily challenge */
  function seeded(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const sShuffle = (arr, rnd) => { const r = arr.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  PK.page("games", {
    render(el, params) {
      injectCss();
      let diff = "easy";
      const me = PK.me();
      const li = PK.levelIdx(me ? me.level : "A0");
      diff = li <= 1 ? "easy" : li <= 3 ? "medium" : "hard";

      /* ---------- timers & keys ---------- */
      const timeouts = new Set(), intervals = new Set();
      let gen = 0, onKey = null;
      const later = (fn, ms) => { const g = gen; const id = setTimeout(() => { timeouts.delete(id); if (g === gen) fn(); }, ms); timeouts.add(id); return id; };
      const every = (fn, ms) => { const g = gen; const id = setInterval(() => { if (g === gen) fn(); else clearInterval(id); }, ms); intervals.add(id); return id; };
      const stopAll = () => { gen++; timeouts.forEach(clearTimeout); intervals.forEach(clearInterval); timeouts.clear(); intervals.clear(); onKey = null; PK.stopSpeak(); };
      const keyHandler = (e) => {
        if (!onKey) return;
        if (document.querySelector(".overlay")) return;
        onKey(e);
      };
      document.addEventListener("keydown", keyHandler);
      const isTyping = (e) => { const t = e.target && e.target.tagName; return t === "INPUT" || t === "TEXTAREA" || t === "SELECT"; };

      /* ---------- material ---------- */
      const inRange = (lvl) => { const i = PK.levelIdx(lvl); const r = RANGES[diff]; return i >= r[0] && i <= r[1]; };
      function wordsFor(filter, min) {
        const all = (PK.words || []).filter((w) => w && w.en && (w.ru || w.kk) && (!filter || filter(w)));
        const pool = all.filter((w) => inRange(w.lvl));
        return pool.length >= (min || 8) ? pool : all;
      }
      /** unique words by translation (so options never repeat) */
      function pickWords(n, filter) {
        const out = [], seenT = new Set(), seenE = new Set();
        for (const w of PK.shuffle(wordsFor(filter, n * 2))) {
          const t = tr(w), e = w.en.toLowerCase();
          if (!t || seenT.has(t) || seenE.has(e)) continue;
          seenT.add(t); seenE.add(e); out.push(w);
          if (out.length >= n) break;
        }
        return out;
      }
      function optionsFor(w, field, n) {
        const pool = wordsFor(null, 8);
        const right = field === "en" ? w.en : tr(w);
        const out = [right];
        for (const x of PK.shuffle(pool)) {
          const v = field === "en" ? x.en : tr(x);
          if (v && !out.some((o) => PK.norm(o) === PK.norm(v))) out.push(v);
          if (out.length >= (n || 4)) break;
        }
        return PK.shuffle(out);
      }
      function sentences() {
        const out = [];
        const lvOk = (l) => !l || inRange(l);
        (PK.topics || []).forEach((t) => {
          (t.tasks || []).forEach((x) => { if (x && x.type === "order" && typeof x.answer === "string") out.push({ en: x.answer, lvl: t.level }); });
          (t.examples || []).forEach((x) => x && x.en && out.push({ en: x.en, lvl: t.level, tr: PK.T(x) }));
        });
        (PK.grammar || []).forEach((g) => (g.examples || []).forEach((x) => x && x.en && out.push({ en: x.en, lvl: g.level, tr: PK.T(x) })));
        (PK.words || []).forEach((w) => w.ex && out.push({ en: w.ex, lvl: w.lvl, tr: PK.lang === "kk" && w.exKk ? w.exKk : w.exRu }));
        const ok = out.filter((s) => { const n = s.en.trim().split(/\s+/).length; return n >= 3 && n <= 10; });
        const near = ok.filter((s) => lvOk(s.lvl));
        const seen = new Set();
        return (near.length >= 6 ? near : ok).filter((s) => !seen.has(s.en) && seen.add(s.en));
      }
      function grammarItems() {
        const all = [];
        (PK.grammar || []).forEach((g) => [...(g.tasks || []), ...(g.test || [])].forEach((x) => x && x.type === "choice" && Array.isArray(x.options) && x.options.length >= 2 && all.push(Object.assign({ _lvl: g.level }, x))));
        (PK.topics || []).forEach((t) => (t.tasks || []).forEach((x) => x && x.type === "choice" && Array.isArray(x.options) && x.options.length >= 2 && /врем|ошибк|пропуск|правильн|шақ|қате|tense|gap|correct/i.test(kindText(x)) && all.push(Object.assign({ _lvl: t.level }, x))));
        const valid = all.filter((x) => { const opts = x.options.map(T); const ri = typeof x.answer === "number" ? x.answer : opts.findIndex((o) => PK.norm(o) === PK.norm(T(x.answer))); return ri >= 0 && ri < opts.length; });
        const near = valid.filter((x) => inRange(x._lvl));
        return near.length >= 8 ? near : valid;
      }

      const record = (id) => { const v = (PK.P().games || {})[id]; return typeof v === "number" ? v : 0; };

      /* ---------- screens ---------- */
      function drawList() {
        stopAll();
        el.innerHTML = `
          <div class="page-head"><div><h1>${esc(PK.t("g.titleA"))} <span class="hl">${esc(PK.t("g.titleB"))}</span></h1><p>${esc(PK.t("g.sub"))}</p></div></div>
          <div class="grid gauto-sm" data-list>
            ${GAMES.map((g) => { const r = record(g.id); return `<button class="card link" data-game="${g.id}" style="text-align:left;font:inherit">
              <div class="row nowrap"><span style="color:var(--pink-700)">${PK.icon(g.icon)}</span><span class="grow"></span>${r ? `<span class="badge pink">${PK.icon("trophy")}${r}</span>` : ""}</div>
              <h3 class="mt12" style="font-size:16px">${esc(g.name)}</h3><p class="small soft-text mt8" style="margin-bottom:0">${esc(PK.t("g.d." + g.id))}</p></button>`; }).join("")}
          </div>`;
        PK.icons(el);
        el.querySelector("[data-list]").onclick = (e) => { const b = e.target.closest("[data-game]"); if (b) openGame(b.dataset.game); };
      }

      function shell(g, inner) {
        el.innerHTML = `
          <div class="page-head"><div><h1>${esc(PK.t("g.titleA"))} <span class="hl">${esc(PK.t("g.titleB"))}</span></h1><p>${esc(g.name)} · ${esc(PK.t("g.d." + g.id))}</p></div>
            <div class="actions"><button class="btn" data-back>${PK.icon("arrow-left")}${esc(PK.t("g.back"))}</button></div></div>
          <div class="card pad-lg"><div class="ex" data-stage>${inner}</div></div>`;
        PK.icons(el);
        el.querySelector("[data-back]").onclick = drawList;
        return el.querySelector("[data-stage]");
      }

      function openGame(id) {
        stopAll();
        const g = GAMES.find((x) => x.id === id); if (!g) return drawList();
        const r = record(id);
        const daily = PK.P().dailyChallenge;
        const doneToday = id === "daily" && daily && daily.date === PK.today();
        const ttsOff = (id === "listen" || id === "spelling") && !PK.ttsSupported();
        const stage = shell(g, `
          <div class="center">
            <div style="color:var(--pink-700);display:grid;place-items:center">${PK.icon(g.icon, "").replace('class="ic ', 'style="width:40px;height:40px" class="ic ')}</div>
            <h2 class="mt12">${esc(g.name)}</h2>
            <p class="soft-text mt8">${esc(PK.t("g.d." + id))}</p>
            <p class="mt8"><span class="badge pink">${PK.icon("trophy")}${esc(r ? PK.t("g.record", { n: r }) : PK.t("g.noRecord"))}</span></p>
            ${id !== "daily" ? `<div class="field mt16" style="max-width:260px;margin-left:auto;margin-right:auto;text-align:left"><label for="g-diff">${esc(PK.t("g.diff"))}</label>
              <select class="select" id="g-diff" data-diff>${["easy", "medium", "hard"].map((d) => `<option value="${d}"${diff === d ? " selected" : ""}>${esc(PK.t("g." + d))}</option>`).join("")}</select></div>`
              : `<p class="small muted mt12">${esc(PK.t("g.dailyInfo"))}</p>${doneToday ? `<div class="callout mt12" style="justify-content:center">${PK.icon("calendar-check")}<div>${esc(PK.t("g.dailyDone", { n: daily.score }))}</div></div>` : ""}`}
            ${ttsOff ? `<div class="callout warn mt16">${PK.icon("triangle-alert")}<div>${esc(PK.t("ui.unsupported"))}</div></div>` : ""}
            <button class="btn btn-primary btn-lg mt24" data-play ${ttsOff ? "disabled" : ""}>${PK.icon("play")}${esc(PK.t("g.play"))}</button>
          </div>`);
        const ds = stage.querySelector("[data-diff]"); if (ds) ds.onchange = (e) => (diff = e.target.value);
        stage.querySelector("[data-play]").onclick = () => start(g);
      }

      function start(g) {
        stopAll();
        const stage = shell(g, "");
        const ctx = {
          stage, g,
          hud(time, score, extra) {
            return `<div class="g-hud"><span class="timer" data-time>${esc(time)}</span><span class="small soft-text" data-extra>${extra || ""}</span><span class="timer g-score" data-score>${score}</span></div>`;
          },
          set(sel, html) { const n = stage.querySelector(sel); if (n) n.innerHTML = html; },
          end: (score) => finish(g, score),
          empty(msg) { stage.innerHTML = `<div class="empty">${PK.icon("inbox")}<p>${esc(msg)}</p></div><div class="center"><button class="btn" data-back2>${PK.icon("arrow-left")}${esc(PK.t("g.back"))}</button></div>`; PK.icons(stage); stage.querySelector("[data-back2]").onclick = drawList; },
        };
        RUN[g.id](ctx);
      }

      function finish(g, score) {
        stopAll();
        score = Math.max(0, Math.round(score));
        const p = PK.P();
        p.games = p.games || {};
        const prev = record(g.id);
        const isNew = score > prev;
        if (isNew) p.games[g.id] = score;
        PK.save();
        const xp = score > 0 ? PK.clamp(Math.round(score / 10), 2, 50) : 0;
        if (xp) PK.award(xp, g.skill);
        if (isNew && score > 0) PK.confetti();
        const stage = el.querySelector("[data-stage]"); if (!stage) return;
        stage.innerHTML = `<div class="result">
          <div style="color:var(--pink-700);display:grid;place-items:center">${PK.icon(isNew && score > 0 ? "trophy" : "flag")}</div>
          <h2 class="mt12">${esc(PK.t("g.over"))}</h2>
          <div class="stat mt16"><div class="label">${esc(PK.t("g.score"))}</div><div class="value">${score}</div></div>
          ${isNew && score > 0 ? `<p class="mt8"><span class="badge ok">${PK.icon("trophy")}${esc(PK.t("g.newRecord"))}</span></p>` : `<p class="small muted mt8">${esc(prev ? PK.t("g.record", { n: prev }) : PK.t("g.noRecord"))}</p>`}
          ${xp ? `<p class="small soft-text mt8">${esc(PK.t("g.xp", { n: xp }))}</p>` : ""}
          <p class="soft-text mt8">${esc(PK.motivation())}</p>
          <div class="row mt16" style="justify-content:center"><button class="btn" data-list-back>${PK.icon("arrow-left")}${esc(PK.t("g.back"))}</button><button class="btn btn-primary" data-again>${PK.icon("rotate-ccw")}${esc(PK.t("g.again"))}</button></div></div>`;
        PK.icons(stage);
        stage.querySelector("[data-again]").onclick = () => start(g);
        stage.querySelector("[data-list-back]").onclick = drawList;
      }

      /* small reusable countdown: returns {left()} and calls onEnd at 0 */
      function countdown(ctx, seconds, onEnd) {
        const endAt = Date.now() + seconds * 1000;
        const upd = () => { const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000)); ctx.set("[data-time]", PK.fmtDur(left)); if (left <= 0) onEnd(); };
        every(upd, 250); upd();
        return { left: () => Math.max(0, endAt - Date.now()) };
      }
      function stopwatch(ctx) {
        const t0 = Date.now();
        const upd = () => ctx.set("[data-time]", PK.fmtDur((Date.now() - t0) / 1000));
        every(upd, 500); upd();
        return () => (Date.now() - t0) / 1000;
      }
      const choiceHtml = (opts) => `<div class="opts ${opts.length === 4 && opts.every((o) => String(o).length < 22) ? "two" : ""}" data-opts>${opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${k + 1}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
      const choiceKeys = (stage) => (e) => { if (isTyping(e)) return; const n = parseInt(e.key, 10); if (n >= 1 && n <= 9) { const b = stage.querySelector(`.opt[data-k="${n - 1}"]`); if (b && !b.disabled) { e.preventDefault(); b.click(); } } };

      /* ---------- games ---------- */
      const RUN = {
        /* 1. Word match */
        match(ctx) {
          const { stage } = ctx;
          if (wordsFor(null, 5).length < 5) return ctx.empty(PK.t("g.noWords"));
          let score = 0, ended = false;
          stage.innerHTML = `${ctx.hud("1:00", 0, "")}<div data-area></div>`;
          const endGame = () => { if (!ended) { ended = true; ctx.end(score); } };
          countdown(ctx, 60, endGame);
          function round() {
            const ws = pickWords(5);
            if (ws.length < 3) return endGame();
            const L = PK.shuffle(ws.map((w, k) => ({ t: w.en, k }))), R = PK.shuffle(ws.map((w, k) => ({ t: tr(w), k })));
            const area = stage.querySelector("[data-area]");
            area.innerHTML = `<div class="match-grid"><div class="stack">${L.map((o) => `<button class="opt" data-l="${o.k}">${esc(o.t)}</button>`).join("")}</div><div class="stack">${R.map((o) => `<button class="opt" data-r="${o.k}">${esc(o.t)}</button>`).join("")}</div></div>`;
            let sel = null, left = ws.length;
            area.querySelector(".match-grid").onclick = (e) => {
              const b = e.target.closest(".opt"); if (!b || b.disabled || ended) return;
              if (b.dataset.l != null) { area.querySelectorAll("[data-l]").forEach((x) => x.classList.remove("sel")); b.classList.add("sel"); sel = b; return; }
              if (!sel) { b.classList.add("g-shake"); later(() => b.classList.remove("g-shake"), 300); return; }
              if (sel.dataset.l === b.dataset.r) {
                sel.classList.remove("sel"); sel.classList.add("done"); b.classList.add("done"); sel.disabled = b.disabled = true; sel = null;
                score += 10; ctx.set("[data-score]", score); left--;
                if (!left) later(round, 300);
              } else {
                score = Math.max(0, score - 2); ctx.set("[data-score]", score);
                b.classList.add("bad"); later(() => b.classList.remove("bad"), 400);
              }
            };
          }
          round();
        },

        /* 2. Memory game */
        memory(ctx) {
          const { stage } = ctx;
          const n = diff === "hard" ? 8 : 6;
          const ws = pickWords(n);
          if (ws.length < 4) return ctx.empty(PK.t("g.noWords"));
          const cards = PK.shuffle(ws.flatMap((w, i) => [{ p: i, t: w.en }, { p: i, t: tr(w) }]));
          let moves = 0, found = 0, first = null, lock = false;
          stage.innerHTML = `${ctx.hud("0:00", PK.t("g.pairs", { a: 0, b: ws.length }), esc(PK.t("g.moves", { n: 0 })))}
            <div class="g-mem ${cards.length > 12 ? "n16" : ""}" data-mem>${cards.map((c, i) => `<button data-i="${i}" aria-label="card ${i + 1}">?</button>`).join("")}</div>`;
          const elapsed = stopwatch(ctx);
          const grid = stage.querySelector("[data-mem]");
          grid.onclick = (e) => {
            const b = e.target.closest("[data-i]"); if (!b || lock || b.classList.contains("done") || b.classList.contains("open")) return;
            const c = cards[+b.dataset.i];
            b.classList.add("open"); b.textContent = c.t;
            if (!first) { first = b; return; }
            moves++; ctx.set("[data-extra]", esc(PK.t("g.moves", { n: moves })));
            const c1 = cards[+first.dataset.i];
            if (c1.p === c.p) {
              first.classList.add("done"); b.classList.add("done"); first.disabled = b.disabled = true; first = null; found++;
              ctx.set("[data-score]", esc(PK.t("g.pairs", { a: found, b: ws.length })));
              if (found === ws.length) {
                const sec = elapsed();
                const score = Math.max(10, Math.round(1000 - sec * 4 - Math.max(0, moves - ws.length) * 15));
                later(() => ctx.end(score), 500);
              }
            } else {
              lock = true; const a = first; first = null;
              a.classList.add("bad"); b.classList.add("bad");
              later(() => { [a, b].forEach((x) => { x.classList.remove("open", "bad"); x.textContent = "?"; }); lock = false; }, 800);
            }
          };
        },

        /* 3. Speed reading */
        speed(ctx) {
          const { stage } = ctx;
          if (wordsFor(null, 8).length < 6) return ctx.empty(PK.t("g.noWords"));
          let score = 0, lives = 3, per = diff === "easy" ? 6000 : diff === "medium" ? 5000 : 4000, busy = false;
          stage.innerHTML = `${ctx.hud("", 0, esc(PK.t("g.lives", { n: lives })))}<div class="flash-word" data-word></div><div class="g-tbar"><i data-bar style="width:100%"></i></div><div data-area></div><div class="g-note" data-note></div>`;
          const recent = [];
          function next() {
            if (lives <= 0) return ctx.end(score);
            busy = false;
            let w = null;
            for (let k = 0; k < 10; k++) { w = PK.pick(wordsFor(null, 8)); if (!recent.includes(w.en)) break; }
            recent.push(w.en); if (recent.length > 12) recent.shift();
            const opts = optionsFor(w, "tr", 4);
            const right = tr(w);
            stage.querySelector("[data-word]").textContent = w.en;
            stage.querySelector("[data-note]").textContent = ""; stage.querySelector("[data-note]").className = "g-note";
            stage.querySelector("[data-area]").innerHTML = choiceHtml(opts);
            const t0 = Date.now(), limit = per, myGen = {};
            current = myGen;
            const bar = stage.querySelector("[data-bar]");
            const tick = every(() => {
              if (current !== myGen || busy) { clearInterval(tick); return; }
              const left = Math.max(0, limit - (Date.now() - t0));
              bar.style.width = (left / limit) * 100 + "%";
              ctx.set("[data-time]", (left / 1000).toFixed(1) + " s");
              if (left <= 0) { clearInterval(tick); answer(-1); }
            }, 100);
            function answer(k) {
              if (busy) return; busy = true;
              const btns = stage.querySelectorAll(".opt"); btns.forEach((b) => (b.disabled = true));
              const ri = opts.indexOf(right);
              if (btns[ri]) btns[ri].classList.add("ok");
              const ok = k === ri;
              PK.answer("vocabulary", ok, ok ? { q: w.en } : { cat: "words", q: w.en, given: k >= 0 ? opts[k] : "—", correct: right, wordKey: PK.wordKey(w) });
              if (ok) { score += 10; per = Math.max(1500, Math.round(per * 0.92)); ctx.set("[data-score]", score); }
              else { if (k >= 0 && btns[k]) btns[k].classList.add("bad"); lives--; ctx.set("[data-extra]", esc(PK.t("g.lives", { n: lives }))); const note = stage.querySelector("[data-note]"); note.className = "g-note bad"; note.textContent = PK.t("g.answerWas", { w: right }); }
              later(next, ok ? 350 : 1100);
            }
            stage.querySelector("[data-opts]").onclick = (e) => { const b = e.target.closest(".opt"); if (b && !b.disabled) answer(+b.dataset.k); };
          }
          let current = null;
          onKey = choiceKeys(stage);
          next();
        },

        /* 4. Word puzzle */
        puzzle(ctx) {
          const { stage } = ctx;
          const len = diff === "easy" ? [3, 6] : diff === "medium" ? [4, 8] : [6, 11];
          const okWord = (w) => /^[a-z]+$/i.test(w.en) && w.en.length >= len[0] && w.en.length <= len[1];
          if (wordsFor(okWord, 5).length < 3) return ctx.empty(PK.t("g.noWords"));
          let score = 0, ended = false, w = null, letters = [], built = [];
          stage.innerHTML = `${ctx.hud("1:00", 0, "")}<div class="center"><div class="small muted" data-count></div><div class="ex-q" data-hint style="margin:8px 0 16px"></div></div>
            <div class="tokens" data-built style="justify-content:center"></div><div class="tokens pool" data-pool style="justify-content:center"></div>
            <div class="ex-actions" style="justify-content:space-between"><button class="btn btn-ghost btn-sm" data-clear>${PK.icon("eraser")}${esc(PK.t("ex.clear"))}</button><button class="btn btn-sm" data-skip>${PK.icon("arrow-right")}${esc(PK.t("g.skip"))}</button></div><div class="g-note" data-note></div>`;
          PK.icons(stage);
          const endGame = () => { if (!ended) { ended = true; ctx.end(score); } };
          countdown(ctx, 60, endGame);
          const used = new Set();
          function draw() {
            stage.querySelector("[data-built]").innerHTML = built.map((i, pos) => `<button class="token" data-pos="${pos}">${esc(letters[i])}</button>`).join("");
            stage.querySelector("[data-pool]").innerHTML = letters.map((c, i) => `<button class="token ${used.has(i) ? "used" : ""}" data-i="${i}">${esc(c)}</button>`).join("");
          }
          function next() {
            w = PK.pick(wordsFor(okWord, 5));
            const word = w.en.toLowerCase();
            letters = word.split("");
            for (let k = 0; k < 6; k++) { letters = PK.shuffle(letters); if (letters.join("") !== word) break; }
            built = []; used.clear();
            stage.querySelector("[data-hint]").textContent = tr(w);
            stage.querySelector("[data-count]").textContent = PK.t("g.letters", { n: letters.length });
            const note = stage.querySelector("[data-note]"); note.textContent = ""; note.className = "g-note";
            draw();
          }
          function add(i) {
            if (ended || used.has(i)) return;
            used.add(i); built.push(i); draw();
            if (built.length === letters.length) {
              const guess = built.map((k) => letters[k]).join("");
              const note = stage.querySelector("[data-note]");
              if (guess === w.en.toLowerCase()) {
                score += 5 + letters.length; ctx.set("[data-score]", score);
                note.className = "g-note ok"; note.textContent = w.en;
                PK.answer("vocabulary", true);
                later(next, 500);
              } else {
                const b = stage.querySelector("[data-built]"); b.classList.add("g-shake");
                later(() => { b.classList.remove("g-shake"); built = []; used.clear(); draw(); }, 400);
              }
            }
          }
          function removeAt(pos) { const i = built[pos]; if (i == null) return; built.splice(pos, 1); used.delete(i); draw(); }
          stage.querySelector("[data-pool]").onclick = (e) => { const b = e.target.closest("[data-i]"); if (b) add(+b.dataset.i); };
          stage.querySelector("[data-built]").onclick = (e) => { const b = e.target.closest("[data-pos]"); if (b) removeAt(+b.dataset.pos); };
          stage.querySelector("[data-clear]").onclick = () => { built = []; used.clear(); draw(); };
          stage.querySelector("[data-skip]").onclick = () => { if (ended) return; const note = stage.querySelector("[data-note]"); note.className = "g-note bad"; note.textContent = PK.t("g.answerWas", { w: w.en }); later(next, 900); };
          onKey = (e) => {
            if (isTyping(e) || ended) return;
            if (e.key === "Backspace") { e.preventDefault(); removeAt(built.length - 1); return; }
            if (/^[a-z]$/i.test(e.key)) { const i = letters.findIndex((c, k) => c === e.key.toLowerCase() && !used.has(k)); if (i >= 0) { e.preventDefault(); add(i); } }
          };
          next();
        },

        /* 5. Sentence builder */
        builder(ctx) {
          const { stage } = ctx;
          const list = sentences();
          if (list.length < 3) return ctx.empty(PK.t("g.noSent"));
          let score = 0, ended = false, s = null, words = [], seq = [], idx = 0;
          const queue = PK.shuffle(list);
          stage.innerHTML = `${ctx.hud("1:30", 0, "")}<div class="ex-kind">${esc(PK.t("ex.k.order"))}</div><div class="ex-q" data-tr style="font-size:18px"></div>
            <div class="tokens" data-built></div><div class="tokens pool" data-pool></div>
            <div class="ex-actions" style="justify-content:space-between"><button class="btn btn-ghost btn-sm" data-clear>${PK.icon("eraser")}${esc(PK.t("ex.clear"))}</button><span class="row" style="gap:8px"><button class="btn btn-sm" data-skip>${esc(PK.t("g.skip"))}</button><button class="btn btn-primary" data-check>${esc(PK.t("ex.check"))}</button></span></div><div class="g-note" data-note></div>`;
          PK.icons(stage);
          const endGame = () => { if (!ended) { ended = true; ctx.end(score); } };
          countdown(ctx, 90, endGame);
          function draw() {
            stage.querySelector("[data-built]").innerHTML = seq.map((k, pos) => `<button class="token" data-pos="${pos}">${esc(words[k])}</button>`).join("");
            stage.querySelector("[data-pool]").innerHTML = words.map((w, k) => `<button class="token ${seq.includes(k) ? "used" : ""}" data-k="${k}">${esc(w)}</button>`).join("");
          }
          function next() {
            s = queue[idx++ % queue.length];
            words = s.en.trim().replace(/[.!?]+$/, "").split(/\s+/);
            let order = words.map((_, k) => k);
            for (let t = 0; t < 5; t++) { order = PK.shuffle(order); if (order.some((v, i) => v !== i)) break; }
            words = order.map((k) => words[k]);
            seq = [];
            stage.querySelector("[data-tr]").textContent = s.tr || "";
            const note = stage.querySelector("[data-note]"); note.textContent = ""; note.className = "g-note";
            draw();
          }
          stage.querySelector("[data-pool]").onclick = (e) => { const b = e.target.closest("[data-k]"); if (!b || ended) return; const k = +b.dataset.k; if (!seq.includes(k)) { seq.push(k); draw(); } };
          stage.querySelector("[data-built]").onclick = (e) => { const b = e.target.closest("[data-pos]"); if (!b || ended) return; seq.splice(+b.dataset.pos, 1); draw(); };
          stage.querySelector("[data-clear]").onclick = () => { seq = []; draw(); };
          let busy = false;
          const resolve = (skip) => {
            if (ended || busy) return;
            const note = stage.querySelector("[data-note]");
            const guess = seq.map((k) => words[k]).join(" ");
            const ok = !skip && seq.length === words.length && PK.same(guess, s.en);
            if (!skip && !seq.length) return;
            busy = true;
            if (ok) { score += 15; ctx.set("[data-score]", score); note.className = "g-note ok"; note.textContent = s.en; }
            else { note.className = "g-note bad"; note.textContent = s.en; }
            if (!skip) PK.answer("grammar", ok);
            later(() => { busy = false; next(); }, ok ? 700 : 1600);
          };
          stage.querySelector("[data-check]").onclick = () => resolve(false);
          stage.querySelector("[data-skip]").onclick = () => resolve(true);
          onKey = (e) => { if (!isTyping(e) && e.key === "Enter" && !(e.target && e.target.tagName === "BUTTON")) { e.preventDefault(); resolve(false); } };
          next();
        },

        /* 6. Listening challenge */
        listen(ctx) {
          const { stage } = ctx;
          const ws = pickWords(10);
          if (ws.length < 4) return ctx.empty(PK.t("g.noWords"));
          let score = 0, i = 0, busy = false, t0 = 0;
          stage.innerHTML = `${ctx.hud("", 0, "")}<div class="center"><button class="btn btn-soft btn-lg" data-replay>${PK.icon("volume-2")}${esc(PK.t("g.listenAgain"))}</button></div><div class="mt16" data-area></div><div class="g-note" data-note></div>`;
          PK.icons(stage);
          stopwatch(ctx);
          let w = null, opts = [];
          function next() {
            if (i >= ws.length) return ctx.end(score);
            busy = false; w = ws[i++];
            ctx.set("[data-extra]", esc(PK.t("g.round", { a: i, b: ws.length })));
            opts = optionsFor(w, "en", 4);
            stage.querySelector("[data-area]").innerHTML = choiceHtml(opts);
            const note = stage.querySelector("[data-note]"); note.textContent = ""; note.className = "g-note";
            stage.querySelector("[data-opts]").onclick = (e) => { const b = e.target.closest(".opt"); if (b && !b.disabled) answer(+b.dataset.k); };
            later(() => PK.speak(w.en), 200);
            t0 = Date.now();
          }
          function answer(k) {
            if (busy) return; busy = true;
            const btns = stage.querySelectorAll(".opt"); btns.forEach((b) => (b.disabled = true));
            const ri = opts.indexOf(w.en); if (btns[ri]) btns[ri].classList.add("ok");
            const ok = k === ri;
            PK.answer("listening", ok, ok ? { q: PK.t("ex.writeHeard") + " — " + w.en } : { cat: "listening", q: PK.t("ex.writeHeard") + " — " + w.en, given: opts[k], correct: w.en, wordKey: PK.wordKey(w) });
            const note = stage.querySelector("[data-note]");
            if (ok) { score += 10 + (Date.now() - t0 < 5000 ? 5 : 0); ctx.set("[data-score]", score); note.className = "g-note ok"; note.textContent = w.en + " — " + tr(w); }
            else { btns[k] && btns[k].classList.add("bad"); note.className = "g-note bad"; note.textContent = PK.t("g.answerWas", { w: w.en + " — " + tr(w) }); }
            later(next, ok ? 900 : 1600);
          }
          stage.querySelector("[data-replay]").onclick = () => w && PK.speak(w.en, { rate: 0.75 });
          onKey = choiceKeys(stage);
          next();
        },

        /* 7. Grammar battle */
        battle(ctx) {
          const { stage } = ctx;
          const items = grammarItems();
          if (items.length < 3) return ctx.empty(PK.t("g.noGrammar"));
          let score = 0, ended = false, busy = false, queue = PK.shuffle(items), idx = 0;
          stage.innerHTML = `${ctx.hud("1:00", 0, "")}<div class="ex-kind" data-kind></div><div class="ex-q" data-q></div><div data-area></div><div class="g-note" data-note></div>`;
          const endGame = () => { if (!ended) { ended = true; ctx.end(score); } };
          countdown(ctx, 60, endGame);
          function next() {
            if (ended) return;
            if (idx >= queue.length) { queue = PK.shuffle(items); idx = 0; }
            const it = queue[idx++];
            busy = false;
            const opts = it.options.map(T);
            const ri = typeof it.answer === "number" ? it.answer : opts.findIndex((o) => PK.norm(o) === PK.norm(T(it.answer)));
            if (ri < 0 || ri >= opts.length) return next();
            stage.querySelector("[data-kind]").textContent = T(it.kind);
            stage.querySelector("[data-q]").innerHTML = esc(T(it.q).replace(/<[^>]+>/g, ""));
            stage.querySelector("[data-area]").innerHTML = choiceHtml(opts);
            const note = stage.querySelector("[data-note]"); note.textContent = ""; note.className = "g-note";
            stage.querySelector("[data-opts]").onclick = (e) => {
              const b = e.target.closest(".opt"); if (!b || b.disabled || busy || ended) return;
              busy = true;
              const k = +b.dataset.k; const ok = k === ri;
              const btns = stage.querySelectorAll(".opt"); btns.forEach((x) => (x.disabled = true));
              if (btns[ri]) btns[ri].classList.add("ok");
              if (ok) score += 10; else { b.classList.add("bad"); score = Math.max(0, score - 5); note.className = "g-note bad"; note.textContent = PK.t("g.answerWas", { w: opts[ri] }); }
              ctx.set("[data-score]", score);
              PK.answer("grammar", ok);
              later(next, ok ? 350 : 1000);
            };
          }
          onKey = choiceKeys(stage);
          next();
        },

        /* 8. Translation challenge */
        translate(ctx) {
          const { stage } = ctx;
          if (wordsFor(null, 8).length < 5) return ctx.empty(PK.t("g.noWords"));
          let score = 0, ended = false, busy = false, w = null;
          stage.innerHTML = `${ctx.hud("1:00", 0, "")}<div class="flash-word" data-word style="font-size:clamp(28px,6vw,48px)"></div>
            <form class="row nowrap mt16" data-form><input class="input" data-in autocomplete="off" spellcheck="false" placeholder="${PK.attr(PK.t("g.trPh"))}" aria-label="${PK.attr(PK.t("g.trPh"))}"/><button class="btn btn-primary">${esc(PK.t("ex.check"))}</button></form>
            <div class="row mt12" style="justify-content:center"><button class="btn btn-ghost btn-sm" data-skip type="button">${PK.icon("arrow-right")}${esc(PK.t("g.skip"))}</button></div><div class="g-note" data-note></div>`;
          PK.icons(stage);
          const inp = stage.querySelector("[data-in]");
          const endGame = () => { if (!ended) { ended = true; inp.disabled = true; ctx.end(score); } };
          countdown(ctx, 60, endGame);
          const recent = [];
          function next() {
            if (ended) return;
            busy = false;
            for (let k = 0; k < 10; k++) { w = PK.pick(wordsFor(null, 8)); if (!recent.includes(w.en)) break; }
            recent.push(w.en); if (recent.length > 15) recent.shift();
            stage.querySelector("[data-word]").textContent = w.en;
            const note = stage.querySelector("[data-note]"); note.textContent = ""; note.className = "g-note";
            inp.value = ""; inp.classList.remove("ok", "bad"); inp.disabled = false; inp.focus({ preventScroll: true });
          }
          stage.querySelector("[data-form]").onsubmit = (e) => {
            e.preventDefault();
            if (ended || busy || !inp.value.trim()) return;
            const acc = glossList(w);
            const ok = PK.same(inp.value, acc) || acc.some((a) => PK.norm(a).length > 5 && PK.lev(inp.value, a) === 1);
            busy = true; inp.classList.add(ok ? "ok" : "bad");
            PK.answer("vocabulary", ok, ok ? { q: w.en } : { cat: "translation", q: w.en, given: inp.value, correct: tr(w), wordKey: PK.wordKey(w) });
            const note = stage.querySelector("[data-note]");
            if (ok) { score += 10; ctx.set("[data-score]", score); note.className = "g-note ok"; note.textContent = [w.ru, w.kk].filter(Boolean).join(" · "); }
            else { note.className = "g-note bad"; note.textContent = PK.t("g.answerWas", { w: tr(w) }); }
            later(next, ok ? 450 : 1200);
          };
          stage.querySelector("[data-skip]").onclick = () => { if (ended || busy) return; busy = true; const note = stage.querySelector("[data-note]"); note.className = "g-note bad"; note.textContent = PK.t("g.answerWas", { w: tr(w) }); later(next, 900); };
          next();
        },

        /* 9. Spelling bee */
        spelling(ctx) {
          const { stage } = ctx;
          const ok4 = (w) => /^[a-z]+$/i.test(w.en) && w.en.length >= 4;
          const ws = pickWords(10, ok4);
          if (ws.length < 3) return ctx.empty(PK.t("g.noWords"));
          let score = 0, i = 0, busy = false, w = null, replays = 0;
          stage.innerHTML = `${ctx.hud("", 0, "")}<div class="center"><button class="btn btn-soft btn-lg" data-replay>${PK.icon("volume-2")}${esc(PK.t("g.listenAgain"))}</button><p class="small muted mt12"><span>${esc(PK.t("g.hint"))}:</span> <b data-hint></b></p></div>
            <form class="row nowrap mt16" data-form><input class="input" data-in autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${PK.attr(PK.t("g.spellPh"))}" aria-label="${PK.attr(PK.t("g.spellPh"))}"/><button class="btn btn-primary">${esc(PK.t("ex.check"))}</button></form><div class="g-note" data-note></div>`;
          PK.icons(stage);
          stopwatch(ctx);
          const inp = stage.querySelector("[data-in]");
          function next() {
            if (i >= ws.length) return ctx.end(score);
            busy = false; w = ws[i++]; replays = 0;
            ctx.set("[data-extra]", esc(PK.t("g.round", { a: i, b: ws.length })));
            stage.querySelector("[data-hint]").textContent = tr(w) + " · " + PK.t("g.letters", { n: w.en.length });
            const note = stage.querySelector("[data-note]"); note.textContent = ""; note.className = "g-note";
            inp.value = ""; inp.classList.remove("ok", "bad"); inp.disabled = false; inp.focus({ preventScroll: true });
            later(() => PK.speak(w.en), 200);
          }
          stage.querySelector("[data-replay]").onclick = () => { if (w) { replays++; PK.speak(w.en, { rate: 0.7 }); inp.focus({ preventScroll: true }); } };
          stage.querySelector("[data-form]").onsubmit = (e) => {
            e.preventDefault();
            if (busy || !inp.value.trim()) return;
            busy = true; inp.disabled = true;
            const ok = inp.value.trim().toLowerCase() === w.en.toLowerCase();
            inp.classList.add(ok ? "ok" : "bad");
            PK.answer("listening", ok, ok ? { q: PK.t("ex.writeHeard") + " — " + w.en } : { cat: "spelling", q: PK.t("ex.writeHeard") + " — " + w.en, given: inp.value.trim(), correct: w.en, wordKey: PK.wordKey(w) });
            const note = stage.querySelector("[data-note]");
            if (ok) { score += 10 + (replays === 0 ? 5 : 0); ctx.set("[data-score]", score); note.className = "g-note ok"; note.textContent = w.en; }
            else { note.className = "g-note bad"; note.textContent = PK.t("g.answerWas", { w: w.en }); }
            later(next, ok ? 800 : 1600);
          };
          next();
        },

        /* 10. Daily challenge */
        daily(ctx) {
          const { stage } = ctx;
          const day = PK.today();
          const rnd = seeded("pinklish-daily-" + day + "-" + ((me && me.level) || "A0"));
          const all = (PK.words || []).filter((w) => w.en && (w.ru || w.kk)).slice().sort((a, b) => (a.en < b.en ? -1 : a.en > b.en ? 1 : 0));
          const near = all.filter((w) => Math.abs(PK.levelIdx(w.lvl) - li) <= 1);
          const pool = near.length >= 40 ? near : all;
          if (pool.length < 8) return ctx.empty(PK.t("g.noWords"));
          const picked = [], seenT = new Set();
          for (const w of sShuffle(pool, rnd)) { const t = tr(w); if (seenT.has(t)) continue; seenT.add(t); picked.push(w); if (picked.length >= 10) break; }
          const others = (w, field) => {
            const out = [];
            for (const x of sShuffle(pool, rnd)) { const v = field === "en" ? x.en : tr(x); const right = field === "en" ? w.en : tr(w); if (v && PK.norm(v) !== PK.norm(right) && !out.some((o) => PK.norm(o) === PK.norm(v))) out.push(v); if (out.length >= 3) break; }
            return out;
          };
          const items = picked.map((w, k) => {
            const base = { explain: `<b>${esc(w.en)}</b> — ${esc(w.ru || "")}${w.kk ? " · " + esc(w.kk) : ""}`, example: w.ex || "", wordKey: PK.wordKey(w), cat: "words", skill: "vocabulary" };
            const type = k % 4;
            if (type === 0) return Object.assign(base, { type: "choice", kind: PK.t("ex.k.chooseTr"), q: esc(w.en), options: sShuffle([tr(w), ...others(w, "tr")], rnd), answer: tr(w), say: w.en, noSayAfter: true });
            if (type === 1) return Object.assign(base, { type: "choice", kind: PK.t("ex.k.chooseEn"), q: esc(tr(w)), options: sShuffle([w.en, ...others(w, "en")], rnd), answer: w.en });
            if (type === 2 && PK.ttsSupported()) return Object.assign(base, { type: "choice", kind: PK.t("ex.k.audio"), q: esc(PK.t("ex.writeHeard")), say: w.en, options: sShuffle([w.en, ...others(w, "en")], rnd), answer: w.en, skill: "listening", cat: "listening", noSayAfter: true });
            if (w.syn && w.syn.length && type === 3) {
              const opts = sShuffle(pool.filter((x) => x.en !== w.en && !w.syn.includes(x.en)), rnd).slice(0, 3).map((x) => x.en);
              return Object.assign(base, { type: "choice", kind: PK.t("ex.k.syn"), q: esc(w.en), options: sShuffle([w.syn[0], ...opts], rnd), answer: w.syn[0] });
            }
            return Object.assign(base, { type: "input", kind: PK.t("ex.k.writeEn"), q: esc(tr(w)), answer: [w.en], cat: "spelling", hint: PK.t("ex.firstLetter") + ": " + w.en[0] + "… (" + w.en.length + ")" });
          });
          stage.innerHTML = `<div data-ex></div><div class="g-note" data-msg></div>`;
          PK.exercise(stage.querySelector("[data-ex]"), items, {
            skill: "vocabulary", xp: 10,
            onFinish(sc) {
              const p = PK.P();
              p.games = p.games || {};
              const prev = record("daily");
              const pts = sc * 10;
              if (pts > prev) { p.games.daily = pts; if (pts > 0) PK.confetti(); }
              const first = !(p.dailyChallenge && p.dailyChallenge.date === day);
              if (first) p.dailyChallenge = { date: day, score: sc };
              PK.save();
              const msg = stage.querySelector("[data-msg]");
              if (first) { PK.award(BONUS, "vocabulary"); if (msg) { msg.className = "g-note ok"; msg.textContent = PK.t("g.dailyBonus", { n: BONUS }) + " · " + PK.t("g.dailyDone", { n: sc }); } }
              else if (msg) { msg.className = "g-note"; msg.textContent = PK.t("g.dailyDone", { n: p.dailyChallenge.score }); }
            },
          });
        },
      };

      const p0 = params && params[0];
      if (p0 && RUN[p0]) openGame(p0); else drawList();
      return () => { stopAll(); document.removeEventListener("keydown", keyHandler); };
    },
  });
})();
