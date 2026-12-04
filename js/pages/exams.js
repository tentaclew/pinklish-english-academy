/* Pinklish — pages "exams" (list), "exam" (full level exam), "certificate" (named PDF certificate). */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "exm.title1": "Экзамены по", "exm.title2": "уровням", "exm.sub": "Итоговый экзамен проверяет все навыки уровня. Проходной балл — 80%.",
      "exm.rules": "Проходной балл — 80%. Экзамен идёт на время и проверяется только в конце. Сдача экзамена вашего текущего уровня открывает следующий уровень.",
      "exm.passed": "Сдан", "exm.available": "Доступен", "exm.locked": "Закрыт", "exm.planLocked": "В подписке Plus", "exm.noBank": "Экзамен готовится",
      "exm.best": "Лучший результат", "exm.attempts": "Попытки", "exm.noAttempts": "Попыток пока нет", "exm.start": "Начать экзамен", "exm.retake": "Пройти ещё раз",
      "exm.cert": "Сертификат", "exm.minutes": "{n} мин", "exm.toPricing": "Тарифы", "exm.lockedHint": "Откроется после экзамена предыдущего уровня или по решению преподавателя.",
      "exm.sec.vocab": "Словарный запас", "exm.sec.grammar": "Грамматика", "exm.sec.reading": "Чтение", "exm.sec.listening": "Аудирование", "exm.sec.translation": "Перевод", "exm.sec.writing": "Письмо", "exm.sec.speaking": "Разговорная речь",
      "exm.introTitle": "Экзамен уровня", "exm.introTime": "Время: {n} минут. По окончании времени ответы отправятся автоматически.",
      "exm.introSections": "Разделы экзамена", "exm.introNoFeedback": "Во время экзамена правильные ответы не показываются — разбор будет в конце.",
      "exm.introNoMic": "Распознавание речи в этом браузере недоступно, поэтому раздел «Разговорная речь» будет пропущен и не войдёт в итоговый балл.",
      "exm.introMic": "Для раздела «Разговорная речь» понадобится микрофон.", "exm.back": "Все экзамены",
      "exm.timeLeft": "Осталось", "exm.submit": "Завершить экзамен", "exm.confirmTitle": "Завершить экзамен", "exm.confirmText": "Без ответа осталось заданий: {n}. Отправить ответы?",
      "exm.checking": "Проверяем ответы…", "exm.timeUp": "Время вышло, ответы отправлены",
      "exm.listen": "Прослушать", "exm.playsLeft": "Прослушиваний осталось: {n}", "exm.noPlays": "Прослушивания закончились", "exm.noTts": "Озвучка недоступна в этом браузере.",
      "exm.transPlace": "Ваш перевод на русский или казахский", "exm.writePlace": "Напишите ответ на английском", "exm.wordCount": "Слов: {n} из {m}",
      "exm.record": "Прочитать вслух", "exm.listening": "Слушаю…", "exm.heard": "Распознано", "exm.micError": "Не удалось распознать речь. Попробуйте ещё раз.",
      "exm.orderHint": "Нажимайте на слова по порядку. Нажмите на слово в строке, чтобы убрать его.", "exm.choose": "Выберите",
      "exm.resultPass": "Экзамен сдан", "exm.resultFail": "Пока не сдан", "exm.resultSub": "Проходной балл — 80%. Ваш результат: {n}%.",
      "exm.sections": "Баллы по разделам", "exm.skipped": "пропущен", "exm.writingOffline": "Сервис проверки письма недоступен — письмо оценено только по объёму текста.",
      "exm.writingOnline": "Письмо оценено по объёму и количеству ошибок (LanguageTool).", "exm.speakingSkipped": "Раздел «Разговорная речь» пропущен: браузер не поддерживает распознавание речи. Он не учтён в итоговом балле.",
      "exm.levelUp": "Поздравляем: вам открыт уровень {lvl}. Он назначен вашим текущим уровнем.",
      "exm.mistakes": "Разбор ошибок", "exm.noMistakes": "Ошибок нет — отличная работа.", "exm.yourAnswer": "Ваш ответ", "exm.correct": "Правильный ответ", "exm.noAnswer": "нет ответа",
      "exm.recs": "Рекомендации", "exm.recText": "Подтяните раздел «{s}» — {n}%.", "exm.recGood": "Все разделы выше 80%. Можно переходить к следующему уровню.",
      "exm.go": "Перейти", "exm.transcript": "Текст аудирования", "exm.writingErr": "Ошибка в письме",
      "exm.notFound": "Экзамен для этого уровня пока не готов.",
      "cert.title1": "Ваш", "cert.title2": "сертификат", "cert.sub": "Именной сертификат Pinklish Academy о прохождении уровня.",
      "cert.download": "Скачать PDF", "cert.png": "PDF-библиотека не загрузилась, сертификат сохранён как PNG.", "cert.notPassed": "Сертификат появится после сдачи экзамена этого уровня с результатом от 80%.",
      "cert.toExam": "К экзамену", "cert.sample": "Образец", "cert.sampleNote": "Студентка ещё не сдала этот уровень — показан образец.", "cert.preparing": "Готовим сертификат…",
      "cert.certifies": "Настоящим подтверждается, что", "cert.passedText": "успешно сдала итоговый экзамен уровня", "cert.score": "Результат", "cert.date": "Дата", "cert.number": "Номер",
      "cert.founder": "Основатель платформы", "cert.teacher": "Преподаватель", "cert.group": "Группа",
      "cert.disclaimer": "Внутренний сертификат платформы Pinklish Academy. Не является официальным сертификатом IELTS, TOEFL или CEFR.",
      "cert.student": "Студентка",
    },
    kk: {
      "exm.title1": "Деңгейлер бойынша", "exm.title2": "емтихандар", "exm.sub": "Қорытынды емтихан деңгейдің барлық дағдысын тексереді. Өту шегі — 80%.",
      "exm.rules": "Өту шегі — 80%. Емтихан уақытпен өтеді және тек соңында тексеріледі. Ағымдағы деңгейіңіздің емтиханын тапсырсаңыз, келесі деңгей ашылады.",
      "exm.passed": "Тапсырылды", "exm.available": "Қолжетімді", "exm.locked": "Жабық", "exm.planLocked": "Plus жазылымында", "exm.noBank": "Емтихан дайындалуда",
      "exm.best": "Ең жақсы нәтиже", "exm.attempts": "Әрекеттер", "exm.noAttempts": "Әзірге әрекет жоқ", "exm.start": "Емтиханды бастау", "exm.retake": "Қайта тапсыру",
      "exm.cert": "Сертификат", "exm.minutes": "{n} мин", "exm.toPricing": "Тарифтер", "exm.lockedHint": "Алдыңғы деңгей емтиханынан кейін немесе оқытушының шешімімен ашылады.",
      "exm.sec.vocab": "Сөздік қор", "exm.sec.grammar": "Грамматика", "exm.sec.reading": "Оқылым", "exm.sec.listening": "Тыңдалым", "exm.sec.translation": "Аударма", "exm.sec.writing": "Жазылым", "exm.sec.speaking": "Ауызекі сөйлеу",
      "exm.introTitle": "Деңгей емтиханы", "exm.introTime": "Уақыты: {n} минут. Уақыт біткенде жауаптар автоматты түрде жіберіледі.",
      "exm.introSections": "Емтихан бөлімдері", "exm.introNoFeedback": "Емтихан кезінде дұрыс жауаптар көрсетілмейді — талдау соңында болады.",
      "exm.introNoMic": "Бұл браузерде сөйлеуді тану қолжетімсіз, сондықтан «Ауызекі сөйлеу» бөлімі өткізіліп, қорытынды ұпайға кірмейді.",
      "exm.introMic": "«Ауызекі сөйлеу» бөліміне микрофон қажет.", "exm.back": "Барлық емтихандар",
      "exm.timeLeft": "Қалды", "exm.submit": "Емтиханды аяқтау", "exm.confirmTitle": "Емтиханды аяқтау", "exm.confirmText": "Жауапсыз қалған тапсырмалар: {n}. Жауаптарды жіберу керек пе?",
      "exm.checking": "Жауаптар тексерілуде…", "exm.timeUp": "Уақыт бітті, жауаптар жіберілді",
      "exm.listen": "Тыңдау", "exm.playsLeft": "Қалған тыңдау саны: {n}", "exm.noPlays": "Тыңдау мүмкіндігі бітті", "exm.noTts": "Бұл браузерде дыбыстау қолжетімсіз.",
      "exm.transPlace": "Орысша немесе қазақша аудармаңыз", "exm.writePlace": "Ағылшынша жауап жазыңыз", "exm.wordCount": "Сөз: {n} / {m}",
      "exm.record": "Дауыстап оқу", "exm.listening": "Тыңдап тұрмын…", "exm.heard": "Танылғаны", "exm.micError": "Сөйлеуді тану мүмкін болмады. Қайталап көріңіз.",
      "exm.orderHint": "Сөздерді ретімен басыңыз. Жолдағы сөзді алып тастау үшін оны басыңыз.", "exm.choose": "Таңдаңыз",
      "exm.resultPass": "Емтихан тапсырылды", "exm.resultFail": "Әзірге тапсырылмады", "exm.resultSub": "Өту шегі — 80%. Сіздің нәтижеңіз: {n}%.",
      "exm.sections": "Бөлімдер бойынша ұпай", "exm.skipped": "өткізілді", "exm.writingOffline": "Жазуды тексеру сервисі қолжетімсіз — жазу тек мәтін көлемі бойынша бағаланды.",
      "exm.writingOnline": "Жазу көлемі мен қателер саны бойынша бағаланды (LanguageTool).", "exm.speakingSkipped": "«Ауызекі сөйлеу» бөлімі өткізілді: браузер сөйлеуді тануды қолдамайды. Ол қорытынды ұпайға есептелмеді.",
      "exm.levelUp": "Құттықтаймыз: сізге {lvl} деңгейі ашылды. Ол сіздің ағымдағы деңгейіңіз болып тағайындалды.",
      "exm.mistakes": "Қателерді талдау", "exm.noMistakes": "Қате жоқ — керемет жұмыс.", "exm.yourAnswer": "Сіздің жауабыңыз", "exm.correct": "Дұрыс жауап", "exm.noAnswer": "жауап жоқ",
      "exm.recs": "Ұсыныстар", "exm.recText": "«{s}» бөлімін жетілдіріңіз — {n}%.", "exm.recGood": "Барлық бөлім 80%-дан жоғары. Келесі деңгейге өтуге болады.",
      "exm.go": "Өту", "exm.transcript": "Тыңдалым мәтіні", "exm.writingErr": "Жазудағы қате",
      "exm.notFound": "Бұл деңгейдің емтиханы әлі дайын емес.",
      "cert.title1": "Сіздің", "cert.title2": "сертификатыңыз", "cert.sub": "Деңгейді өткені туралы Pinklish Academy атаулы сертификаты.",
      "cert.download": "PDF жүктеу", "cert.png": "PDF кітапханасы жүктелмеді, сертификат PNG ретінде сақталды.", "cert.notPassed": "Сертификат осы деңгей емтиханын 80%-дан жоғары нәтижемен тапсырғаннан кейін пайда болады.",
      "cert.toExam": "Емтиханға", "cert.sample": "Үлгі", "cert.sampleNote": "Студент бұл деңгейді әлі тапсырған жоқ — үлгі көрсетілді.", "cert.preparing": "Сертификат дайындалуда…",
      "cert.certifies": "Осы арқылы расталады:", "cert.passedText": "деңгейдің қорытынды емтиханын сәтті тапсырды", "cert.score": "Нәтиже", "cert.date": "Күні", "cert.number": "Нөмірі",
      "cert.founder": "Платформа негізін қалаушы", "cert.teacher": "Оқытушы", "cert.group": "Топ",
      "cert.disclaimer": "Pinklish Academy платформасының ішкі сертификаты. IELTS, TOEFL немесе CEFR ресми сертификаты болып табылмайды.",
      "cert.student": "Студент",
    },
    en: {
      "exm.title1": "Level", "exm.title2": "exams", "exm.sub": "The final exam checks every skill of the level. Pass mark: 80%.",
      "exm.rules": "Pass mark: 80%. The exam is timed and checked only at the end. Passing the exam of your current level unlocks the next level.",
      "exm.passed": "Passed", "exm.available": "Available", "exm.locked": "Locked", "exm.planLocked": "In the Plus plan", "exm.noBank": "Coming soon",
      "exm.best": "Best score", "exm.attempts": "Attempts", "exm.noAttempts": "No attempts yet", "exm.start": "Start exam", "exm.retake": "Take again",
      "exm.cert": "Certificate", "exm.minutes": "{n} min", "exm.toPricing": "Plans", "exm.lockedHint": "Unlocks after the previous level exam or by the teacher.",
      "exm.sec.vocab": "Vocabulary", "exm.sec.grammar": "Grammar", "exm.sec.reading": "Reading", "exm.sec.listening": "Listening", "exm.sec.translation": "Translation", "exm.sec.writing": "Writing", "exm.sec.speaking": "Speaking",
      "exm.introTitle": "Level exam", "exm.introTime": "Time: {n} minutes. When time runs out, your answers are sent automatically.",
      "exm.introSections": "Exam sections", "exm.introNoFeedback": "Correct answers are not shown during the exam — you get a full review at the end.",
      "exm.introNoMic": "Speech recognition is not available in this browser, so the Speaking section will be skipped and left out of the total.",
      "exm.introMic": "The Speaking section needs a microphone.", "exm.back": "All exams",
      "exm.timeLeft": "Time left", "exm.submit": "Finish exam", "exm.confirmTitle": "Finish the exam", "exm.confirmText": "Unanswered tasks: {n}. Send your answers?",
      "exm.checking": "Checking your answers…", "exm.timeUp": "Time is up, answers sent",
      "exm.listen": "Listen", "exm.playsLeft": "Plays left: {n}", "exm.noPlays": "No plays left", "exm.noTts": "Speech playback is not available in this browser.",
      "exm.transPlace": "Your translation into Russian or Kazakh", "exm.writePlace": "Write your answer in English", "exm.wordCount": "Words: {n} of {m}",
      "exm.record": "Read aloud", "exm.listening": "Listening…", "exm.heard": "Recognised", "exm.micError": "Couldn't recognise speech. Try again.",
      "exm.orderHint": "Tap the words in order. Tap a word in the line to remove it.", "exm.choose": "Choose",
      "exm.resultPass": "Exam passed", "exm.resultFail": "Not passed yet", "exm.resultSub": "Pass mark: 80%. Your score: {n}%.",
      "exm.sections": "Section scores", "exm.skipped": "skipped", "exm.writingOffline": "The writing checker is unavailable — writing was scored by length only.",
      "exm.writingOnline": "Writing was scored by length and number of errors (LanguageTool).", "exm.speakingSkipped": "Speaking was skipped: this browser doesn't support speech recognition. It is not counted in the total.",
      "exm.levelUp": "Congratulations: level {lvl} is now unlocked and set as your current level.",
      "exm.mistakes": "Mistake review", "exm.noMistakes": "No mistakes — great work.", "exm.yourAnswer": "Your answer", "exm.correct": "Correct answer", "exm.noAnswer": "no answer",
      "exm.recs": "Recommendations", "exm.recText": "Work on {s} — {n}%.", "exm.recGood": "Every section is above 80%. You are ready for the next level.",
      "exm.go": "Open", "exm.transcript": "Listening transcript", "exm.writingErr": "Writing error",
      "exm.notFound": "The exam for this level is not ready yet.",
      "cert.title1": "Your", "cert.title2": "certificate", "cert.sub": "A named Pinklish Academy certificate for completing the level.",
      "cert.download": "Download PDF", "cert.png": "The PDF library didn't load, so the certificate was saved as PNG.", "cert.notPassed": "The certificate appears after you pass this level exam with 80% or more.",
      "cert.toExam": "Go to exam", "cert.sample": "Sample", "cert.sampleNote": "The student hasn't passed this level yet — this is a sample.", "cert.preparing": "Preparing the certificate…",
      "cert.certifies": "This is to certify that", "cert.passedText": "has successfully passed the final exam of level", "cert.score": "Score", "cert.date": "Date", "cert.number": "Number",
      "cert.founder": "Founder of the platform", "cert.teacher": "Teacher", "cert.group": "Group",
      "cert.disclaimer": "Internal certificate of the Pinklish Academy platform. Not an official IELTS, TOEFL or CEFR certificate.",
      "cert.student": "Student",
    },
  });

  const t = (k, v) => PK.esc(PK.t(k, v));
  const TIME = { A0: 20, A1: 25, A2: 30, B1: 40, B2: 45, C1: 50, C2: 60 };
  const PASS = 80;
  const MAX_PLAYS = 3; // first listen + 2 replays
  const SEC_ORDER = ["vocab", "grammar", "reading", "listening", "translation", "writing", "speaking"];
  const SEC_SKILL = { vocab: "vocabulary", grammar: "grammar", reading: "reading", listening: "listening", translation: "translation", writing: "writing", speaking: "speaking" };
  const SEC_CAT = { vocab: "words", grammar: "grammar", reading: "words", listening: "listening", translation: "translation", writing: "grammar", speaking: "pronunciation" };
  const SEC_LINK = { vocab: "flashcards", grammar: "grammar", reading: "eyes", listening: "listening", translation: "school", writing: "writing", speaking: "pronunciation" };
  const SEC_ICON = { vocab: "book-a", grammar: "book-open-check", reading: "eye", listening: "headphones", translation: "languages", writing: "pen-line", speaking: "mic" };

  const bankOf = (lid) => (PK.examBank && PK.examBank[lid]) || null;
  const planLocked = (lid) => !PK.hasPlan("plus") && PK.levelIdx(lid) > 1;
  const levelName = (lid) => { const l = PK.level(lid); return PK.lang === "en" ? l.name : l.name + " · " + PK.T(l); };
  const txt = (v) => (v && typeof v === "object" && !Array.isArray(v) ? PK.T(v) || PK.L(v) : String(v == null ? "" : v));
  /** data-file text: keep simple trusted HTML (b, i, br), escape everything else */
  const rich = (v) => { const s = txt(v); return /<\/?(b|i|em|strong|br|u|span)\b[^>]*>/i.test(s) && !/<(script|iframe|img|svg|object|style)/i.test(s) ? s : PK.esc(s); };
  const plain = (v) => txt(v).replace(/<[^>]+>/g, "").trim();
  const words = (s) => (String(s || "").trim().match(/[A-Za-zÀ-ÿ'’-]+/g) || []).length;

  /** token similarity (Dice) with a loose stem match for Russian/Kazakh endings */
  function overlap(a, b) {
    const A = PK.norm(a).split(" ").filter(Boolean), B = PK.norm(b).split(" ").filter(Boolean);
    if (!A.length || !B.length) return 0;
    const used = new Array(B.length).fill(false); let hit = 0;
    A.forEach((w) => {
      const j = B.findIndex((x, i) => !used[i] && (x === w || (w.length >= 5 && x.length >= 5 && x.slice(0, 5) === w.slice(0, 5))));
      if (j >= 0) { used[j] = true; hit++; }
    });
    return (2 * hit) / (A.length + B.length);
  }

  function attemptsOf(p, lid) { return (p.exams || []).filter((e) => e.level === lid).sort((a, b) => String(b.date).localeCompare(String(a.date))); }

  /* ======================= exams list ======================= */
  PK.page("exams", {
    render(el) {
      const p = PK.P(); const me = PK.me();
      const cards = PK.LEVEL_IDS.map((lid) => {
        const att = attemptsOf(p, lid);
        const best = att.reduce((m, e) => Math.max(m, Math.round(e.score || 0)), 0);
        const passed = att.some((e) => e.passed);
        const bank = bankOf(lid);
        const can = PK.canLevel(lid), pl = planLocked(lid);
        let status;
        if (passed) status = `<span class="badge ok">${PK.icon("circle-check")}${t("exm.passed")}</span>`;
        else if (!can) status = `<span class="badge">${PK.icon("lock")}${t("exm.locked")}</span>`;
        else if (pl) status = `<span class="badge lav">${PK.icon("gem")}${t("exm.planLocked")}</span>`;
        else if (!bank) status = `<span class="badge">${t("exm.noBank")}</span>`;
        else status = `<span class="badge pink">${t("exm.available")}</span>`;
        const history = att.length ? `<div class="stack" style="gap:6px">${att.slice(0, 3).map((e) => `<div class="row between tiny"><span class="muted num">${PK.esc(PK.fmtDate(e.date))}</span><span class="num" style="font-weight:600;color:${e.passed ? "var(--ok)" : "var(--ink-2)"}">${Math.round(e.score || 0)}%</span></div>`).join("")}${att.length > 3 ? `<div class="tiny muted">+${att.length - 3}</div>` : ""}</div>` : `<p class="tiny muted" style="margin:0">${t("exm.noAttempts")}</p>`;
        let action = "";
        if (can && !pl && bank) action = `<a class="btn ${passed ? "" : "btn-primary"} btn-sm" href="#/exam/${lid}">${PK.icon(passed ? "rotate-ccw" : "play")}${t(passed ? "exm.retake" : "exm.start")}</a>`;
        else if (can && pl) action = `<a class="btn btn-soft btn-sm" href="#/pricing">${PK.icon("gem")}${t("exm.toPricing")}</a>`;
        const cert = passed ? `<a class="btn btn-ghost btn-sm" href="#/certificate/${lid}">${PK.icon("download")}${t("exm.cert")}</a>` : "";
        return `<div class="card stack" style="gap:14px">
          <div class="row between"><div class="row" style="gap:10px"><span class="lvl" style="height:28px;min-width:42px;font-size:14px">${lid}</span><div><b>${PK.esc(PK.level(lid).name)}</b><div class="tiny muted">${PK.esc(PK.lang === "en" ? "" : PK.T(PK.level(lid)))}</div></div></div>${status}</div>
          <div class="row between small"><span class="soft-text">${t("exm.best")}</span><b class="num">${att.length ? best + "%" : "—"}</b></div>
          ${PK.bar(best, "thin")}
          <div><div class="tiny muted mb8">${t("exm.attempts")}: <span class="num">${att.length}</span> · ${PK.icon("timer", "")} ${t("exm.minutes", { n: TIME[lid] })}</div>${history}</div>
          ${!can ? `<p class="tiny muted" style="margin:0">${t("exm.lockedHint")}</p>` : ""}
          ${action || cert ? `<div class="row" style="gap:8px;margin-top:auto">${action}${cert}</div>` : ""}
        </div>`;
      }).join("");
      el.innerHTML = `
        <div class="page-head"><div><h1>${t("exm.title1")} <span class="hl">${t("exm.title2")}</span></h1><p>${t("exm.sub")}</p></div>
          <div class="actions"><span class="badge pink">${PK.icon("graduation-cap")}${PK.esc(me ? me.level : "")}</span></div></div>
        <div class="callout mb24">${PK.icon("info")}<div>${t("exm.rules")}</div></div>
        <div class="grid gauto">${cards}</div>`;
    },
  });

  /* ======================= exam ======================= */
  const EXAM_CSS = `
    .exam-bar{position:sticky;top:64px;z-index:15;display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 0;margin-bottom:16px;background:rgba(252,248,249,.94);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
    .exam-bar .timer{font-size:20px;color:var(--pink-700)}
    .exam-bar .timer.low{color:var(--bad)}
    .exq{padding:16px 0;border-bottom:1px solid var(--line)}
    .exq:last-child{border-bottom:0}
    .exq .qtext{font-weight:600;margin-bottom:10px;display:flex;gap:8px;align-items:flex-start}
    .exq .qn{color:var(--ink-3);font-variant-numeric:tabular-nums;min-width:22px}
    .exam-opt{position:relative;min-height:44px;padding:10px 14px;font-size:14px}
    .exam-opt input{position:absolute;opacity:0;pointer-events:none}
    .exam-opt.on{border-color:var(--pink-700);background:var(--pink-50);color:var(--pink-700)}
    .exam-opt:focus-within{outline:2px solid var(--pink-500);outline-offset:2px}
    .exam-text{white-space:pre-wrap;line-height:1.7;background:var(--surface-2);border-radius:var(--r-md);padding:16px}
    .mist{padding:14px 0;border-bottom:1px solid var(--line)}
    .mist:last-child{border-bottom:0}
    @media (max-width:900px){.exam-bar{top:64px}}`;
  function injectCSS(id, css) { if (!document.getElementById(id)) { const s = document.createElement("style"); s.id = id; s.textContent = css; document.head.appendChild(s); } }

  function prepItem(it) {
    const c = Object.assign({}, it);
    if (c.type === "choice" || (!c.type && c.options)) {
      c.type = "choice";
      const opts = (c.options || []).map(txt);
      c.correctText = typeof c.answer === "number" ? opts[c.answer] : txt(c.answer);
      c.opts = PK.shuffle(opts);
    } else if (c.type === "input") {
      c.accepted = (Array.isArray(c.answer) ? c.answer : [c.answer]).map(txt);
      c.correctText = c.accepted[0];
    } else if (c.type === "order") {
      c.tokens = c.words || String(c.answer).replace(/[.!?]$/, "").split(/\s+/);
      c.shuffled = PK.shuffle(c.tokens.map((w, k) => ({ w, k })));
      c.correctText = txt(c.answer);
    } else if (c.type === "match") {
      c.pairs = (c.pairs || []).map((pr) => [txt(pr[0]), txt(pr[1])]);
      c.rights = PK.shuffle(c.pairs.map((pr, k) => ({ t: pr[1], k })));
      c.correctText = c.pairs.map((pr) => pr[0] + " — " + pr[1]).join("; ");
    } else return null;
    return c;
  }

  function itemHTML(it, gi, n) {
    const q = `<div class="qtext"><span class="qn">${n}.</span><div class="grow">${it.kind ? `<div class="tiny muted">${PK.esc(txt(it.kind))}</div>` : ""}${rich(it.q)}</div>${it.say ? PK.sayBtn(txt(it.say)) : ""}</div>`;
    let body = "";
    if (it.type === "choice") {
      body = `<div class="opts ${it.opts.length === 4 && it.opts.every((o) => o.length < 22) ? "two" : ""}">${it.opts.map((o, k) => `<label class="opt exam-opt"><input type="radio" name="g${gi}" value="${k}"/><span class="k">${k + 1}</span><span>${PK.esc(o)}</span></label>`).join("")}</div>`;
    } else if (it.type === "input") {
      body = `<input class="input" data-in autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${PK.attr(PK.t("ex.typeAnswer"))}" aria-label="${PK.attr(plain(it.q))}"/>`;
    } else if (it.type === "order") {
      body = `<div class="tokens" data-built aria-live="polite"></div><div class="tokens pool" data-pool>${it.shuffled.map((o) => `<button type="button" class="token" data-t="${o.k}">${PK.esc(o.w)}</button>`).join("")}</div><p class="tiny muted" style="margin:0">${t("exm.orderHint")}</p>`;
    } else if (it.type === "match") {
      body = `<div class="stack" style="gap:8px">${it.pairs.map((pr, k) => `<div class="row nowrap small"><b class="grow">${PK.esc(pr[0])}</b><select class="select" style="max-width:55%" data-match="${k}"><option value="">${t("exm.choose")}</option>${it.rights.map((r) => `<option value="${r.k}">${PK.esc(r.t)}</option>`).join("")}</select></div>`).join("")}</div>`;
    }
    return `<div class="exq" data-gi="${gi}">${q}${body}</div>`;
  }

  /** read the answer of one item from the DOM → {given, answered, ok} */
  function gradeItem(it, box) {
    if (it.type === "choice") {
      const r = box.querySelector("input[type=radio]:checked");
      const given = r ? it.opts[+r.value] : "";
      return { given, answered: !!r, ok: !!r && PK.norm(given) === PK.norm(it.correctText) };
    }
    if (it.type === "input") {
      const v = box.querySelector("[data-in]").value.trim();
      let ok = !!v && PK.same(v, it.accepted);
      if (!ok && v) ok = it.accepted.some((a) => PK.norm(a).length > 5 && PK.lev(v, a) === 1);
      return { given: v, answered: !!v, ok };
    }
    if (it.type === "order") {
      const seq = Array.from(box.querySelectorAll("[data-built] .token")).map((b) => it.tokens[+b.dataset.t]);
      const given = seq.join(" ");
      return { given, answered: seq.length > 0, ok: seq.length > 0 && (PK.same(given, it.answer) || (it.alt ? PK.same(given, it.alt) : false)) };
    }
    if (it.type === "match") {
      const sels = Array.from(box.querySelectorAll("[data-match]"));
      const answered = sels.some((s) => s.value !== "");
      const ok = sels.every((s) => s.value === s.dataset.match);
      const given = sels.map((s) => it.pairs[+s.dataset.match][0] + " — " + (s.value !== "" ? it.pairs[+s.value][1] : "?")).join("; ");
      return { given, answered, ok };
    }
    return { given: "", answered: false, ok: false };
  }

  PK.page("exam", {
    hidden: true,
    render(el, params) {
      injectCSS("pk-css-exam", EXAM_CSS);
      const lid = PK.LEVEL_IDS.includes(params[0]) ? params[0] : null;
      const bank = lid ? bankOf(lid) : null;
      const backBtn = `<a class="btn btn-ghost btn-sm" href="#/exams">${PK.icon("arrow-left")}${t("exm.back")}</a>`;
      const stop = (msg, extra) => { el.innerHTML = `<div class="mb16">${backBtn}</div><div class="empty">${PK.icon("lock")}<p>${PK.esc(msg)}</p>${extra || ""}</div>`; };
      if (!lid || !bank) { stop(PK.t("exm.notFound")); return; }
      if (!PK.canLevel(lid)) { stop(PK.t("exm.lockedHint")); return; }
      if (planLocked(lid)) { stop(PK.t("ui.upgrade") + ": Plus", `<a class="btn btn-soft mt12" href="#/pricing">${PK.icon("gem")}${t("exm.toPricing")}</a>`); return; }

      let timer = null, alive = true, submitted = false, deadline = 0;
      const srOK = !!PK.SR && Array.isArray(bank.speaking) && bank.speaking.length > 0;

      /* ---------- build sections ---------- */
      const prepAll = (arr) => (arr || []).map(prepItem).filter(Boolean);
      const sections = [];
      if (bank.vocab && bank.vocab.length) sections.push({ id: "vocab", items: PK.sample(prepAll(bank.vocab), 10) });
      if (bank.grammar && bank.grammar.length) sections.push({ id: "grammar", items: PK.sample(prepAll(bank.grammar), 10) });
      if (bank.reading && bank.reading.en) sections.push({ id: "reading", text: bank.reading.en, title: bank.reading.title, items: PK.shuffle(prepAll(bank.reading.questions)) });
      if (bank.listening && bank.listening.lines && bank.listening.lines.length) sections.push({ id: "listening", lines: bank.listening.lines, items: PK.shuffle(prepAll(bank.listening.questions)), plays: 0 });
      if (bank.translation && bank.translation.length) sections.push({ id: "translation", trans: PK.sample(bank.translation, 3) });
      if (bank.writing) sections.push({ id: "writing", prompt: bank.writing, minWords: bank.writing.minWords || 40 });
      if (srOK) sections.push({ id: "speaking", sentences: PK.sample(bank.speaking, Math.min(3, bank.speaking.length)), results: [] });
      const speakingSkipped = !srOK && Array.isArray(bank.speaking) && bank.speaking.length > 0;
      const minutes = TIME[lid] || 30;

      /* ---------- intro ---------- */
      function intro() {
        const secList = sections.map((s) => `<div class="row nowrap small" style="gap:10px">${PK.icon(SEC_ICON[s.id])}<span class="grow">${t("exm.sec." + s.id)}</span><span class="tiny muted num">${s.items ? s.items.length : s.trans ? s.trans.length : s.sentences ? s.sentences.length : 1}</span></div>`).join("");
        el.innerHTML = `<div class="mb16">${backBtn}</div>
          <div class="page-head"><div><h1>${t("exm.introTitle")} <span class="hl">${lid}</span></h1><p>${PK.esc(levelName(lid))}</p></div></div>
          <div class="grid g2">
            <div class="card pad-lg stack">
              <div class="row nowrap">${PK.icon("timer")}<span>${t("exm.introTime", { n: minutes })}</span></div>
              <div class="row nowrap">${PK.icon("target")}<span>${t("exm.rules")}</span></div>
              <div class="row nowrap">${PK.icon("eye")}<span>${t("exm.introNoFeedback")}</span></div>
              ${speakingSkipped ? `<div class="callout warn">${PK.icon("triangle-alert")}<div>${t("exm.introNoMic")}</div></div>` : srOK ? `<div class="row nowrap">${PK.icon("mic")}<span>${t("exm.introMic")}</span></div>` : ""}
              <div><button class="btn btn-primary btn-lg" data-begin>${PK.icon("play")}${t("exm.start")}</button></div>
            </div>
            <div class="card"><div class="card-head"><h3>${t("exm.introSections")}</h3></div><div class="stack">${secList}</div></div>
          </div>`;
        PK.icons(el);
        el.querySelector("[data-begin]").onclick = begin;
      }

      /* ---------- exam form ---------- */
      let all = []; // flat list of graded items {sec, it, gi}
      function begin() {
        all = []; let gi = 0;
        const secHTML = sections.map((s, si) => {
          let inner = "";
          if (s.items) {
            let pre = "";
            if (s.id === "reading") pre = `${s.title ? `<h3 class="mb8">${PK.esc(txt(s.title))}</h3>` : ""}<div class="exam-text mb16">${PK.esc(s.text)}</div>`;
            if (s.id === "listening") pre = `<div class="row mb16">${PK.ttsSupported() ? `<button type="button" class="btn btn-soft" data-play>${PK.icon("volume-2")}${t("exm.listen")}</button><span class="small muted" data-plays>${t("exm.playsLeft", { n: MAX_PLAYS })}</span>` : `<div class="callout warn">${PK.icon("triangle-alert")}<div>${t("exm.noTts")}</div></div>`}</div>`;
            inner = pre + s.items.map((it, k) => { const h = itemHTML(it, gi, k + 1); all.push({ sec: s.id, it, gi }); gi++; return h; }).join("");
          } else if (s.trans) {
            inner = s.trans.map((tr, k) => `<div class="exq"><div class="qtext"><span class="qn">${k + 1}.</span><div class="grow">${PK.esc(tr.en)}</div>${PK.sayBtn(tr.en)}</div><textarea class="textarea" style="min-height:72px" data-tr="${k}" placeholder="${PK.attr(PK.t("exm.transPlace"))}"></textarea></div>`).join("");
          } else if (s.id === "writing") {
            inner = `<p>${rich(s.prompt)}</p><textarea class="textarea" style="min-height:180px" data-writing spellcheck="false" placeholder="${PK.attr(PK.t("exm.writePlace"))}"></textarea><div class="tiny muted mt8 num" data-wc>${t("exm.wordCount", { n: 0, m: s.minWords })}</div>`;
          } else if (s.id === "speaking") {
            inner = s.sentences.map((sen, k) => `<div class="exq" data-sp="${k}"><div class="qtext"><span class="qn">${k + 1}.</span><div class="grow" style="font-size:17px">${PK.esc(sen)}</div>${PK.sayBtn(sen)}</div><div class="row"><button type="button" class="btn btn-sm" data-rec="${k}">${PK.icon("mic")}${t("exm.record")}</button><span class="small soft-text" data-heard="${k}"></span></div></div>`).join("");
          }
          return `<section class="card mt16" id="exsec-${s.id}"><div class="card-head"><h2>${PK.icon(SEC_ICON[s.id])}<span class="tiny muted num">${si + 1}</span> ${t("exm.sec." + s.id)}</h2></div>${inner}</section>`;
        }).join("");

        el.innerHTML = `
          <div class="page-head"><div><h1>${t("exm.introTitle")} <span class="hl">${lid}</span></h1><p>${PK.esc(levelName(lid))}</p></div></div>
          <div class="exam-bar"><span class="small soft-text">${t("exm.timeLeft")}</span><span class="timer" data-timer>${PK.fmtDur(minutes * 60)}</span><span class="spacer" style="flex:1"></span>
            <div class="chips scroll" style="max-width:100%">${sections.map((s) => `<a class="chip" href="#exsec-${s.id}" data-jump="${s.id}">${t("exm.sec." + s.id)}</a>`).join("")}</div></div>
          <form data-exam novalidate>${secHTML}
            <div class="row mt24" style="justify-content:flex-end"><button class="btn btn-primary btn-lg" type="submit">${PK.icon("send")}${t("exm.submit")}</button></div>
          </form>`;
        PK.icons(el);
        const form = el.querySelector("[data-exam]");

        // in-page section links (do not change the route)
        el.querySelectorAll("[data-jump]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); const sec = el.querySelector("#exsec-" + a.dataset.jump); if (sec) window.scrollTo({ top: sec.getBoundingClientRect().top + window.scrollY - 130, behavior: "smooth" }); }));
        // radio highlight
        form.addEventListener("change", (e) => { if (e.target.type === "radio") form.querySelectorAll(`input[name="${e.target.name}"]`).forEach((r) => r.closest(".exam-opt").classList.toggle("on", r.checked)); });
        // order tokens
        form.addEventListener("click", (e) => {
          const tk = e.target.closest(".token"); if (!tk || submitted) return;
          const box = tk.closest(".exq"); if (!box) return;
          const built = box.querySelector("[data-built]"), pool = box.querySelector("[data-pool]");
          if (tk.parentElement === pool) { if (tk.classList.contains("used")) return; tk.classList.add("used"); const c = document.createElement("button"); c.type = "button"; c.className = "token"; c.textContent = tk.textContent; c.dataset.t = tk.dataset.t; built.appendChild(c); }
          else if (tk.parentElement === built) { const p = pool.querySelector(`.token[data-t="${tk.dataset.t}"]`); if (p) p.classList.remove("used"); tk.remove(); }
        });
        // word counter
        const wta = form.querySelector("[data-writing]");
        if (wta) { const s = sections.find((x) => x.id === "writing"); wta.addEventListener("input", () => { const n = words(wta.value); const wc = form.querySelector("[data-wc]"); wc.textContent = PK.t("exm.wordCount", { n, m: s.minWords }); wc.style.color = n >= s.minWords ? "var(--ok)" : ""; }); }
        // listening
        const playBtn = form.querySelector("[data-play]");
        if (playBtn) {
          const ls = sections.find((x) => x.id === "listening");
          playBtn.onclick = async () => {
            if (ls.plays >= MAX_PLAYS || playBtn.disabled) return;
            ls.plays++; playBtn.disabled = true;
            const left = MAX_PLAYS - ls.plays;
            const info = form.querySelector("[data-plays]");
            for (const ln of ls.lines) {
              if (!alive || submitted) break;
              await PK.speak(ln.en, { lang: ln.s === "B" ? "en-GB" : PK.prefs().accent });
            }
            if (!alive) return;
            info.textContent = left > 0 ? PK.t("exm.playsLeft", { n: left }) : PK.t("exm.noPlays");
            playBtn.disabled = left <= 0 || submitted;
          };
        }
        // speaking
        const sp = sections.find((x) => x.id === "speaking");
        if (sp) form.querySelectorAll("[data-rec]").forEach((b) => (b.onclick = async () => {
          if (submitted) return;
          const k = +b.dataset.rec; const out = form.querySelector(`[data-heard="${k}"]`);
          form.querySelectorAll("[data-rec]").forEach((x) => (x.disabled = true));
          out.textContent = PK.t("exm.listening");
          try {
            PK.stopSpeak();
            const r = await PK.listen(PK.prefs().accent);
            const target = sp.sentences[k];
            const cands = [r.text].concat(r.alternatives || []);
            const best = Math.max(...cands.map((c) => overlap(c, target)));
            sp.results[k] = { text: r.text, score: Math.round(best * 100) };
            if (alive) out.innerHTML = `${t("exm.heard")}: <b>${PK.esc(r.text)}</b>`;
          } catch (err) {
            if (alive) out.textContent = PK.t("exm.micError");
          }
          if (alive && !submitted) form.querySelectorAll("[data-rec]").forEach((x) => (x.disabled = false));
        }));

        form.addEventListener("submit", async (e) => {
          e.preventDefault(); if (submitted) return;
          const unanswered = countUnanswered(form);
          if (unanswered > 0) { const ok = await PK.confirm(PK.t("exm.confirmTitle"), PK.t("exm.confirmText", { n: unanswered })); if (!ok || submitted || !alive) return; }
          finish(false);
        });

        // timer
        deadline = Date.now() + minutes * 60 * 1000;
        const tick = () => {
          const left = Math.max(0, Math.round((deadline - Date.now()) / 1000));
          const tEl = el.querySelector("[data-timer]");
          if (tEl) { tEl.textContent = PK.fmtDur(left); tEl.classList.toggle("low", left <= 60); }
          if (left <= 0) { clearInterval(timer); timer = null; if (!submitted) { PK.toast(PK.t("exm.timeUp"), "timer"); finish(true); } }
        };
        timer = setInterval(tick, 1000);
        window.scrollTo(0, 0);
      }

      function countUnanswered(form) {
        let n = 0;
        all.forEach((a) => { const box = form.querySelector(`[data-gi="${a.gi}"]`); if (box && !gradeItem(a.it, box).answered) n++; });
        form.querySelectorAll("[data-tr]").forEach((ta) => { if (!ta.value.trim()) n++; });
        const w = form.querySelector("[data-writing]"); if (w && !w.value.trim()) n++;
        return n;
      }

      async function finish() {
        if (submitted || !alive) return;
        submitted = true;
        if (timer) { clearInterval(timer); timer = null; }
        PK.stopSpeak();
        if (PK.stopListen) PK.stopListen(); else { try { PK._recognizer && PK._recognizer.abort(); } catch (e) {} }
        const form = el.querySelector("[data-exam]");
        if (!form) return;

        const mistakes = []; const parts = {}; const notes = [];
        const per = {}; SEC_ORDER.forEach((id) => (per[id] = { ok: 0, total: 0 }));

        // objective items
        all.forEach((a) => {
          const box = form.querySelector(`[data-gi="${a.gi}"]`); const g = gradeItem(a.it, box);
          per[a.sec].total++; if (g.ok) per[a.sec].ok++;
          const m = { sec: a.sec, cat: a.it.cat || SEC_CAT[a.sec], q: plain(a.it.q) + (a.it.say && !/[a-z]/i.test(plain(a.it.q)) ? " — " + txt(a.it.say) : ""), given: g.given, correct: a.it.correctText, explain: a.it.explain ? txt(a.it.explain) : "" };
          PK.answer(a.it.skill || SEC_SKILL[a.sec], g.ok, { cat: m.cat, q: m.q, given: m.given, correct: m.correct, explain: plain(m.explain) });
          if (!g.ok) mistakes.push(m);
        });
        // translation
        const ts = sections.find((s) => s.id === "translation");
        if (ts) form.querySelectorAll("[data-tr]").forEach((ta) => {
          const tr = ts.trans[+ta.dataset.tr]; const v = ta.value.trim();
          const acc = (tr.answers || []).concat(tr.kk || []).map(txt).filter(Boolean);
          const ok = !!v && (PK.same(v, acc) || acc.some((x) => overlap(v, x) >= 0.7));
          per.translation.total++; if (ok) per.translation.ok++;
          const m = { sec: "translation", cat: "translation", q: tr.en, given: v, correct: acc[0] || "", explain: acc.length > 1 ? acc.slice(1, 3).join(" · ") : "" };
          PK.answer("translation", ok, { cat: "translation", q: m.q, given: v, correct: m.correct, explain: m.explain });
          if (!ok) mistakes.push(m);
        });

        SEC_ORDER.forEach((id) => { if (per[id].total) parts[id] = Math.round((per[id].ok / per[id].total) * 100); });

        // show "checking" state
        const btn = form.querySelector("[type=submit]");
        if (btn) { btn.disabled = true; btn.innerHTML = PK.esc(PK.t("exm.checking")); }
        form.querySelectorAll("input, textarea, select, button").forEach((x) => (x.disabled = true));

        // writing
        const ws = sections.find((s) => s.id === "writing");
        if (ws) {
          const text = (form.querySelector("[data-writing]") || {}).value || "";
          const n = words(text); const lenF = Math.min(1, n / ws.minWords);
          let score = 0;
          if (n === 0) { score = 0; }
          else {
            try {
              const matches = await Promise.race([PK.api.check(text), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 10000))]);
              const errs = matches.filter((m) => PK.api.category(m) !== "style");
              const quality = PK.clamp(1 - (errs.length / Math.max(1, n)) * 5, 0, 1);
              score = Math.round(100 * lenF * (0.3 + 0.7 * quality));
              notes.push(PK.t("exm.writingOnline"));
              errs.slice(0, 6).forEach((m) => {
                const ctx = m.context ? m.context.text.substr(m.context.offset, m.context.length) : text.substr(m.offset, m.length);
                const fix = m.replacements && m.replacements[0] ? m.replacements[0].value : "";
                const mm = { sec: "writing", cat: PK.api.category(m) === "spelling" ? "spelling" : "grammar", q: PK.t("exm.writingErr") + ": " + ctx, given: ctx, correct: fix, explain: m.message || "" };
                mistakes.push(mm); PK.addMistake({ cat: mm.cat, q: mm.q, given: mm.given, correct: mm.correct, explain: mm.explain });
              });
            } catch (err) {
              score = Math.round(100 * lenF);
              notes.push(PK.t("exm.writingOffline"));
            }
          }
          if (!alive) return;
          parts.writing = score;
          PK.answer("writing", score >= PASS);
        }
        // speaking
        const sp = sections.find((x) => x.id === "speaking");
        if (sp) {
          const scores = sp.sentences.map((sen, k) => { const r = sp.results[k]; const sc = r ? r.score : 0; PK.answer("speaking", sc >= 70, { cat: "pronunciation", q: sen, given: r ? r.text : "", correct: sen, explain: "" }); if (sc < 70) mistakes.push({ sec: "speaking", cat: "pronunciation", q: sen, given: r ? r.text : "", correct: sen, explain: "" }); return sc; });
          parts.speaking = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
        }
        if (speakingSkipped) notes.push(PK.t("exm.speakingSkipped"));

        const vals = Object.values(parts);
        const score = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
        const passed = score >= PASS;
        const p = PK.P();
        const rec = { id: PK.uid(), level: lid, score, date: new Date().toISOString(), passed, parts };
        p.exams.push(rec); PK.save();
        PK.award(Math.round(score / 5) + (passed ? 50 : 0), null);

        // unlock next level
        let levelUp = null;
        const me = PK.me();
        if (passed && me && me.role === "student" && me.level === lid) {
          const next = PK.LEVEL_IDS[PK.levelIdx(lid) + 1];
          if (next) { PK.updateUser(me.id, { level: next }); levelUp = next; }
        }
        PK.checkAchievements();
        if (passed) PK.confetti();
        showResult(rec, mistakes, notes, levelUp);
      }

      function showResult(rec, mistakes, notes, levelUp) {
        const parts = rec.parts;
        const secRows = sections.map((s) => s.id).concat(speakingSkipped ? ["speaking"] : []).map((id) => {
          const v = parts[id];
          return `<div class="row nowrap small" style="gap:12px">${PK.icon(SEC_ICON[id])}<span style="min-width:130px">${t("exm.sec." + id)}</span><div class="grow">${PK.bar(v == null ? 0 : v, "thin")}</div><b class="num" style="min-width:56px;text-align:right">${v == null ? `<span class="muted" style="font-weight:500">${t("exm.skipped")}</span>` : v + "%"}</b></div>`;
        }).join("");
        const weak = Object.keys(parts).filter((id) => parts[id] < PASS).sort((a, b) => parts[a] - parts[b]).slice(0, 3);
        const recs = weak.length ? weak.map((id) => `<div class="row between small"><span>${t("exm.recText", { s: PK.t("exm.sec." + id), n: parts[id] })}</span><a class="btn btn-sm" href="#/${SEC_LINK[id]}">${t("exm.go")}${PK.icon("arrow-right")}</a></div>`).join("") : `<p class="small soft-text" style="margin:0">${t("exm.recGood")}</p>`;
        const mist = mistakes.length ? mistakes.map((m) => `<div class="mist"><div class="row between"><span class="badge">${t("exm.sec." + m.sec)}</span></div>
            <p class="mt8" style="font-weight:600">${PK.esc(m.q)}</p>
            <p class="small" style="margin:2px 0"><span class="muted">${t("exm.yourAnswer")}:</span> <span style="color:var(--bad)">${m.given ? PK.esc(m.given) : `<i>${t("exm.noAnswer")}</i>`}</span></p>
            ${m.correct ? `<p class="small" style="margin:2px 0"><span class="muted">${t("exm.correct")}:</span> <b style="color:var(--ok)">${PK.esc(m.correct)}</b></p>` : ""}
            ${m.explain ? `<p class="small soft-text" style="margin:4px 0 0">${rich(m.explain)}</p>` : ""}</div>`).join("") : `<p class="small soft-text">${t("exm.noMistakes")}</p>`;
        const ls = sections.find((s) => s.id === "listening");
        el.innerHTML = `
          <div class="mb16">${backBtn}</div>
          <div class="page-head"><div><h1>${t("exm.introTitle")} <span class="hl">${lid}</span></h1><p>${PK.esc(levelName(lid))}</p></div></div>
          <div class="card pad-lg"><div class="row" style="gap:24px">${PK.ring(rec.score, 140, rec.score + "%")}
            <div class="grow"><h2>${t(rec.passed ? "exm.resultPass" : "exm.resultFail")}</h2><p class="soft-text mt8">${t("exm.resultSub", { n: rec.score })}</p>
            ${levelUp ? `<div class="callout mt12">${PK.icon("graduation-cap")}<div>${t("exm.levelUp", { lvl: levelUp })}</div></div>` : ""}
            <div class="row mt16"><button class="btn" data-again>${PK.icon("rotate-ccw")}${t("exm.retake")}</button>${rec.passed ? `<a class="btn btn-primary" href="#/certificate/${lid}">${PK.icon("award")}${t("exm.cert")}</a>` : ""}<a class="btn btn-ghost" href="#/exams">${t("exm.back")}</a></div></div></div></div>
          <div class="grid g2 mt16">
            <div class="card"><div class="card-head"><h3>${t("exm.sections")}</h3></div><div class="stack">${secRows}</div>
              ${notes.length ? `<div class="stack mt16" style="gap:8px">${notes.map((n) => `<div class="callout">${PK.icon("info")}<div>${PK.esc(n)}</div></div>`).join("")}</div>` : ""}</div>
            <div class="card"><div class="card-head"><h3>${t("exm.recs")}</h3></div><div class="stack">${recs}</div>
              ${ls ? `<details class="mt16"><summary class="small" style="cursor:pointer;font-weight:600">${t("exm.transcript")}</summary><div class="exam-text mt8 small">${ls.lines.map((l) => (l.s ? PK.esc(l.s) + ": " : "") + PK.esc(l.en)).join("\n")}</div></details>` : ""}</div>
          </div>
          <div class="card mt16"><div class="card-head"><h3>${t("exm.mistakes")}</h3><span class="badge num">${mistakes.length}</span></div>${mist}</div>`;
        PK.icons(el);
        el.querySelector("[data-again]").onclick = () => PK.router.render();
        window.scrollTo(0, 0);
      }

      intro();
      return () => {
        alive = false;
        if (timer) { clearInterval(timer); timer = null; }
        PK.stopSpeak();
        if (PK.stopListen) PK.stopListen(); else { try { PK._recognizer && PK._recognizer.abort(); } catch (e) {} }
      };
    },
  });

  /* ======================= certificate ======================= */
  const CERT_CSS = `
    .cert-frame{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);padding:12px;box-shadow:var(--shadow-md)}
    .cert-frame canvas{width:100%;height:auto;display:block;border-radius:8px}
    .cert-wait{aspect-ratio:1754/1240;display:grid;place-items:center;color:var(--ink-3)}`;
  const LOGO_PATH = "M55 36h82a64 64 0 0 1 0 128h-34v56l-24-20-24 20zM103 84v32h34a16 16 0 0 0 0-32z";

  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function fit(ctx, text, weight, size, family, maxW) { let s = size; do { ctx.font = `${weight} ${s}px ${family}`; if (ctx.measureText(text).width <= maxW) break; s -= 2; } while (s > 12); return s; }

  let uniImg = null; // cached wide university logo (null = not tried, false = unavailable)
  function loadUniLogo() {
    if (uniImg !== null) return Promise.resolve(uniImg);
    return new Promise((res) => {
      const img = new Image(); let done = false;
      const fin = (ok) => { if (done) return; done = true; uniImg = ok && img.naturalWidth ? img : false; res(uniImg); };
      img.onload = () => fin(true); img.onerror = () => fin(false);
      setTimeout(() => fin(false), 5000);
      img.src = "assets/university-logo.png";
    });
  }
  async function drawCertificate(canvas, d, withUni) {
    const W = 1754, H = 1240; canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    try {
      if (document.fonts && document.fonts.load) await Promise.all(["600 64px Poppins", "500 32px Poppins", "700 80px Manrope", "600 30px Manrope", "500 26px Manrope", "400 20px Manrope"].map((f) => document.fonts.load(f, "AaБбӘә")));
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
    } catch (e) { /* system fonts fallback */ }
    const P = "Poppins, Manrope, sans-serif", M = "Manrope, 'Segoe UI', sans-serif";
    // paper
    ctx.fillStyle = "#FFF8FB"; ctx.fillRect(0, 0, W, H);
    let g = ctx.createRadialGradient(W - 120, 80, 10, W - 120, 80, 620); g.addColorStop(0, "rgba(249,168,212,0.45)"); g.addColorStop(1, "rgba(249,168,212,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    g = ctx.createRadialGradient(100, H - 60, 10, 100, H - 60, 560); g.addColorStop(0, "rgba(243,232,255,0.9)"); g.addColorStop(1, "rgba(243,232,255,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // borders
    ctx.lineWidth = 6; ctx.strokeStyle = "#BE185D"; rrect(ctx, 44, 44, W - 88, H - 88, 28); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = "#F9A8D4"; rrect(ctx, 66, 66, W - 132, H - 132, 18); ctx.stroke();
    // ribbon bookmark
    ctx.fillStyle = "#BE185D"; ctx.beginPath(); ctx.moveTo(W - 230, 44); ctx.lineTo(W - 170, 44); ctx.lineTo(W - 170, 230); ctx.lineTo(W - 200, 205); ctx.lineTo(W - 230, 230); ctx.closePath(); ctx.fill();
    // university lockup (top left) — skipped if it fails to load or would taint the canvas
    if (withUni !== false) { const img = await loadUniLogo(); if (img) { const sc = Math.min(60 / img.naturalHeight, 300 / img.naturalWidth); try { ctx.drawImage(img, 108, 100, img.naturalWidth * sc, img.naturalHeight * sc); } catch (e) {} } }
    // logo + brand
    ctx.save(); ctx.translate(W / 2 - 205, 112); ctx.scale(0.42, 0.42); ctx.fillStyle = "#BE185D"; ctx.fill(new Path2D(LOGO_PATH), "evenodd"); ctx.restore();
    ctx.fillStyle = "#2B1D24"; ctx.font = `600 46px ${P}`; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.fillText("Pinklish Academy", W / 2 - 92, 178);
    ctx.textAlign = "center";
    ctx.fillStyle = "#9D174D"; fit(ctx, "Certificate of achievement", 600, 78, P, W - 360); ctx.fillText("Certificate of achievement", W / 2, 318);
    ctx.fillStyle = "#6E5A64"; ctx.font = `500 28px ${M}`; ctx.fillText(d.certifies, W / 2, 392);
    // name with highlighter
    const ns = fit(ctx, d.name, 700, 84, M, W - 420); ctx.font = `700 ${ns}px ${M}`;
    const nw = ctx.measureText(d.name).width;
    ctx.fillStyle = "#FFD6E7"; rrect(ctx, W / 2 - nw / 2 - 16, 470 - ns * 0.36, nw + 32, ns * 0.4, 6); ctx.fill();
    ctx.fillStyle = "#2B1D24"; ctx.fillText(d.name, W / 2, 478);
    ctx.fillStyle = "#6E5A64"; ctx.font = `500 28px ${M}`; ctx.fillText(d.passedText, W / 2, 552);
    ctx.fillStyle = "#BE185D"; fit(ctx, d.levelLine, 600, 58, P, W - 360); ctx.fillText(d.levelLine, W / 2, 636);
    if (d.levelSub) { ctx.fillStyle = "#9E8A94"; ctx.font = `500 26px ${M}`; ctx.fillText(d.levelSub, W / 2, 680); }
    // facts
    const facts = [[d.lScore, d.score], [d.lDate, d.date], [d.lNumber, d.number]];
    const fx = [W / 2 - 400, W / 2, W / 2 + 400];
    facts.forEach((f, i) => { ctx.fillStyle = "#9E8A94"; ctx.font = `500 22px ${M}`; ctx.fillText(f[0], fx[i], 772); ctx.fillStyle = "#2B1D24"; fit(ctx, f[1], 600, 34, M, 340); ctx.fillText(f[1], fx[i], 818); });
    ctx.strokeStyle = "rgba(43,29,36,0.12)"; ctx.lineWidth = 2; [W / 2 - 200, W / 2 + 200].forEach((x) => { ctx.beginPath(); ctx.moveTo(x, 750); ctx.lineTo(x, 830); ctx.stroke(); });
    // seal
    const sx = W / 2, sy = 960;
    ctx.fillStyle = "#FFF0F6"; ctx.beginPath(); ctx.arc(sx, sy, 78, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#EC4899"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(sx, sy, 78, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([4, 6]); ctx.beginPath(); ctx.arc(sx, sy, 64, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "#BE185D"; ctx.font = `600 50px ${P}`; ctx.fillText(d.level, sx, sy + 12); ctx.font = `500 16px ${P}`; ctx.fillText("PINKLISH", sx, sy + 40);
    // signatures
    const sig = (x, name, role) => {
      ctx.strokeStyle = "rgba(43,29,36,0.35)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 230, 980); ctx.lineTo(x + 230, 980); ctx.stroke();
      ctx.fillStyle = "#2B1D24"; fit(ctx, name, 600, 28, M, 460); ctx.fillText(name, x, 965);
      ctx.fillStyle = "#9E8A94"; ctx.font = `500 22px ${M}`; ctx.fillText(role, x, 1014);
    };
    sig(W / 2 - 520, d.founder, d.lFounder);
    sig(W / 2 + 520, d.teacher, d.lTeacher);
    // university + disclaimer
    ctx.fillStyle = "#6E5A64"; fit(ctx, d.uni, 600, 24, M, W - 300); ctx.fillText(d.uni, W / 2, 1100);
    ctx.fillStyle = "#9E8A94"; fit(ctx, d.disclaimer, 400, 19, M, W - 300); ctx.fillText(d.disclaimer, W / 2, 1140);
    // sample watermark
    if (d.sample) { ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-0.28); ctx.fillStyle = "rgba(190,24,93,0.10)"; ctx.font = `600 220px ${P}`; ctx.fillText(d.sample, 0, 60); ctx.restore(); }
    return canvas;
  }

  PK.page("certificate", {
    hidden: true,
    render(el, params) {
      injectCSS("pk-css-certificate", CERT_CSS);
      const me = PK.me(); const isT = PK.isTeacher();
      const lid = PK.LEVEL_IDS.includes(params[0]) ? params[0] : null;
      let user = me; let prog = PK.P();
      if (isT && params[1]) { const u = PK.userById(params[1]); if (u) { user = u; prog = u.id === me.id ? PK.P() : PK.progressOf(u.id); } }
      const back = `<a class="btn btn-ghost btn-sm" href="${isT && user.id !== me.id ? "#/teacher" : "#/exams"}">${PK.icon("arrow-left")}${PK.esc(isT && user.id !== me.id ? PK.t("nav.teacher") : PK.t("exm.back"))}</a>`;
      if (!lid) { el.innerHTML = `<div class="mb16">${back}</div><div class="empty">${PK.icon("award")}<p>${t("exm.notFound")}</p></div>`; return; }
      const passedList = (prog.exams || []).filter((e) => e.level === lid && e.passed).sort((a, b) => (b.score || 0) - (a.score || 0));
      const exam = passedList[0] || null;
      if (!exam && !isT) {
        el.innerHTML = `<div class="mb16">${back}</div><div class="empty">${PK.icon("lock")}<p>${t("cert.notPassed")}</p>${PK.canLevel(lid) ? `<a class="btn btn-primary mt12" href="#/exam/${lid}">${t("cert.toExam")}</a>` : ""}</div>`;
        return;
      }
      const teacher = PK.teacher();
      const L = PK.level(lid);
      const date = exam ? new Date(exam.date) : new Date();
      const number = exam ? `PK-${lid}-${date.getFullYear()}-${String(exam.id || "").replace(/[^a-z0-9]/gi, "").slice(-6).toUpperCase()}` : `PK-${lid}-${date.getFullYear()}-000000`;
      const data = {
        name: user.name, level: lid, levelLine: `${lid} · ${L.name}`, levelSub: PK.lang === "en" ? "" : PK.T(L),
        certifies: PK.t("cert.certifies"), passedText: PK.t("cert.passedText"),
        lScore: PK.t("cert.score"), lDate: PK.t("cert.date"), lNumber: PK.t("cert.number"),
        score: exam ? Math.round(exam.score) + "%" : "—", date: PK.fmtDate(date.toISOString()), number,
        founder: PK.FOUNDER.name, lFounder: PK.t("cert.founder"), teacher: (teacher && teacher.name) || "—", lTeacher: PK.t("cert.teacher"),
        uni: PK.UNI.short + " · " + PK.t("cert.group") + " " + (user.group || PK.FOUNDER.group), disclaimer: PK.t("cert.disclaimer"),
        sample: exam ? "" : PK.t("cert.sample"),
      };
      el.innerHTML = `<div class="mb16">${back}</div>
        <div class="page-head"><div><h1>${t("cert.title1")} <span class="hl">${t("cert.title2")}</span></h1><p>${t("cert.sub")}</p></div>
          <div class="actions"><button class="btn btn-primary" data-dl disabled>${PK.icon("download")}${t("cert.download")}</button></div></div>
        ${exam ? "" : `<div class="callout warn mb16">${PK.icon("triangle-alert")}<div>${t("cert.sampleNote")}</div></div>`}
        <div class="cert-frame" data-frame><div class="cert-wait small">${t("cert.preparing")}</div></div>
        <p class="tiny muted mt12">${t("cert.disclaimer")}</p>`;
      let alive = true;
      const canvas = document.createElement("canvas");
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", `Pinklish Academy — ${user.name} — ${lid} — ${data.score}`);
      drawCertificate(canvas, data).then(() => {
        if (!alive) return;
        const frame = el.querySelector("[data-frame]"); frame.innerHTML = ""; frame.appendChild(canvas);
        const btn = el.querySelector("[data-dl]"); btn.disabled = false;
        btn.onclick = async () => {
          const fname = `Pinklish-certificate-${lid}-${String(user.login || "student").replace(/[^a-z0-9_-]/gi, "")}`;
          let url;
          try { url = canvas.toDataURL("image/png"); }
          catch (e) {
            // file:// pages: the PNG logo taints the canvas — redraw without it and try again
            try { await drawCertificate(canvas, data, false); url = canvas.toDataURL("image/png"); } catch (e2) { PK.toast(PK.t("ui.error"), "triangle-alert"); return; }
          }
          if (window.jspdf && window.jspdf.jsPDF) {
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
            let jpg = url; try { jpg = canvas.toDataURL("image/jpeg", 0.92); } catch (e) { /* keep PNG */ }
            pdf.addImage(jpg, jpg === url ? "PNG" : "JPEG", 0, 0, 297, 210);
            pdf.save(fname + ".pdf");
          } else {
            const a = document.createElement("a"); a.href = url; a.download = fname + ".png"; document.body.appendChild(a); a.click(); a.remove();
            PK.toast(PK.t("cert.png"), "info");
          }
        };
      });
      return () => { alive = false; };
    },
  });
})();
