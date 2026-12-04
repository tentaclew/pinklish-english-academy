/* Pinklish — sight reading ("Чтение глазами"): flash words, fast guessing, reading without
   transcription, flash sentences, and texts (stories, articles, academic) with clickable words. */
(function () {
  "use strict";
  PK.addStrings({
    ru: {
      "eyes.title": "Чтение", "eyes.titleHl": "глазами",
      "eyes.lead": "Тренируйте быстрое узнавание слов и фраз, читайте тексты своего уровня и проверяйте понимание.",
      "eyes.m.flash": "Вспышка слов", "eyes.m.guess": "Быстрое угадывание", "eyes.m.notr": "Без транскрипции", "eyes.m.sentences": "Предложения",
      "eyes.m.story": "Короткие истории", "eyes.m.article": "Статьи", "eyes.m.academic": "Академические тексты",
      "eyes.exposure": "Время показа", "eyes.sec": "с", "eyes.answerMode": "Ответ", "eyes.choice": "Выбор перевода", "eyes.self": "Самопроверка",
      "eyes.flashLead": "Слово появится на короткое время. Запомните его и затем вспомните перевод.",
      "eyes.guessLead": "Выберите перевод, пока не закончилось время. Чем быстрее, тем лучше.",
      "eyes.notrLead": "Прочитайте слово вслух без подсказки, затем проверьте произношение.",
      "eyes.sentLead": "Предложение появится на короткое время. Затем выберите его перевод.",
      "eyes.timePer": "Время на слово", "eyes.recall": "Вспомните перевод", "eyes.showTr": "Показать перевод", "eyes.knew": "Знала", "eyes.didntKnow": "Не знала",
      "eyes.checkPron": "Проверить произношение", "eyes.readOk": "Прочитала верно", "eyes.readBad": "Ошиблась",
      "eyes.timeout": "Время вышло", "eyes.again": "Ещё раунд", "eyes.missed": "Слова для повторения", "eyes.noMissed": "Ошибок нет. Отличная скорость чтения.",
      "eyes.streak": "Серия", "eyes.chooseTrSent": "Выберите перевод предложения",
      "eyes.allLevels": "Все уровни", "eyes.noTexts": "Тексты для этого раздела пока не загружены.", "eyes.noWords": "Словарь ещё не загружен.",
      "eyes.minRead": "мин чтения", "eyes.readDone": "Я прочитала", "eyes.listenText": "Прослушать текст", "eyes.stop": "Стоп",
      "eyes.clickHint": "Нажмите на любое слово, чтобы увидеть перевод, транскрипцию и сохранить его.",
      "eyes.time": "Время чтения", "eyes.wpm": "Скорость", "eyes.wpmUnit": "слов/мин", "eyes.questions": "Вопросы на понимание",
      "eyes.translation": "Перевод текста", "eyes.hideTr": "Скрыть перевод", "eyes.back": "К списку текстов", "eyes.done": "Прочитано",
      "eyes.lookup": "Перевод слова", "eyes.autoTr": "Машинный перевод (MyMemory). Слова нет в словаре платформы.", "eyes.saveMy": "В мой словарь",
      "eyes.savedToast": "Слово добавлено в «Мой словарь»", "eyes.alreadySaved": "Уже в словаре", "eyes.sentTexts": "Тексты из предложений",
    },
    kk: {
      "eyes.title": "Көзбен", "eyes.titleHl": "оқу",
      "eyes.lead": "Сөздер мен тіркестерді жылдам тануды жаттықтырыңыз, деңгейіңізге сай мәтін оқып, түсінуіңізді тексеріңіз.",
      "eyes.m.flash": "Сөз жарқылы", "eyes.m.guess": "Жылдам табу", "eyes.m.notr": "Транскрипциясыз", "eyes.m.sentences": "Сөйлемдер",
      "eyes.m.story": "Қысқа әңгімелер", "eyes.m.article": "Мақалалар", "eyes.m.academic": "Академиялық мәтіндер",
      "eyes.exposure": "Көрсету уақыты", "eyes.sec": "с", "eyes.answerMode": "Жауап", "eyes.choice": "Аударманы таңдау", "eyes.self": "Өзін-өзі тексеру",
      "eyes.flashLead": "Сөз қысқа уақытқа пайда болады. Оны есте сақтап, аудармасын еске түсіріңіз.",
      "eyes.guessLead": "Уақыт біткенше аударманы таңдаңыз. Неғұрлым жылдам болса, соғұрлым жақсы.",
      "eyes.notrLead": "Сөзді көмексіз дауыстап оқыңыз, содан кейін айтылуын тексеріңіз.",
      "eyes.sentLead": "Сөйлем қысқа уақытқа пайда болады. Содан кейін оның аудармасын таңдаңыз.",
      "eyes.timePer": "Бір сөзге уақыт", "eyes.recall": "Аудармасын еске түсіріңіз", "eyes.showTr": "Аударманы көрсету", "eyes.knew": "Білдім", "eyes.didntKnow": "Білмедім",
      "eyes.checkPron": "Айтылуын тексеру", "eyes.readOk": "Дұрыс оқыдым", "eyes.readBad": "Қателестім",
      "eyes.timeout": "Уақыт бітті", "eyes.again": "Тағы бір раунд", "eyes.missed": "Қайталауға арналған сөздер", "eyes.noMissed": "Қате жоқ. Оқу жылдамдығыңыз керемет.",
      "eyes.streak": "Қатар", "eyes.chooseTrSent": "Сөйлемнің аудармасын таңдаңыз",
      "eyes.allLevels": "Барлық деңгей", "eyes.noTexts": "Бұл бөлімге арналған мәтіндер әлі жүктелмеген.", "eyes.noWords": "Сөздік әлі жүктелмеген.",
      "eyes.minRead": "мин оқу", "eyes.readDone": "Оқып шықтым", "eyes.listenText": "Мәтінді тыңдау", "eyes.stop": "Тоқтату",
      "eyes.clickHint": "Аудармасын, транскрипциясын көру және сақтау үшін кез келген сөзді басыңыз.",
      "eyes.time": "Оқу уақыты", "eyes.wpm": "Жылдамдық", "eyes.wpmUnit": "сөз/мин", "eyes.questions": "Түсінуге арналған сұрақтар",
      "eyes.translation": "Мәтін аудармасы", "eyes.hideTr": "Аударманы жасыру", "eyes.back": "Мәтіндер тізіміне", "eyes.done": "Оқылды",
      "eyes.lookup": "Сөз аудармасы", "eyes.autoTr": "Машиналық аударма (MyMemory). Бұл сөз платформа сөздігінде жоқ.", "eyes.saveMy": "Сөздігіме",
      "eyes.savedToast": "Сөз «Менің сөздігіме» қосылды", "eyes.alreadySaved": "Сөздікте бар", "eyes.sentTexts": "Сөйлемдерден тұратын мәтіндер",
    },
    en: {
      "eyes.title": "Sight", "eyes.titleHl": "reading",
      "eyes.lead": "Train fast recognition of words and phrases, read texts at your level and check your understanding.",
      "eyes.m.flash": "Flash words", "eyes.m.guess": "Fast guessing", "eyes.m.notr": "No transcription", "eyes.m.sentences": "Sentences",
      "eyes.m.story": "Short stories", "eyes.m.article": "Articles", "eyes.m.academic": "Academic texts",
      "eyes.exposure": "Exposure time", "eyes.sec": "s", "eyes.answerMode": "Answer", "eyes.choice": "Choose translation", "eyes.self": "Self-check",
      "eyes.flashLead": "A word appears for a moment. Remember it, then recall the translation.",
      "eyes.guessLead": "Pick the translation before time runs out. The faster, the better.",
      "eyes.notrLead": "Read the word aloud without help, then check the pronunciation.",
      "eyes.sentLead": "A sentence appears for a moment. Then choose its translation.",
      "eyes.timePer": "Time per word", "eyes.recall": "Recall the translation", "eyes.showTr": "Show translation", "eyes.knew": "I knew it", "eyes.didntKnow": "I didn't",
      "eyes.checkPron": "Check pronunciation", "eyes.readOk": "Read correctly", "eyes.readBad": "Made a mistake",
      "eyes.timeout": "Time's up", "eyes.again": "Another round", "eyes.missed": "Words to review", "eyes.noMissed": "No mistakes. Great reading speed.",
      "eyes.streak": "Streak", "eyes.chooseTrSent": "Choose the translation",
      "eyes.allLevels": "All levels", "eyes.noTexts": "Texts for this section aren't loaded yet.", "eyes.noWords": "The dictionary isn't loaded yet.",
      "eyes.minRead": "min read", "eyes.readDone": "I've read it", "eyes.listenText": "Listen to the text", "eyes.stop": "Stop",
      "eyes.clickHint": "Tap any word to see its translation and transcription and to save it.",
      "eyes.time": "Reading time", "eyes.wpm": "Speed", "eyes.wpmUnit": "wpm", "eyes.questions": "Comprehension questions",
      "eyes.translation": "Translation", "eyes.hideTr": "Hide translation", "eyes.back": "Back to texts", "eyes.done": "Read",
      "eyes.lookup": "Word translation", "eyes.autoTr": "Machine translation (MyMemory). This word isn't in the platform dictionary.", "eyes.saveMy": "Save word",
      "eyes.savedToast": "Added to My dictionary", "eyes.alreadySaved": "Already saved", "eyes.sentTexts": "Sentence sets",
    },
  });

  const t = PK.t, esc = PK.esc, attr = PK.attr, ic = PK.icon;
  const MODES = ["flash", "guess", "notr", "sentences", "story", "article", "academic"];
  const gloss = (w) => String((w && (PK.lang === "kk" && w.kk ? w.kk : w.ru)) || "").split(/[,;]/)[0].trim();

  /** lemma-ish candidates for an inflected English word */
  function lemmas(raw) {
    const w = String(raw || "").toLowerCase().replace(/[’‘]/g, "'").replace(/'s$/, "").replace(/s'$/, "s");
    const c = [w];
    const add = (x) => { if (x && x.length > 1 && !c.includes(x)) c.push(x); };
    if (/ies$/.test(w)) add(w.slice(0, -3) + "y");
    if (/es$/.test(w)) add(w.slice(0, -2));
    if (/s$/.test(w) && !/ss$/.test(w)) add(w.slice(0, -1));
    if (/ied$/.test(w)) add(w.slice(0, -3) + "y");
    if (/ed$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -1)); if (/(.)\1ed$/.test(w)) add(w.slice(0, -3)); }
    if (/ing$/.test(w)) { const b = w.slice(0, -3); add(b); add(b + "e"); if (/(.)\1$/.test(b)) add(b.slice(0, -1)); if (/y$/.test(b)) add(b.slice(0, -1) + "ie"); }
    if (/ly$/.test(w)) add(w.slice(0, -2));
    return c;
  }
  function lookup(raw) {
    const c = lemmas(raw);
    for (const x of c) { const w = PK.findWord(x); if (w) return w; }
    return PK.P().custom.find((x) => x.en && c.includes(String(x.en).toLowerCase())) || null;
  }
  /** wrap every English word in <span class="w"> (text is escaped) */
  function wrapWords(text) {
    return String(text || "").split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/).map((p, i) => (i % 2 ? `<span class="w" data-w="${attr(p)}">${esc(p)}</span>` : esc(p))).join("");
  }
  /** word popover: dictionary card, or machine translation for unknown words */
  function wordPopup(raw) {
    const w = lookup(raw);
    if (w) { PK.wordModal(w); return; }
    const to = PK.lang === "kk" ? "kk" : "ru";
    const en = String(raw).toLowerCase();
    PK.modal({
      title: t("eyes.lookup"),
      body: `<div class="row nowrap"><div class="grow"><div class="word-en" style="font-size:26px">${esc(en)}</div></div>${PK.sayBtn(en, "en-US")}<button class="say" data-say="${attr(en)}" data-lang="en-GB" title="UK">${ic("audio-lines")}</button></div>
        <div class="card soft mt16" data-tr><span class="muted">${esc(t("ui.loading"))}</span></div>
        <p class="tiny muted mt8">${esc(t("eyes.autoTr"))}</p><div class="mt16" data-save-slot></div>`,
      onOpen(m) {
        PK.api.translate(en, "en", to).then((r) => {
          if (!document.body.contains(m)) return;
          const tr = (r && r.text) || "";
          m.querySelector("[data-tr]").innerHTML = `<b>${esc(tr)}</b>${r.alternatives && r.alternatives.length ? `<div class="small soft-text mt8">${esc(r.alternatives.slice(0, 3).join(" · "))}</div>` : ""}`;
          const slot = m.querySelector("[data-save-slot]");
          slot.innerHTML = `<button class="btn btn-soft btn-sm">${ic("bookmark-plus")}<span>${esc(t("eyes.saveMy"))}</span></button>`;
          PK.icons(slot);
          slot.querySelector("button").onclick = (e) => {
            if (PK.P().custom.some((c) => String(c.en).toLowerCase() === en)) { PK.toast(t("eyes.alreadySaved"), "bookmark-check"); return; }
            PK.addCustomWord({ en, ru: to === "ru" ? tr : "", kk: to === "kk" ? tr : "" });
            PK.toast(t("eyes.savedToast"), "bookmark-check");
            e.currentTarget.disabled = true;
          };
        }).catch(() => { if (document.body.contains(m)) m.querySelector("[data-tr]").innerHTML = `<span style="color:var(--bad)">${esc(t("ui.offline"))}</span>`; });
      },
    });
  }

  PK.page("eyes", {
    render(el) {
      let mode = "flash", level = "", timers = [], intervals = [], speakTok = 0;
      const set = Object.assign({ exp: 2, ans: "choice", per: 4 }, PK.store.get("eyes_set", {}));
      const saveSet = () => PK.store.set("eyes_set", set);
      const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
      const every = (fn, ms) => { const id = setInterval(fn, ms); intervals.push(id); return id; };
      const clearAll = () => { timers.forEach(clearTimeout); intervals.forEach(clearInterval); timers = []; intervals = []; speakTok++; PK.stopSpeak(); };
      const me = PK.me(); const myLi = PK.levelIdx(me ? me.level : "A0");

      el.innerHTML = `
        <div class="page-head"><div><h1>${esc(t("eyes.title"))} <span class="hl">${esc(t("eyes.titleHl"))}</span></h1><p>${esc(t("eyes.lead"))}</p></div></div>
        <div class="tabs" role="tablist">${MODES.map((m) => `<button class="tab" role="tab" data-mode="${m}">${esc(t("eyes.m." + m))}</button>`).join("")}</div>
        <div data-body></div>`;
      const body = el.querySelector("[data-body]");
      const empty = (msg) => { body.innerHTML = `<div class="empty">${ic("inbox")}<p>${esc(msg)}</p></div>`; PK.icons(body); };
      const distract = (w, n) => PK.sample((PK.words || []).filter((x) => x !== w && gloss(x) && gloss(x) !== gloss(w)), n).map(gloss);
      const record = (w, ok, given) => PK.answer("reading", ok, { cat: "words", q: w.en, given: given || "—", correct: gloss(w), wordKey: PK.wordKey(w), explain: `${w.en} — ${gloss(w)}` });
      const pool = () => PK.adaptiveWords(30).filter((w) => gloss(w) && w.en);

      function settings(withAns, perWord) {
        return `<div class="card flat mb16"><div class="grid g2">
          ${perWord
            ? `<div class="field"><label>${esc(t("eyes.timePer"))}: <span class="num" data-v>${set.per}</span> ${esc(t("eyes.sec"))}</label><input type="range" min="2" max="8" step="1" value="${set.per}" data-per/></div>`
            : `<div class="field"><label>${esc(t("eyes.exposure"))}: <span class="num" data-v>${set.exp}</span> ${esc(t("eyes.sec"))}</label><input type="range" min="1" max="5" step="0.5" value="${set.exp}" data-exp/></div>`}
          ${withAns ? `<div class="field"><label>${esc(t("eyes.answerMode"))}</label><div class="chips"><button class="chip ${set.ans === "choice" ? "on" : ""}" data-ans="choice">${esc(t("eyes.choice"))}</button><button class="chip ${set.ans === "self" ? "on" : ""}" data-ans="self">${esc(t("eyes.self"))}</button></div></div>` : ""}
        </div></div>`;
      }
      function wireSettings(root) {
        const ex = root.querySelector("[data-exp]"); if (ex) ex.oninput = () => { set.exp = Number(ex.value); root.querySelector("[data-v]").textContent = set.exp; saveSet(); };
        const pr = root.querySelector("[data-per]"); if (pr) pr.oninput = () => { set.per = Number(pr.value); root.querySelector("[data-v]").textContent = set.per; saveSet(); };
        root.querySelectorAll("[data-ans]").forEach((b) => (b.onclick = () => { set.ans = b.dataset.ans; saveSet(); root.querySelectorAll("[data-ans]").forEach((x) => x.classList.toggle("on", x === b)); }));
      }
      function intro(lead, settingsHtml, onStart) {
        body.innerHTML = `${settingsHtml}<div class="card pad-lg center"><p class="soft-text">${esc(lead)}</p><button class="btn btn-primary btn-lg mt16" data-start>${ic("play")}<span>${esc(t("ui.start"))}</span></button></div>`;
        PK.icons(body); wireSettings(body);
        body.querySelector("[data-start]").onclick = onStart;
      }
      const head = (i, n, score) => `<div class="ex-top"><span class="small muted num">${i + 1} / ${n}</span>${PK.bar((i / n) * 100)}<span class="small num" style="color:var(--pink-700);font-weight:700">${score}</span></div>`;
      function finishRound(score, n, missed, again) {
        if (score > 0) PK.award(score, "reading");
        const pct = Math.round((score / n) * 100);
        body.innerHTML = `<div class="card pad-lg"><div class="result">${PK.ring(pct, 130, pct + "%", score + " / " + n)}<p class="soft-text mt12">${esc(PK.motivation())}</p></div>
          <h3 class="mt16">${esc(t("eyes.missed"))}</h3>
          ${missed.length ? `<div class="list mt8">${missed.map((w) => `<div class="list-row"><div class="grow"><b>${esc(w.en)}</b> <span class="ipa">${esc(w.ipa || "")}</span><div class="small soft-text">${esc(gloss(w))}</div></div>${PK.sayBtn(w.en)}${w.id && PK.findWord(w.id) ? PK.savedWordBtn(PK.wordKey(w)) : ""}</div>`).join("")}</div>` : `<p class="soft-text mt8">${esc(t("eyes.noMissed"))}</p>`}
          <div class="row mt16" style="justify-content:center"><button class="btn btn-primary" data-again>${ic("rotate-ccw")}<span>${esc(t("eyes.again"))}</span></button></div></div>`;
        PK.icons(body);
        if (pct >= 80) PK.confetti();
        body.querySelector("[data-again]").onclick = again;
      }

      /* ---------- flash words ---------- */
      function flash() {
        if (!(PK.words || []).length) return empty(t("eyes.noWords"));
        intro(t("eyes.flashLead"), settings(true, false), () => {
          const words = pool().slice(0, 10);
          if (words.length < 4) return empty(t("eyes.noWords"));
          let i = 0, score = 0; const missed = [];
          const step = () => {
            if (i >= words.length) return finishRound(score, words.length, missed, flash);
            const w = words[i];
            body.innerHTML = `<div class="card pad-lg"><div class="ex">${head(i, words.length, score)}<div class="flash-word" data-fw>${esc(w.en)}</div><div data-ask class="mt16"></div></div></div>`;
            later(() => {
              const fw = body.querySelector("[data-fw]"); if (!fw) return;
              fw.innerHTML = `<span class="muted">· · ·</span>`;
              const ask = body.querySelector("[data-ask]");
              const reveal = (ok) => {
                fw.textContent = w.en;
                ask.insertAdjacentHTML("beforeend", `<div class="feedback ${ok ? "ok" : "bad"}"><div class="row nowrap"><div class="grow"><b>${esc(w.en)}</b> <span class="ipa">${esc(w.ipa || "")}</span> — ${esc(gloss(w))}</div>${PK.sayBtn(w.en)}</div></div><div class="ex-actions"><button class="btn btn-primary" data-next>${esc(t("ui.next"))}${ic("arrow-right")}</button></div>`);
                PK.icons(ask);
                const nb = ask.querySelector("[data-next]"); nb.focus({ preventScroll: true }); nb.onclick = () => { i++; step(); };
              };
              if (set.ans === "choice") {
                const opts = PK.shuffle([gloss(w), ...distract(w, 3)]);
                ask.innerHTML = `<div class="ex-kind mb8">${esc(t("ex.k.chooseTr"))}</div><div class="opts two">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${k + 1}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
                ask.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
                  const given = opts[+b.dataset.k]; const ok = given === gloss(w);
                  ask.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (opts[+x.dataset.k] === gloss(w)) x.classList.add("ok"); });
                  if (!ok) { b.classList.add("bad"); missed.push(w); } else score++;
                  record(w, ok, given); reveal(ok);
                }));
              } else {
                ask.innerHTML = `<div class="center"><p class="soft-text">${esc(t("eyes.recall"))}</p><button class="btn btn-soft" data-show>${ic("eye")}<span>${esc(t("eyes.showTr"))}</span></button></div>`;
                PK.icons(ask);
                ask.querySelector("[data-show]").onclick = () => {
                  fw.textContent = w.en;
                  ask.innerHTML = `<div class="center"><div class="word-en">${esc(gloss(w))}</div><div class="row mt16" style="justify-content:center"><button class="btn" data-no>${ic("x")}<span>${esc(t("eyes.didntKnow"))}</span></button><button class="btn btn-primary" data-yes>${ic("check")}<span>${esc(t("eyes.knew"))}</span></button></div></div>`;
                  PK.icons(ask);
                  ask.querySelector("[data-yes]").onclick = () => { score++; record(w, true, gloss(w)); i++; step(); };
                  ask.querySelector("[data-no]").onclick = () => { missed.push(w); record(w, false, "—"); i++; step(); };
                };
              }
            }, set.exp * 1000);
          };
          step();
        });
      }

      /* ---------- fast guessing ---------- */
      function guess() {
        if (!(PK.words || []).length) return empty(t("eyes.noWords"));
        intro(t("eyes.guessLead"), settings(false, true), () => {
          const words = pool().slice(0, 12);
          if (words.length < 4) return empty(t("eyes.noWords"));
          let i = 0, score = 0, streak = 0; const missed = [];
          const step = () => {
            if (i >= words.length) return finishRound(score, words.length, missed, guess);
            const w = words[i]; const opts = PK.shuffle([gloss(w), ...distract(w, 3)]);
            body.innerHTML = `<div class="card pad-lg"><div class="ex">${head(i, words.length, score)}
              <div class="row between small muted"><span>${esc(t("eyes.streak"))}: <b class="num" style="color:var(--pink-700)">${streak}</b></span><span class="timer num" data-left>${set.per.toFixed(1)}</span></div>
              <div class="bar thin mt8" data-tbar><i style="width:100%;transition:none"></i></div>
              <div class="flash-word mt16">${esc(w.en)}</div>
              <div class="opts two mt16">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${k + 1}</span><span>${esc(o)}</span></button>`).join("")}</div><div data-fb></div></div></div>`;
            const t0 = Date.now(); let done = false;
            const bar = body.querySelector("[data-tbar] i"), left = body.querySelector("[data-left]");
            const answer = (k) => {
              if (done) return; done = true; clearInterval(iv);
              const given = k == null ? "" : opts[k]; const ok = given === gloss(w);
              body.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (opts[+x.dataset.k] === gloss(w)) x.classList.add("ok"); });
              if (k != null && !ok) body.querySelector(`.opt[data-k="${k}"]`).classList.add("bad");
              if (ok) { score++; streak++; } else { streak = 0; missed.push(w); }
              if (k == null) body.querySelector("[data-fb]").innerHTML = `<p class="center mt12" style="color:var(--bad);font-weight:600">${esc(t("eyes.timeout"))}</p>`;
              record(w, ok, given || t("eyes.timeout"));
              later(() => { i++; step(); }, ok ? 800 : 1600);
            };
            const iv = every(() => {
              const rest = Math.max(0, set.per - (Date.now() - t0) / 1000);
              bar.style.width = (rest / set.per) * 100 + "%"; left.textContent = rest.toFixed(1);
              if (rest <= 0) answer(null);
            }, 100);
            body.querySelectorAll(".opt").forEach((b) => (b.onclick = () => answer(+b.dataset.k)));
          };
          step();
        });
      }

      /* ---------- reading without transcription ---------- */
      function notr() {
        if (!(PK.words || []).length) return empty(t("eyes.noWords"));
        const words = pool().slice(0, 10);
        if (!words.length) return empty(t("eyes.noWords"));
        let i = 0, score = 0; const missed = [];
        const step = () => {
          if (i >= words.length) return finishRound(score, words.length, missed, notr);
          const w = words[i];
          body.innerHTML = `<div class="card pad-lg"><div class="ex">${head(i, words.length, score)}<p class="soft-text center">${esc(t("eyes.notrLead"))}</p><div class="flash-word">${esc(w.en)}</div><div class="center mt16" data-ask><button class="btn btn-soft" data-check>${ic("volume-2")}<span>${esc(t("eyes.checkPron"))}</span></button></div></div></div>`;
          PK.icons(body);
          body.querySelector("[data-check]").onclick = () => {
            PK.speak(w.en);
            const ask = body.querySelector("[data-ask]");
            ask.innerHTML = `<div class="ipa" style="font-size:18px">${esc(w.ipa || "")}${w.pr ? ` · <span class="soft-text">${esc(w.pr)}</span>` : ""}</div><div class="small soft-text mt8">${esc(gloss(w))}</div>
              <div class="row mt16" style="justify-content:center">${PK.sayBtn(w.en)}<button class="btn" data-no>${ic("x")}<span>${esc(t("eyes.readBad"))}</span></button><button class="btn btn-primary" data-yes>${ic("check")}<span>${esc(t("eyes.readOk"))}</span></button></div>`;
            PK.icons(ask);
            ask.querySelector("[data-yes]").onclick = () => { score++; record(w, true, w.en); i++; step(); };
            ask.querySelector("[data-no]").onclick = () => { missed.push(w); PK.answer("reading", false, { cat: "pronunciation", q: w.en, given: "—", correct: (w.ipa || w.en), explain: `${w.en} ${w.ipa || ""} — ${gloss(w)}`, wordKey: PK.wordKey(w) }); i++; step(); };
          };
        };
        step();
      }

      /* ---------- level chips ---------- */
      const levelChips = () => `<div class="chips mb16" data-levels><button class="chip ${!level ? "on" : ""}" data-l="">${esc(t("eyes.allLevels"))}</button>${PK.LEVEL_IDS.map((l) => `<button class="chip ${level === l ? "on" : ""}" data-l="${l}">${l}</button>`).join("")}</div>`;
      const wireLevels = (root, redraw) => root.querySelectorAll("[data-l]").forEach((b) => (b.onclick = () => { level = b.dataset.l; clearAll(); redraw(); }));

      /* ---------- sentences ---------- */
      function sentences() {
        const all = ((PK.eyeSets && PK.eyeSets.sentences) || []).filter((s) => s && s.en);
        const list = all.filter((s) => (level ? s.level === level : Math.abs(PK.levelIdx(s.level || "A1") - myLi) <= 1));
        const texts = (PK.readings || []).filter((r) => r.kind === "sentences" && (!level || r.level === level));
        body.innerHTML = `${levelChips()}${settings(false, false)}<div data-trainer></div>${texts.length ? `<h3 class="mt24 mb16">${esc(t("eyes.sentTexts"))}</h3>${textCards(texts)}` : ""}`;
        PK.icons(body); wireSettings(body); wireLevels(body, sentences); wireTextCards(body, texts);
        const box = body.querySelector("[data-trainer]");
        if (!list.length) { box.innerHTML = `<div class="empty">${ic("inbox")}<p>${esc(t("eyes.noTexts"))}</p></div>`; PK.icons(box); return; }
        box.innerHTML = `<div class="card pad-lg center"><p class="soft-text">${esc(t("eyes.sentLead"))}</p><button class="btn btn-primary btn-lg mt16" data-start>${ic("play")}<span>${esc(t("ui.start"))}</span></button></div>`;
        PK.icons(box);
        box.querySelector("[data-start]").onclick = () => {
          const items = PK.sample(list, 8); let i = 0, score = 0;
          const step = () => {
            if (i >= items.length) {
              if (score) PK.award(score * 2, "reading");
              const pct = Math.round((score / items.length) * 100);
              box.innerHTML = `<div class="card pad-lg"><div class="result">${PK.ring(pct, 130, pct + "%", score + " / " + items.length)}<p class="soft-text mt12">${esc(PK.motivation())}</p><button class="btn btn-primary mt16" data-again>${ic("rotate-ccw")}<span>${esc(t("eyes.again"))}</span></button></div></div>`;
              PK.icons(box); box.querySelector("[data-again]").onclick = () => sentences();
              return;
            }
            const s = items[i]; const right = PK.T(s);
            const nWords = s.en.split(/\s+/).length;
            box.innerHTML = `<div class="card pad-lg"><div class="ex">${head(i, items.length, score)}<div class="flash-word" style="font-size:clamp(22px,4vw,34px)" data-fw>${esc(s.en)}</div><div data-ask class="mt16"></div></div></div>`;
            later(() => {
              const fw = box.querySelector("[data-fw]"); if (!fw) return;
              fw.innerHTML = `<span class="muted">· · ·</span>`;
              const ask = box.querySelector("[data-ask]");
              const others = PK.sample(all.filter((x) => x !== s && PK.T(x) && PK.T(x) !== right), 3).map((x) => PK.T(x));
              const after = (ok) => {
                fw.innerHTML = `<span class="clickable-text">${wrapWords(s.en)}</span>`;
                ask.insertAdjacentHTML("beforeend", `<div class="row mt16" style="justify-content:space-between">${PK.sayBtn(s.en)}<button class="btn btn-primary" data-next>${esc(t("ui.next"))}${ic("arrow-right")}</button></div>`);
                PK.icons(ask); ask.querySelector("[data-next]").onclick = () => { i++; step(); };
                PK.answer("reading", ok, { cat: "translation", q: s.en, given: "", correct: right, explain: "" });
              };
              if (others.length >= 2 && right) {
                const opts = PK.shuffle([right, ...others]);
                ask.innerHTML = `<div class="ex-kind mb8">${esc(t("eyes.chooseTrSent"))}</div><div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${k + 1}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
                ask.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
                  const ok = opts[+b.dataset.k] === right;
                  ask.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (opts[+x.dataset.k] === right) x.classList.add("ok"); });
                  if (!ok) b.classList.add("bad"); else score++;
                  after(ok);
                }));
              } else {
                ask.innerHTML = `<div class="center"><button class="btn btn-soft" data-show>${ic("eye")}<span>${esc(t("eyes.showTr"))}</span></button></div>`;
                PK.icons(ask);
                ask.querySelector("[data-show]").onclick = () => {
                  ask.innerHTML = `<p class="center soft-text">${esc(right)}</p><div class="row" style="justify-content:center"><button class="btn" data-no>${esc(t("eyes.didntKnow"))}</button><button class="btn btn-primary" data-yes>${esc(t("eyes.knew"))}</button></div>`;
                  ask.querySelector("[data-yes]").onclick = () => { score++; ask.innerHTML = ""; after(true); };
                  ask.querySelector("[data-no]").onclick = () => { ask.innerHTML = ""; after(false); };
                };
              }
            }, (set.exp + nWords * 0.25) * 1000);
          };
          step();
        };
      }

      /* ---------- texts ---------- */
      const readDone = () => { const p = PK.P(); return (p.notes && p.notes.eyes_read) || {}; };
      const wc = (s) => String(s || "").split(/\s+/).filter(Boolean).length;
      function textCards(list) {
        const done = readDone();
        return `<div class="grid gauto">${list.map((r) => `<button class="card link" style="text-align:left;font:inherit" data-text="${attr(r.id)}">
          <div class="row between"><span class="lvl">${esc(r.level || "")}</span>${done[r.id] ? `<span class="badge ok">${ic("check")}${esc(t("eyes.done"))}</span>` : ""}</div>
          <h3 class="mt12">${esc(PK.L(r.title))}</h3><p class="small muted mt8" style="margin-bottom:0">${wc(r.en)} ${esc(t("ui.words"))} · ${Math.max(1, Math.round(wc(r.en) / 120))} ${esc(t("eyes.minRead"))}</p></button>`).join("")}</div>`;
      }
      function wireTextCards(root, list) { root.querySelectorAll("[data-text]").forEach((b) => (b.onclick = () => { const r = list.find((x) => String(x.id) === b.dataset.text); if (r) reader(r); })); }
      function textList(kind) {
        const list = (PK.readings || []).filter((r) => r.kind === kind && r.en && (!level || r.level === level)).sort((a, b) => PK.levelIdx(a.level) - PK.levelIdx(b.level));
        body.innerHTML = levelChips() + (list.length ? textCards(list) : `<div class="empty">${ic("inbox")}<p>${esc(t("eyes.noTexts"))}</p></div>`);
        PK.icons(body); wireLevels(body, () => textList(kind)); wireTextCards(body, list);
      }
      function reader(r) {
        clearAll();
        const t0 = Date.now(); const n = wc(r.en);
        body.innerHTML = `<div class="row mb16"><button class="btn btn-ghost btn-sm" data-back>${ic("arrow-left")}<span>${esc(t("eyes.back"))}</span></button></div>
          <div class="card pad-lg" style="max-width:860px">
            <div class="row"><span class="lvl">${esc(r.level || "")}</span><span class="small muted">${n} ${esc(t("ui.words"))}</span></div>
            <h2 class="mt12">${esc(PK.L(r.title))}</h2>
            <p class="tiny muted mt8">${esc(t("eyes.clickHint"))}</p>
            <div class="source-text clickable-text mt16" data-txt>${wrapWords(r.en)}</div>
            <div class="row mt16"><button class="btn btn-primary" data-done>${ic("check")}<span>${esc(t("eyes.readDone"))}</span></button><button class="btn btn-soft" data-listen>${ic("volume-2")}<span>${esc(t("eyes.listenText"))}</span></button><button class="btn btn-ghost btn-sm" data-stop>${ic("square")}<span>${esc(t("eyes.stop"))}</span></button></div>
          </div>
          <div data-after style="max-width:860px"></div>`;
        PK.icons(body);
        const back = () => { clearAll(); if (r.kind === "sentences") sentences(); else textList(r.kind); };
        body.querySelector("[data-back]").onclick = back;
        body.querySelector("[data-txt]").onclick = (e) => { const s = e.target.closest("span.w"); if (s) wordPopup(s.dataset.w); };
        body.querySelector("[data-listen]").onclick = async () => {
          const my = ++speakTok;
          const parts = String(r.en).match(/[^.!?]+[.!?]*/g) || [r.en];
          for (const p of parts) { if (my !== speakTok) return; if (p.trim()) await PK.speak(p.trim()); }
        };
        body.querySelector("[data-stop]").onclick = () => { speakTok++; PK.stopSpeak(); };
        body.querySelector("[data-done]").onclick = (e) => {
          e.currentTarget.disabled = true;
          const sec = Math.max(1, (Date.now() - t0) / 1000); const wpm = Math.round(n / (sec / 60));
          const p = PK.P(); p.notes = p.notes || {}; p.notes.eyes_read = p.notes.eyes_read || {}; p.notes.eyes_read[r.id] = new Date().toISOString(); PK.save();
          const after = body.querySelector("[data-after]");
          after.innerHTML = `<div class="grid g2 mt16"><div class="card stat"><div class="label">${esc(t("eyes.time"))}</div><div class="value">${PK.fmtDur(sec)}</div></div><div class="card stat"><div class="label">${esc(t("eyes.wpm"))}</div><div class="value">${wpm} <span class="small muted">${esc(t("eyes.wpmUnit"))}</span></div></div></div>
            <div class="card mt16" data-q></div><div data-tr class="mt16"></div>`;
          const showTr = () => {
            const tr = PK.T(r); const box = after.querySelector("[data-tr]");
            if (!tr) return;
            box.innerHTML = `<button class="btn btn-soft" data-tgl>${ic("languages")}<span>${esc(t("eyes.showTr"))}</span></button><div class="card soft mt12 hidden" data-trtext><h3>${esc(t("eyes.translation"))}</h3><div class="source-text mt8">${esc(tr)}</div></div>`;
            PK.icons(box);
            const btn = box.querySelector("[data-tgl]"), txt = box.querySelector("[data-trtext]");
            btn.onclick = () => { const hidden = txt.classList.toggle("hidden"); btn.querySelector("span").textContent = hidden ? t("eyes.showTr") : t("eyes.hideTr"); };
          };
          const qs = (r.questions || []).map((q) => Object.assign({ type: "choice" }, q));
          const qBox = after.querySelector("[data-q]");
          if (qs.length) PK.exercise(qBox, qs, { skill: "reading", xp: 8, title: t("eyes.questions"), onFinish: showTr });
          else { qBox.remove(); PK.award(5, "reading"); showTr(); }
          PK.icons(after);
        };
      }

      const modes = { flash, guess, notr, sentences, story: () => textList("story"), article: () => textList("article"), academic: () => textList("academic") };
      function show(m) {
        mode = m; clearAll();
        el.querySelectorAll("[data-mode]").forEach((b) => { b.classList.toggle("on", b.dataset.mode === m); b.setAttribute("aria-selected", b.dataset.mode === m ? "true" : "false"); });
        modes[m]();
      }
      el.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => show(b.dataset.mode)));
      show(mode);
      return () => clearAll();
    },
  });
})();
