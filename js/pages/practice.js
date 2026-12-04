/* Pinklish — page "practice": 15 exercise types + mixed training, adaptive difficulty. */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "pr.titleA": "Ежедневная", "pr.titleB": "практика", "pr.sub": "15 типов упражнений. Задания подстраиваются под ваш уровень и прошлые ошибки.",
      "pr.mixed": "Смешанная тренировка", "pr.back": "К упражнениям", "pr.none": "Для этого упражнения пока нет материалов",
      "pr.diff": "Сложность: {lvl}", "pr.diffUp": "Точность {acc}% — задания на уровень выше вашего ({me}).", "pr.diffDown": "Точность {acc}% — задания на уровень проще, чтобы закрепить базу.",
      "pr.diffSame": "Задания вашего уровня ({me}) и слова, в которых были ошибки.", "pr.acc": "Точность ответов: {acc}%",
      "pr.t.choose": "Выбрать перевод", "pr.d.choose": "Четыре варианта, один верный", "pr.t.write": "Написать перевод", "pr.d.write": "Напечатайте слово сами",
      "pr.t.order": "Собрать предложение", "pr.d.order": "Расставьте слова по порядку", "pr.t.gap": "Вставить слово", "pr.d.gap": "Заполните пропуск в примере",
      "pr.t.error": "Найти ошибку", "pr.d.error": "Какое предложение неверное", "pr.t.tense": "Выбрать время", "pr.d.tense": "Present, Past, Future и другие",
      "pr.t.match": "Соединить пары", "pr.d.match": "Слово и перевод", "pr.t.picture": "Угадать по картинке", "pr.d.picture": "Цвета, числа, предметы",
      "pr.t.dictation": "Написать услышанное", "pr.d.dictation": "Слова и короткие фразы на слух", "pr.t.translate": "Перевести предложение", "pr.d.translate": "С английского и на английский",
      "pr.t.dialog": "Закончить диалог", "pr.d.dialog": "Выберите следующую реплику", "pr.t.syn": "Синоним", "pr.d.syn": "Слово с похожим значением",
      "pr.t.ant": "Антоним", "pr.d.ant": "Слово с противоположным значением", "pr.t.fix": "Исправить предложение", "pr.d.fix": "Перепишите без ошибки",
      "pr.t.own": "Составить своё предложение", "pr.d.own": "Проверка грамматики онлайн",
      "pr.findWrong": "Какое предложение содержит ошибку?", "pr.fixHint": "Напишите предложение целиком", "pr.nextLine": "Выберите следующую реплику",
      "pr.writeSentence": "Напишите услышанное предложение", "pr.whatPic": "Что на картинке?", "pr.picK": "Угадайте слово по картинке", "pr.picLabel": "Картинка",
      "pr.ownTask": "Составьте предложение со словом", "pr.ownPh": "Напишите предложение на английском", "pr.otherWord": "Другое слово",
      "pr.short": "Напишите предложение хотя бы из трёх слов", "pr.hasWord": "Слово «{w}» использовано", "pr.noWord": "В предложении нет слова «{w}»",
      "pr.noIssues": "Ошибок не найдено", "pr.issues": "Найдено замечаний: {n}", "pr.corrected": "Исправленный вариант", "pr.checking": "Проверяем…",
      "pr.ownQ": "Предложение со словом «{w}»", "pr.suggest": "Вариант", "pr.lt": "Проверка: LanguageTool", "pr.ownOk": "Отличное предложение",
      "pr.c.spelling": "Орфография", "pr.c.punctuation": "Пунктуация", "pr.c.style": "Стиль", "pr.c.grammar": "Грамматика", "pr.noWords": "Словарь ещё не загружен",
    },
    kk: {
      "pr.titleA": "Күнделікті", "pr.titleB": "жаттығу", "pr.sub": "15 түрлі жаттығу. Тапсырмалар деңгейіңізге және бұрынғы қателеріңізге бейімделеді.",
      "pr.mixed": "Аралас жаттығу", "pr.back": "Жаттығуларға", "pr.none": "Бұл жаттығуға әзірге материал жоқ",
      "pr.diff": "Күрделілік: {lvl}", "pr.diffUp": "Дәлдік {acc}% — тапсырмалар сіздің деңгейіңізден ({me}) бір саты жоғары.", "pr.diffDown": "Дәлдік {acc}% — негізді бекіту үшін тапсырмалар бір саты жеңіл.",
      "pr.diffSame": "Сіздің деңгейіңіздегі ({me}) тапсырмалар және қате жіберілген сөздер.", "pr.acc": "Жауап дәлдігі: {acc}%",
      "pr.t.choose": "Аударманы таңдау", "pr.d.choose": "Төрт нұсқа, біреуі дұрыс", "pr.t.write": "Аударманы жазу", "pr.d.write": "Сөзді өзіңіз жазыңыз",
      "pr.t.order": "Сөйлем құрау", "pr.d.order": "Сөздерді ретімен қойыңыз", "pr.t.gap": "Сөзді қою", "pr.d.gap": "Мысалдағы бос орынды толтырыңыз",
      "pr.t.error": "Қатені табу", "pr.d.error": "Қай сөйлем қате", "pr.t.tense": "Шақты таңдау", "pr.d.tense": "Present, Past, Future және басқалары",
      "pr.t.match": "Жұптарды сәйкестендіру", "pr.d.match": "Сөз және аударма", "pr.t.picture": "Суреттен табу", "pr.d.picture": "Түстер, сандар, заттар",
      "pr.t.dictation": "Естігенді жазу", "pr.d.dictation": "Сөздер мен қысқа сөйлемдерді тыңдап жазу", "pr.t.translate": "Сөйлемді аудару", "pr.d.translate": "Ағылшыншадан және ағылшыншаға",
      "pr.t.dialog": "Диалогты аяқтау", "pr.d.dialog": "Келесі репликаны таңдаңыз", "pr.t.syn": "Синоним", "pr.d.syn": "Мағынасы ұқсас сөз",
      "pr.t.ant": "Антоним", "pr.d.ant": "Мағынасы қарама-қарсы сөз", "pr.t.fix": "Сөйлемді түзету", "pr.d.fix": "Қатесіз қайта жазыңыз",
      "pr.t.own": "Өз сөйлеміңізді құрау", "pr.d.own": "Грамматиканы онлайн тексеру",
      "pr.findWrong": "Қай сөйлемде қате бар?", "pr.fixHint": "Сөйлемді толық жазыңыз", "pr.nextLine": "Келесі репликаны таңдаңыз",
      "pr.writeSentence": "Естіген сөйлемді жазыңыз", "pr.whatPic": "Суретте не бейнеленген?", "pr.picK": "Суреттегі сөзді табыңыз", "pr.picLabel": "Сурет",
      "pr.ownTask": "Мына сөзбен сөйлем құраңыз", "pr.ownPh": "Ағылшынша сөйлем жазыңыз", "pr.otherWord": "Басқа сөз",
      "pr.short": "Кемінде үш сөзден тұратын сөйлем жазыңыз", "pr.hasWord": "«{w}» сөзі қолданылды", "pr.noWord": "Сөйлемде «{w}» сөзі жоқ",
      "pr.noIssues": "Қате табылмады", "pr.issues": "Ескертулер саны: {n}", "pr.corrected": "Түзетілген нұсқа", "pr.checking": "Тексерілуде…",
      "pr.ownQ": "«{w}» сөзімен сөйлем", "pr.suggest": "Нұсқа", "pr.lt": "Тексеру: LanguageTool", "pr.ownOk": "Тамаша сөйлем",
      "pr.c.spelling": "Емле", "pr.c.punctuation": "Тыныс белгілері", "pr.c.style": "Стиль", "pr.c.grammar": "Грамматика", "pr.noWords": "Сөздік әлі жүктелмеген",
    },
    en: {
      "pr.titleA": "Daily", "pr.titleB": "practice", "pr.sub": "15 exercise types that adapt to your level and past mistakes.",
      "pr.mixed": "Mixed practice", "pr.back": "Back to exercises", "pr.none": "No material for this exercise yet",
      "pr.diff": "Difficulty: {lvl}", "pr.diffUp": "Accuracy {acc}% — tasks one level above yours ({me}).", "pr.diffDown": "Accuracy {acc}% — tasks one level easier to build a solid base.",
      "pr.diffSame": "Tasks at your level ({me}) plus words you got wrong.", "pr.acc": "Answer accuracy: {acc}%",
      "pr.t.choose": "Choose the translation", "pr.d.choose": "Four options, one is right", "pr.t.write": "Write the translation", "pr.d.write": "Type the word yourself",
      "pr.t.order": "Build a sentence", "pr.d.order": "Put the words in order", "pr.t.gap": "Fill in the word", "pr.d.gap": "Complete the example",
      "pr.t.error": "Find the mistake", "pr.d.error": "Which sentence is wrong", "pr.t.tense": "Choose the tense", "pr.d.tense": "Present, past, future and more",
      "pr.t.match": "Match the pairs", "pr.d.match": "Word and translation", "pr.t.picture": "Guess from a picture", "pr.d.picture": "Colours, numbers, objects",
      "pr.t.dictation": "Write what you hear", "pr.d.dictation": "Words and short phrases by ear", "pr.t.translate": "Translate a sentence", "pr.d.translate": "From and into English",
      "pr.t.dialog": "Complete the dialogue", "pr.d.dialog": "Choose the next line", "pr.t.syn": "Synonym", "pr.d.syn": "A word with a similar meaning",
      "pr.t.ant": "Antonym", "pr.d.ant": "A word with the opposite meaning", "pr.t.fix": "Correct the sentence", "pr.d.fix": "Rewrite it without the mistake",
      "pr.t.own": "Write your own sentence", "pr.d.own": "Online grammar check",
      "pr.findWrong": "Which sentence has a mistake?", "pr.fixHint": "Write the whole sentence", "pr.nextLine": "Choose the next line",
      "pr.writeSentence": "Type the sentence you hear", "pr.whatPic": "What is in the picture?", "pr.picK": "Guess the word from the picture", "pr.picLabel": "Picture",
      "pr.ownTask": "Write a sentence with the word", "pr.ownPh": "Write a sentence in English", "pr.otherWord": "Another word",
      "pr.short": "Write at least three words", "pr.hasWord": "“{w}” is used", "pr.noWord": "The sentence doesn't use “{w}”",
      "pr.noIssues": "No mistakes found", "pr.issues": "Issues found: {n}", "pr.corrected": "Corrected version", "pr.checking": "Checking…",
      "pr.ownQ": "Sentence with “{w}”", "pr.suggest": "Suggestion", "pr.lt": "Checked by LanguageTool", "pr.ownOk": "Great sentence",
      "pr.c.spelling": "Spelling", "pr.c.punctuation": "Punctuation", "pr.c.style": "Style", "pr.c.grammar": "Grammar", "pr.noWords": "The dictionary is not loaded yet",
    },
  });

  const esc = (s) => PK.esc(s);
  const fg = (s) => String(s || "").split(/[,;]/)[0].trim();
  const reEsc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const kindText = (it) => (it && it.kind && typeof it.kind === "object" ? [it.kind.ru, it.kind.kk, it.kind.en].join(" ") : String((it && it.kind) || ""));
  const wordCount = (s) => String(s || "").trim().split(/\s+/).filter(Boolean).length;

  const TYPES = [
    { id: "choose", icon: "list-checks" }, { id: "write", icon: "keyboard" }, { id: "order", icon: "blocks" }, { id: "gap", icon: "text-cursor-input" },
    { id: "error", icon: "triangle-alert" }, { id: "tense", icon: "history" }, { id: "match", icon: "shuffle" }, { id: "picture", icon: "image" },
    { id: "dictation", icon: "headphones" }, { id: "translate", icon: "languages" }, { id: "dialog", icon: "messages-square" }, { id: "syn", icon: "scale" },
    { id: "ant", icon: "repeat" }, { id: "fix", icon: "square-pen" }, { id: "own", icon: "pen-line" },
  ];

  /* ---------- adaptive difficulty ---------- */
  function difficulty() {
    const me = PK.me();
    const li = PK.levelIdx(me ? me.level : "A0");
    const p = PK.P();
    const total = Object.values(p.stats || {}).reduce((s, x) => s + (x.total || 0), 0);
    const acc = PK.accuracy();
    let delta = 0;
    if (total >= 20) delta = acc >= 85 ? 1 : acc < 60 ? -1 : 0;
    const target = PK.clamp(li + delta, 0, PK.LEVEL_IDS.length - 1);
    if (target === li) delta = 0;
    return { li, target, delta, acc, total, me: PK.LEVEL_IDS[li], lvl: PK.LEVEL_IDS[target] };
  }

  PK.page("practice", {
    render(el, params) {
      let D = difficulty();
      const levelOk = (lvl) => { if (!lvl) return true; const i = PK.levelIdx(lvl); return i >= D.target - 2 && i <= D.target + 1; };
      const byLevel = (list, min) => { const f = list.filter((x) => levelOk(x._lvl)); return f.length >= (min || 4) ? f : list; };

      /* ---------- material ---------- */
      function words(n) {
        const all = PK.words || [];
        if (!all.length) return [];
        if (D.delta === 0 && PK.adaptiveWords) { const a = PK.adaptiveWords(n); if (a.length >= Math.min(n, 4)) return a; }
        const p = PK.P();
        const near = all.filter((w) => Math.abs(PK.levelIdx(w.lvl) - D.target) <= 1);
        const weak = near.filter((w) => { const s = p.words[PK.wordKey(w)]; return s && s.bad > s.ok; });
        const mk = (p.mistakes || []).filter((m) => !m.fixed && m.wordKey).map((m) => PK.findWord(m.wordKey)).filter((w) => w && w.en && w.lvl);
        const out = [...PK.sample(mk, Math.ceil(n / 4)), ...PK.sample(weak, Math.ceil(n / 4)), ...PK.sample(near.length ? near : all, n)];
        return out.filter((w, i, a) => a.indexOf(w) === i).slice(0, n);
      }
      function topicTasks() {
        return (PK.topics || []).flatMap((t) => (t.tasks || []).map((x) => Object.assign({}, x, { _lvl: t.level })));
      }
      function grammarTasks() {
        return (PK.grammar || []).flatMap((g) => [...(g.tasks || []), ...(g.test || [])].map((x) => Object.assign({ skill: "grammar", cat: "grammar" }, x, { _lvl: g.level })));
      }
      function allTasks() { return [...topicTasks(), ...grammarTasks()].filter((x) => x && x.type && x.q != null); }
      function tasksOf(re, type) { return byLevel(allTasks().filter((x) => re.test(kindText(x)) && (!type || x.type === type)), 3); }
      function examples() {
        const out = [];
        (PK.topics || []).forEach((t) => (t.examples || []).forEach((e) => e && e.en && out.push(Object.assign({ _lvl: t.level }, e))));
        (PK.grammar || []).forEach((g) => (g.examples || []).forEach((e) => e && e.en && out.push(Object.assign({ _lvl: g.level }, e))));
        return byLevel(out, 6);
      }
      function grammarMistakes() {
        return byLevel((PK.grammar || []).flatMap((g) => (g.mistakes || []).filter((m) => m && m.wrong && m.right).map((m) => Object.assign({ _lvl: g.level, _g: g }, m))), 3);
      }
      const gSkill = (x, skill) => Object.assign({ skill: skill || "grammar", cat: (skill || "grammar") === "grammar" ? "grammar" : undefined }, x);

      const GEN = {
        choose: (n) => PK.wordItems(words(n), n, ["en-ru", "ru-en", "en-kk", "kk-en"]),
        write: (n) => PK.wordItems(words(n), n, ["write-en", "write-ru"]),
        order(n) {
          const fromTasks = tasksOf(/.*/, "order").map((x) => gSkill(x));
          const fromEx = examples().filter((e) => { const c = wordCount(e.en); return c >= 3 && c <= 10; })
            .map((e) => ({ type: "order", kind: PK.t("ex.k.order"), q: esc(PK.T(e) || e.en), answer: e.en, skill: "grammar", cat: "grammar" }));
          return PK.sample([...PK.sample(fromTasks, Math.ceil(n / 2)), ...PK.sample(fromEx, n)], n);
        },
        gap(n) {
          const ws = words(n * 4).filter((w) => w.ex && w.en && /^[a-z' -]+$/i.test(w.en) && new RegExp("\\b" + reEsc(w.en) + "\\b", "i").test(w.ex));
          const pool = PK.words || [];
          const own = ws.slice(0, n).map((w) => {
            const opts = PK.sample(pool.filter((x) => x.en !== w.en && x.pos === w.pos && x.en.indexOf(" ") < 0), 3).map((x) => x.en);
            while (opts.length < 3) { const r = PK.pick(pool); if (!r || pool.length < 4) break; if (r.en !== w.en && !opts.includes(r.en)) opts.push(r.en); }
            return { type: "choice", kind: PK.t("ex.k.gap"), q: esc(w.ex.replace(new RegExp("\\b" + reEsc(w.en) + "\\b", "i"), "_____")), options: PK.shuffle([w.en, ...opts]), answer: w.en, wordKey: PK.wordKey(w), explain: `<b>${esc(w.en)}</b> — ${esc(PK.lang === "kk" && w.kk ? w.kk : w.ru)}`, example: w.ex, skill: "vocabulary", cat: "words" };
          });
          const tk = tasksOf(/пропуск|встав|бос орын|gap|fill/i).map((x) => gSkill(x));
          return PK.sample([...own, ...PK.sample(tk, Math.ceil(n / 2))], n);
        },
        error(n) {
          const tk = tasksOf(/ошибк|қате|mistake|error/i, "choice").map((x) => gSkill(x));
          const exs = examples();
          const own = grammarMistakes().map((m) => {
            const goods = PK.sample(((m._g && m._g.examples) || []).concat(exs).map((e) => e.en).filter((s) => s && s !== m.wrong && s !== m.right), 3);
            if (goods.length < 2) return null;
            return { type: "choice", kind: PK.t("ex.k.error"), q: esc(PK.t("pr.findWrong")) + `<div class="small muted mt8">${esc(m._g && m._g.title ? PK.L(m._g.title, true) : "")}</div>`, options: PK.shuffle([m.wrong, ...goods]), answer: m.wrong, explain: `<b>${esc(m.right)}</b> — ${esc(PK.T(m))}`, skill: "grammar", cat: "grammar" };
          }).filter(Boolean);
          return PK.sample([...PK.sample(own, n), ...PK.sample(tk, n)], n);
        },
        tense(n) {
          const tk = tasksOf(/врем|шақ|tense/i).map((x) => gSkill(x));
          const tenses = PK.tenses || [];
          const own = tenses.length >= 4 ? tenses.filter((t) => t.ex && t.ex.en && t.name).map((t) => ({
            type: "choice", kind: PK.t("ex.k.tense"), q: esc(t.ex.en), options: PK.shuffle([t.name, ...PK.sample(tenses.filter((x) => x.name !== t.name), 3).map((x) => x.name)]), answer: t.name,
            explain: `<b>${esc(t.name)}</b> · ${esc(t.formula || "")} — ${esc(PK.T(t.use))}${t.markers ? `<br><span class="muted">${esc(t.markers)}</span>` : ""}`, example: t.ex.en, skill: "grammar", cat: "grammar",
          })) : [];
          return PK.sample([...PK.sample(tk, Math.ceil(n / 2)), ...PK.sample(own, n)], n);
        },
        match(n) {
          const ws = words(n * 5).filter((w) => w.en && (w.ru || w.kk));
          const out = [];
          for (let i = 0; i + 5 <= ws.length && out.length < Math.ceil(n / 2); i += 5) {
            const seen = new Set();
            const pairs = ws.slice(i, i + 5).map((w) => [w.en, fg(PK.lang === "kk" && w.kk ? w.kk : w.ru || w.kk)]).filter((p) => p[1] && !seen.has(p[1]) && seen.add(p[1]));
            if (pairs.length >= 3) out.push({ type: "match", kind: PK.t("ex.k.match"), q: esc(PK.t("ex.k.match")), pairs, skill: "vocabulary", cat: "words" });
          }
          const tk = tasksOf(/.*/, "match");
          return [...out, ...PK.sample(tk, 2)].slice(0, Math.max(1, Math.ceil(n / 2)));
        },
        picture(n) {
          if (!PK.wordPicture) return [];
          const pool = (PK.words || []).filter((w) => PK.wordPicture(w));
          const near = byLevel(pool.map((w) => Object.assign({ _w: w, _lvl: w.lvl })), 4).map((x) => x._w);
          return PK.sample(near, n).map((w) => {
            const pic = PK.wordPicture(w, 120);
            const others = PK.sample(pool.filter((x) => x.en !== w.en && PK.wordPicture(x).id !== pic.id), 3).map((x) => x.en);
            if (others.length < 2) return null;
            const tr = fg(PK.lang === "kk" && w.kk ? w.kk : w.ru);
            return { type: "choice", kind: PK.t("pr.picK"), q: `<div class="center" style="padding:8px 0">${pic.html}</div><div class="small muted center">${esc(PK.t("pr.whatPic"))}</div><span class="sr-only">${esc(PK.t("pr.picLabel"))}: ${esc(tr)}</span>`, options: PK.shuffle([w.en, ...others]), answer: w.en, wordKey: PK.wordKey(w), explain: `<b>${esc(w.en)}</b> — ${esc(tr)}`, skill: "vocabulary", cat: "words" };
          }).filter(Boolean);
        },
        dictation(n) {
          const wi = PK.wordItems(words(Math.ceil(n / 2) + 1), Math.ceil(n / 2), ["audio"]);
          const ss = examples().filter((e) => { const c = wordCount(e.en); return c >= 2 && c <= 7; }).map((e) => ({
            type: "input", kind: PK.t("ex.k.audio"), q: esc(PK.t("pr.writeSentence")), say: e.en, answer: [e.en], explain: esc(PK.T(e)), skill: "listening", cat: "listening", noSayAfter: true,
          }));
          return PK.shuffle([...wi, ...PK.sample(ss, n - wi.length)]).slice(0, n);
        },
        translate(n) {
          const exs = examples().filter((e) => PK.T(e));
          if (exs.length < 4) return [];
          return PK.sample(exs, n).map((e, i) => {
            const tr = PK.T(e);
            if (i % 3 === 2 && wordCount(e.en) <= 6) return { type: "input", kind: PK.t("ex.k.translate"), q: esc(tr), answer: [e.en], hint: PK.t("ex.firstLetter") + ": " + e.en[0] + "…", explain: esc(e.en), skill: "translation", cat: "translation" };
            const opts = PK.sample(exs.filter((x) => x !== e && PK.T(x) !== tr), 3).map((x) => PK.T(x));
            return { type: "choice", kind: PK.t("ex.k.translate"), q: esc(e.en), say: e.en, noSayAfter: true, options: PK.shuffle([tr, ...opts]), answer: tr, skill: "translation", cat: "translation" };
          });
        },
        dialog(n) {
          const ds = byLevel((PK.topics || []).filter((t) => Array.isArray(t.dialog) && t.dialog.length >= 2).map((t) => ({ _lvl: t.level, d: t.dialog.filter((l) => l && l.en) })), 2).filter((x) => x.d.length >= 2);
          const allLines = (PK.topics || []).flatMap((t) => (t.dialog || []).filter((l) => l && l.en));
          if (!ds.length || allLines.length < 4) return [];
          const out = [];
          let guard = 0;
          while (out.length < n && guard++ < n * 4) {
            const x = PK.pick(ds); const i = 1 + Math.floor(Math.random() * (x.d.length - 1));
            const line = x.d[i];
            const ctx = x.d.slice(Math.max(0, i - 2), i).map((l) => `<div class="small" style="font-family:var(--font-ui);font-weight:500"><b>${esc(l.s || "")}${l.s ? ":" : ""}</b> ${esc(l.en)}</div>`).join("");
            const opts = PK.sample(allLines.filter((l) => l.en !== line.en && !x.d.includes(l)), 3).map((l) => l.en);
            if (opts.length < 3) continue;
            out.push({ type: "choice", kind: PK.t("ex.k.dialog"), q: `<div class="stack" style="gap:6px">${ctx}</div><div class="small muted mt8" style="font-family:var(--font-ui)">${esc(PK.t("pr.nextLine"))} (${esc(line.s || "")})</div>`, options: PK.shuffle([line.en, ...opts]), answer: line.en, explain: esc(PK.T(line)), example: line.en, skill: "speaking", cat: "words" });
          }
          return out;
        },
        syn(n) {
          let ws = words(n * 4).filter((w) => w.syn && w.syn.length);
          if (ws.length < n) ws = ws.concat(PK.sample((PK.words || []).filter((w) => w.syn && w.syn.length && !ws.includes(w)), n - ws.length));
          return PK.wordItems(ws, n, ["syn"]);
        },
        ant(n) {
          let ws = words(n * 4).filter((w) => w.ant && w.ant.length);
          if (ws.length < n) ws = ws.concat(PK.sample((PK.words || []).filter((w) => w.ant && w.ant.length && !ws.includes(w)), n - ws.length));
          return PK.wordItems(ws, n, ["ant"]);
        },
        fix(n) {
          const own = grammarMistakes().map((m) => ({ type: "input", kind: PK.t("ex.k.fix"), q: esc(m.wrong), answer: [m.right], hint: PK.t("pr.fixHint"), explain: esc(PK.T(m)), skill: "grammar", cat: "grammar", typos: true }));
          const tk = tasksOf(/исправ|түзет|correct|fix/i, "input").map((x) => gSkill(x));
          return PK.sample([...PK.sample(own, n), ...PK.sample(tk, n)], n);
        },
      };

      /* ---------- UI ---------- */
      function diffLine() {
        D = difficulty();
        const txt = D.delta > 0 ? PK.t("pr.diffUp", { acc: D.acc, me: D.me }) : D.delta < 0 ? PK.t("pr.diffDown", { acc: D.acc }) : PK.t("pr.diffSame", { me: D.me });
        return `<div class="card soft mb16"><div class="row nowrap">${PK.icon("gauge")}<div class="grow"><b>${esc(PK.t("pr.diff", { lvl: D.lvl }))}</b> <span class="lvl">${esc(D.lvl)}</span><div class="small soft-text">${esc(txt)}${D.total ? " · " + esc(PK.t("pr.acc", { acc: D.acc })) : ""}</div></div></div></div>`;
      }
      const headHtml = (sub) => `<div class="page-head"><div><h1>${esc(PK.t("pr.titleA"))} <span class="hl">${esc(PK.t("pr.titleB"))}</span></h1><p>${esc(sub || PK.t("pr.sub"))}</p></div>
        <div class="actions">${sub ? `<button class="btn" data-back>${PK.icon("arrow-left")}${esc(PK.t("pr.back"))}</button>` : `<button class="btn btn-primary" data-mixed>${PK.icon("shuffle")}${esc(PK.t("pr.mixed"))}</button>`}</div></div>`;

      function drawGrid() {
        el.innerHTML = `${headHtml()}${diffLine()}
          ${!(PK.words || []).length ? `<div class="callout warn mb16">${PK.icon("triangle-alert")}<div>${esc(PK.t("pr.noWords"))}</div></div>` : ""}
          <div class="grid gauto-sm" data-grid>
            ${TYPES.map((t, i) => `<button class="card link" data-type="${t.id}" style="text-align:left;font:inherit">
              <div class="row nowrap" style="align-items:flex-start"><span class="badge pink num">${i + 1}</span><span class="grow"></span>${PK.icon(t.icon)}</div>
              <h3 class="mt12" style="font-size:16px">${esc(PK.t("pr.t." + t.id))}</h3><p class="small soft-text mt8" style="margin-bottom:0">${esc(PK.t("pr.d." + t.id))}</p></button>`).join("")}
          </div>`;
        PK.icons(el);
        el.querySelector("[data-mixed]").onclick = runMixed;
        el.querySelector("[data-grid]").onclick = (e) => { const b = e.target.closest("[data-type]"); if (b) run(b.dataset.type); };
      }

      function exView(title) {
        el.innerHTML = `${headHtml(title)}<div data-ex></div>`;
        PK.icons(el);
        el.querySelector("[data-back]").onclick = drawGrid;
        window.scrollTo(0, 0);
        return el.querySelector("[data-ex]");
      }

      function run(id) {
        if (id === "own") return drawOwn();
        let items = [];
        try { items = (GEN[id] ? GEN[id](8) : []).filter(Boolean); } catch (err) { console.error(err); items = []; }
        if (!items.length) { PK.toast(PK.t("pr.none"), "info"); return; }
        const t = TYPES.find((x) => x.id === id);
        const skill = items[0].skill || "vocabulary";
        PK.exercise(exView(PK.t("pr.t." + id)), items, { skill, xp: 10, title: "", next: () => run(id), nextLabel: PK.t("ex.again") + " · " + PK.t("pr.t." + t.id) });
      }

      function runMixed() {
        const ids = PK.shuffle(TYPES.map((t) => t.id).filter((x) => x !== "own"));
        let items = [];
        for (const id of ids) {
          if (items.length >= 10) break;
          try { items = items.concat((GEN[id](2) || []).filter(Boolean).slice(0, 2)); } catch (err) { console.error(err); }
        }
        items = PK.shuffle(items).slice(0, 10);
        if (!items.length) { PK.toast(PK.t("pr.none"), "info"); return; }
        PK.exercise(exView(PK.t("pr.mixed")), items, { skill: "vocabulary", xp: 10, next: runMixed, nextLabel: PK.t("pr.mixed") });
      }

      /* ---------- write your own sentence ---------- */
      function usesWord(text, w) {
        const t = PK.norm(text); const target = PK.norm(w.en);
        if (!target) return false;
        if (target.indexOf(" ") >= 0) return (" " + t + " ").includes(" " + target + " ") || t.includes(target);
        const tokens = t.split(" ");
        const forms = String(w.forms || "").split(/[–—\-,/\s]+/).map((x) => PK.norm(x)).filter((x) => x.length > 1);
        const stem = target.length > 4 ? target.replace(/(e|y)$/, "") : target;
        return tokens.some((tk) => tk === target || forms.includes(tk) || (stem.length >= 3 && tk.startsWith(stem) && tk.length - stem.length <= 4));
      }

      function drawOwn() {
        const box = exView(PK.t("pr.t.own"));
        let w = null, rewarded = false;
        const pickWord = () => { const list = words(12).filter((x) => x.en && x.pos !== "phrase" && x.pos !== "idiom"); return PK.pick(list.length ? list : words(12)); };
        function show() {
          w = pickWord(); rewarded = false;
          if (!w) { box.innerHTML = `<div class="card"><div class="empty">${PK.icon("book-a")}<p>${esc(PK.t("pr.noWords"))}</p></div></div>`; PK.icons(box); return; }
          box.innerHTML = `<div class="ex"><div class="card">
            <div class="ex-kind">${esc(PK.t("pr.ownTask"))}</div>
            <div class="row nowrap mt8"><div class="grow"><div class="word-en" style="font-size:26px">${esc(w.en)}</div><div class="ipa">${esc(w.ipa || "")}${w.ru || w.kk ? ` · <span class="soft-text">${esc(fg(PK.lang === "kk" && w.kk ? w.kk : w.ru))}</span>` : ""}</div></div>${PK.sayBtn(w.en, "en-US")}</div>
            ${w.ex ? `<p class="small muted mt8">${esc(PK.t("ex.example"))}: ${esc(w.ex)}</p>` : ""}
            <label class="sr-only" for="pr-own">${esc(PK.t("pr.ownPh"))}</label>
            <textarea class="textarea mt12" id="pr-own" data-text placeholder="${PK.attr(PK.t("pr.ownPh"))}" spellcheck="false" maxlength="600"></textarea>
            <div class="ex-actions"><button class="btn" data-other>${PK.icon("refresh-cw")}${esc(PK.t("pr.otherWord"))}</button><button class="btn btn-primary" data-check>${PK.icon("spell-check")}${esc(PK.t("ex.check"))}</button></div>
            <div data-out></div></div></div>`;
          PK.icons(box);
          box.querySelector("[data-other]").onclick = show;
          box.querySelector("[data-check]").onclick = check;
          setTimeout(() => { const ta = box.querySelector("[data-text]"); if (ta) ta.focus({ preventScroll: true }); }, 50);
        }
        async function check() {
          const ta = box.querySelector("[data-text]"), out = box.querySelector("[data-out]"), btn = box.querySelector("[data-check]");
          const text = ta.value.trim();
          if (wordCount(text) < 3) { PK.toast(PK.t("pr.short"), "info"); return; }
          const has = usesWord(text, w);
          const word = w;
          btn.disabled = true;
          out.innerHTML = `<p class="small muted mt12">${esc(PK.t("pr.checking"))}</p>`;
          let matches = null;
          try { matches = await PK.api.check(text); } catch (e) { matches = null; }
          if (!document.body.contains(out) || word !== w) return;
          btn.disabled = false;
          const wordLine = `<p class="row" style="gap:8px">${PK.icon(has ? "circle-check" : "circle-x")}<b>${esc(has ? PK.t("pr.hasWord", { w: w.en }) : PK.t("pr.noWord", { w: w.en }))}</b></p>`;
          if (matches === null) {
            out.innerHTML = `<div class="feedback ${has ? "ok" : "bad"}">${wordLine}</div><div class="callout warn mt12">${PK.icon("triangle-alert")}<div>${esc(PK.t("ui.offline"))}</div></div>`;
            PK.icons(out); return;
          }
          const serious = matches.filter((m) => { const c = PK.api.category(m); return c === "spelling" || c === "grammar"; });
          const ok = has && !serious.length;
          const fixed = matches.length ? PK.api.applyFixes(text, matches) : text;
          const list = matches.map((m) => {
            const frag = text.substr(m.offset, m.length);
            const sug = (m.replacements || []).slice(0, 3).map((r) => r.value).filter(Boolean);
            return `<li class="mt8"><span class="badge ${PK.api.category(m) === "style" ? "" : "bad"}">${esc(PK.t("pr.c." + PK.api.category(m)))}</span> ${frag ? `<s>${esc(frag)}</s>` : ""}${sug.length ? ` → <b>${esc(sug.join(" / "))}</b>` : ""}<div class="small soft-text">${esc(m.message || "")}</div></li>`;
          }).join("");
          out.innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">
            <h4>${PK.icon(ok ? "circle-check" : "circle-x")}${esc(ok ? PK.t("pr.ownOk") : matches.length ? PK.t("pr.issues", { n: matches.length }) : PK.t("ex.wrong"))}</h4>
            ${wordLine}
            ${matches.length ? `<ul style="margin:4px 0 0;padding-left:18px">${list}</ul><p class="mt12"><span class="muted">${esc(PK.t("pr.corrected"))}:</span> <b>${esc(fixed)}</b></p>` : `<p>${esc(PK.t("pr.noIssues"))}</p>`}
            <p class="tiny muted mt8">${esc(PK.t("pr.lt"))}</p></div>`;
          PK.icons(out);
          const q = PK.t("pr.ownQ", { w: w.en });
          PK.answer("writing", ok, ok ? { q } : { cat: serious.length ? "grammar" : "words", q, given: text, correct: serious.length ? fixed : w.ex || w.en, explain: has ? "" : PK.t("pr.noWord", { w: w.en }), wordKey: PK.wordKey(w) });
          if (ok && !rewarded) { rewarded = true; PK.award(8, "writing"); }
        }
        show();
      }

      const p0 = params && params[0];
      if (p0 && (GEN[p0] || p0 === "own")) { drawGrid(); run(p0); }
      else if (p0 === "mixed") { drawGrid(); runMixed(); }
      else drawGrid();
      return () => {};
    },
  });
})();
