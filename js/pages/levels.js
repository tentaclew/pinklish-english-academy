/* Pinklish — levels, level overview, lessons (5 per topic) and the placement (diagnostic) test. */
(function () {
  "use strict";

  PK.addStrings({
    ru: {
      "lv.title": "Уровни *английского*", "lv.sub": "Семь ступеней по шкале CEFR: от первых букв до свободного профессионального английского.",
      "lv.diag": "Диагностический тест", "lv.diagBanner": "Не знаете, с какого уровня начать? Пройдите диагностический тест — 28 заданий от A0 до C2, около 10 минут.",
      "lv.diagDone": "Диагностика: уровень {level}, {score} верных ответов · {date}", "lv.diagRetake": "Пройти снова",
      "lv.topics": "Темы", "lv.lessons": "уроков", "lv.lessonsT": "Уроки", "lv.progress": "Прогресс", "lv.current": "Ваш уровень", "lv.examPassed": "Экзамен сдан",
      "lv.noTopics": "Уроки этого уровня скоро появятся", "lv.open": "Открыть уровень", "lv.more": "и ещё {n}",
      "lv.k.theory": "Теория", "lv.k.words": "Слова", "lv.k.practice": "Практика", "lv.k.listening": "Чтение и аудирование", "lv.k.speaking": "Разговор и письмо",
      "lv.level": "Уровень *{level}*", "lv.backLevels": "Все уровни", "lv.words": "Слов уровня", "lv.grammar": "Грамматика уровня", "lv.videos": "Видеоуроки уровня",
      "lv.allVideos": "Все видео", "lv.noGrammar": "Темы грамматики появятся позже", "lv.noVideos": "Видео для этого уровня пока нет",
      "lv.tests": "Проверка знаний", "lv.midTest": "Промежуточный тест", "lv.midTestSub": "10 случайных заданий по темам уровня", "lv.midBest": "Лучший результат: {pct}%",
      "lv.finalExam": "Итоговый экзамен", "lv.finalExamSub": "Сдайте экзамен, чтобы получить сертификат уровня", "lv.lockedTitle": "Уровень пока закрыт",
      "lv.notFound": "Урок не найден", "lv.markDone": "Отметить как пройденный", "lv.doneOn": "Пройден · {date}", "lv.doneToast": "Урок пройден",
      "lv.prev": "Предыдущий урок", "lv.next": "Следующий урок", "lv.examples": "Примеры", "lv.toGrammar": "Подробнее в разделе грамматики", "lv.relVideo": "Видео по теме уровня",
      "lv.wordsList": "Слова урока", "lv.quiz": "Проверьте себя", "lv.quizStart": "Начать тренировку", "lv.quizSub": "Перевод, написание и аудирование по словам урока",
      "lv.text": "Текст", "lv.play": "Слушать", "lv.pause": "Пауза", "lv.stop": "Сначала", "lv.showText": "Показать текст", "lv.hideText": "Скрыть текст",
      "lv.showTr": "Перевод", "lv.hideTr": "Скрыть перевод", "lv.questions": "Вопросы к тексту", "lv.dialog": "Диалог", "lv.playAll": "Прослушать весь диалог",
      "lv.listenFirst": "Сначала прослушайте текст, затем ответьте на вопросы. Текст можно открыть в любой момент.",
      "lv.roleplay": "Ролевая игра", "lv.roleplaySub": "Вы — собеседник B. Прослушайте реплику A и произнесите свою реплику вслух.", "lv.rpStart": "Начать диалог",
      "lv.yourLine": "Ваша реплика", "lv.speak": "Сказать", "lv.listening": "Слушаю…", "lv.typeInstead": "Ввести текстом", "lv.typeHere": "Напечатайте реплику по-английски",
      "lv.heard": "Распознано", "lv.good": "Хорошо получилось", "lv.tryAgain": "Почти. Попробуйте ещё раз или переходите дальше", "lv.rpDone": "Диалог завершён: {ok} из {total} реплик",
      "lv.rpAgain": "Ещё раз", "lv.phrases": "Полезные фразы", "lv.task": "Задание", "lv.writing": "Письмо", "lv.wordsCount": "{n} слов, минимум {min}",
      "lv.checkText": "Проверить текст", "lv.checking": "Проверяем…", "lv.noIssues": "Ошибок не найдено. Отличная работа.", "lv.corrected": "Исправленный вариант",
      "lv.issues": "Найдено замечаний: {n}", "lv.tooShort": "Напишите хотя бы {min} слов", "lv.checkNote": "Проверка — LanguageTool. Черновик сохраняется автоматически.",
      "lv.cat.spelling": "Орфография", "lv.cat.punctuation": "Пунктуация", "lv.cat.style": "Стиль", "lv.cat.grammar": "Грамматика", "lv.lessonOf": "Урок {n} из 5",
      "lv.micDenied": "Не удалось распознать речь. Проверьте доступ к микрофону или введите текстом.",
      "dg.title": "Диагностический *тест*", "dg.sub": "Определим ваш уровень от A0 до C2. Отвечайте честно, без словаря — так рекомендация будет точнее.",
      "dg.items": "{n} заданий", "dg.time": "около 10 минут", "dg.how": "Задания идут от простых к сложным. Уровень засчитывается, если верно выполнено не меньше 3 из 4 заданий подряд, начиная с A0.",
      "dg.start": "Начать тест", "dg.empty": "Задания диагностики пока не загружены", "dg.prev": "Прошлый результат: {level} · {date}",
      "dg.result": "Ваш уровень", "dg.score": "Верных ответов: {score} из {total}", "dg.byLevel": "Результаты по уровням", "dg.goLevel": "Перейти к уровню {level}",
      "dg.toLevels": "Все уровни", "dg.retake": "Пройти заново", "dg.teacherNote": "Результат выше вашего текущего уровня ({cur}). Преподаватель увидит его в кабинете учителя и может открыть вам уровень {level}.",
      "dg.recTitle": "Рекомендация",
      "dg.rec.A0": "Начните с алфавита, звуков и первых слов. Занимайтесь по 15 минут в день — база появится быстро.",
      "dg.rec.A1": "Вы знаете основы. Закрепите Present Simple, базовую лексику и простые диалоги.",
      "dg.rec.A2": "Хорошая база. Работайте над прошедшим временем, планами на будущее и чтением коротких текстов.",
      "dg.rec.B1": "Вы уверенно общаетесь на бытовые темы. Следующий шаг — Perfect, условные предложения и аудирование.",
      "dg.rec.B2": "Сильный уровень. Расширяйте словарь, тренируйте эссе, пассив и сложные конструкции.",
      "dg.rec.C1": "Продвинутый английский. Сосредоточьтесь на академическом стиле, идиомах и переводе.",
      "dg.rec.C2": "Почти родной уровень. Шлифуйте стиль, нюансы значений и профессиональный перевод.",
    },
    kk: {
      "lv.title": "Ағылшын *деңгейлері*", "lv.sub": "CEFR шкаласы бойынша жеті саты: алғашқы әріптерден еркін кәсіби ағылшынға дейін.",
      "lv.diag": "Диагностикалық тест", "lv.diagBanner": "Қай деңгейден бастарыңызды білмейсіз бе? Диагностикалық тесттен өтіңіз — A0-ден C2-ге дейін 28 тапсырма, шамамен 10 минут.",
      "lv.diagDone": "Диагностика: {level} деңгейі, {score} дұрыс жауап · {date}", "lv.diagRetake": "Қайта өту",
      "lv.topics": "Тақырыптар", "lv.lessons": "сабақ", "lv.lessonsT": "Сабақтар", "lv.progress": "Прогресс", "lv.current": "Сіздің деңгейіңіз", "lv.examPassed": "Емтихан тапсырылды",
      "lv.noTopics": "Бұл деңгейдің сабақтары жақында қосылады", "lv.open": "Деңгейді ашу", "lv.more": "тағы {n}",
      "lv.k.theory": "Теория", "lv.k.words": "Сөздер", "lv.k.practice": "Жаттығу", "lv.k.listening": "Оқылым және тыңдалым", "lv.k.speaking": "Сөйлеу және жазу",
      "lv.level": "*{level}* деңгейі", "lv.backLevels": "Барлық деңгейлер", "lv.words": "Деңгей сөздері", "lv.grammar": "Деңгей грамматикасы", "lv.videos": "Деңгей бейнесабақтары",
      "lv.allVideos": "Барлық бейне", "lv.noGrammar": "Грамматика тақырыптары кейін қосылады", "lv.noVideos": "Бұл деңгейге әзірге бейне жоқ",
      "lv.tests": "Білімді тексеру", "lv.midTest": "Аралық тест", "lv.midTestSub": "Деңгей тақырыптары бойынша кездейсоқ 10 тапсырма", "lv.midBest": "Ең жақсы нәтиже: {pct}%",
      "lv.finalExam": "Қорытынды емтихан", "lv.finalExamSub": "Деңгей сертификатын алу үшін емтихан тапсырыңыз", "lv.lockedTitle": "Деңгей әзірге жабық",
      "lv.notFound": "Сабақ табылмады", "lv.markDone": "Өтілді деп белгілеу", "lv.doneOn": "Өтілді · {date}", "lv.doneToast": "Сабақ өтілді",
      "lv.prev": "Алдыңғы сабақ", "lv.next": "Келесі сабақ", "lv.examples": "Мысалдар", "lv.toGrammar": "Толығырақ грамматика бөлімінде", "lv.relVideo": "Деңгей тақырыбындағы бейне",
      "lv.wordsList": "Сабақ сөздері", "lv.quiz": "Өзіңізді тексеріңіз", "lv.quizStart": "Жаттығуды бастау", "lv.quizSub": "Сабақ сөздері бойынша аударма, жазылу және тыңдау",
      "lv.text": "Мәтін", "lv.play": "Тыңдау", "lv.pause": "Кідірту", "lv.stop": "Басынан", "lv.showText": "Мәтінді көрсету", "lv.hideText": "Мәтінді жасыру",
      "lv.showTr": "Аударма", "lv.hideTr": "Аударманы жасыру", "lv.questions": "Мәтінге сұрақтар", "lv.dialog": "Диалог", "lv.playAll": "Бүкіл диалогты тыңдау",
      "lv.listenFirst": "Алдымен мәтінді тыңдаңыз, содан кейін сұрақтарға жауап беріңіз. Мәтінді кез келген уақытта ашуға болады.",
      "lv.roleplay": "Рөлдік ойын", "lv.roleplaySub": "Сіз — B әңгімелесушісісіз. A репликасын тыңдап, өз репликаңызды дауыстап айтыңыз.", "lv.rpStart": "Диалогты бастау",
      "lv.yourLine": "Сіздің репликаңыз", "lv.speak": "Айту", "lv.listening": "Тыңдап тұрмын…", "lv.typeInstead": "Мәтінмен енгізу", "lv.typeHere": "Репликаны ағылшынша теріңіз",
      "lv.heard": "Танылғаны", "lv.good": "Жақсы шықты", "lv.tryAgain": "Сәл қалды. Тағы байқап көріңіз немесе әрі қарай өтіңіз", "lv.rpDone": "Диалог аяқталды: {total} репликаның {ok}",
      "lv.rpAgain": "Тағы бір рет", "lv.phrases": "Пайдалы тіркестер", "lv.task": "Тапсырма", "lv.writing": "Жазу", "lv.wordsCount": "{n} сөз, кемінде {min}",
      "lv.checkText": "Мәтінді тексеру", "lv.checking": "Тексеріп жатырмыз…", "lv.noIssues": "Қате табылмады. Керемет жұмыс.", "lv.corrected": "Түзетілген нұсқа",
      "lv.issues": "Табылған ескертулер: {n}", "lv.tooShort": "Кемінде {min} сөз жазыңыз", "lv.checkNote": "Тексеру — LanguageTool. Жоба автоматты түрде сақталады.",
      "lv.cat.spelling": "Емле", "lv.cat.punctuation": "Тыныс белгілері", "lv.cat.style": "Стиль", "lv.cat.grammar": "Грамматика", "lv.lessonOf": "5 сабақтың {n}-сі",
      "lv.micDenied": "Сөйлеуді тану мүмкін болмады. Микрофонға рұқсатты тексеріңіз немесе мәтінмен енгізіңіз.",
      "dg.title": "Диагностикалық *тест*", "dg.sub": "Деңгейіңізді A0-ден C2-ге дейін анықтаймыз. Сөздіксіз, адал жауап беріңіз — сонда ұсыныс дәлірек болады.",
      "dg.items": "{n} тапсырма", "dg.time": "шамамен 10 минут", "dg.how": "Тапсырмалар жеңілден қиынға қарай жүреді. A0-ден бастап қатарынан 4 тапсырманың кемінде 3-еуі дұрыс орындалса, деңгей есептеледі.",
      "dg.start": "Тестті бастау", "dg.empty": "Диагностика тапсырмалары әлі жүктелмеген", "dg.prev": "Алдыңғы нәтиже: {level} · {date}",
      "dg.result": "Сіздің деңгейіңіз", "dg.score": "Дұрыс жауаптар: {total} ішінен {score}", "dg.byLevel": "Деңгейлер бойынша нәтиже", "dg.goLevel": "{level} деңгейіне өту",
      "dg.toLevels": "Барлық деңгейлер", "dg.retake": "Қайта өту", "dg.teacherNote": "Нәтиже қазіргі деңгейіңізден ({cur}) жоғары. Оқытушы оны мұғалім кабинетінде көріп, сізге {level} деңгейін аша алады.",
      "dg.recTitle": "Ұсыныс",
      "dg.rec.A0": "Әліпбиден, дыбыстардан және алғашқы сөздерден бастаңыз. Күніне 15 минут айналысыңыз — негіз тез қалыптасады.",
      "dg.rec.A1": "Негіздерді білесіз. Present Simple, негізгі лексика мен қарапайым диалогтарды бекітіңіз.",
      "dg.rec.A2": "Жақсы негіз. Өткен шақ, болашақ жоспарлар және қысқа мәтіндерді оқу үстінде жұмыс істеңіз.",
      "dg.rec.B1": "Тұрмыстық тақырыптарда сенімді сөйлесесіз. Келесі қадам — Perfect, шартты сөйлемдер және тыңдалым.",
      "dg.rec.B2": "Күшті деңгей. Сөздік қорыңызды кеңейтіп, эссе, ырықсыз етіс және күрделі құрылымдарды жаттықтырыңыз.",
      "dg.rec.C1": "Жоғары деңгейлі ағылшын. Академиялық стильге, идиомаларға және аудармаға көңіл бөліңіз.",
      "dg.rec.C2": "Ана тіліне жақын деңгей. Стильді, мағына реңктерін және кәсіби аударманы жетілдіріңіз.",
    },
    en: {
      "lv.title": "English *levels*", "lv.sub": "Seven CEFR steps: from the first letters to fluent professional English.",
      "lv.diag": "Placement test", "lv.diagBanner": "Not sure where to start? Take the placement test — 28 tasks from A0 to C2, about 10 minutes.",
      "lv.diagDone": "Placement: level {level}, {score} correct · {date}", "lv.diagRetake": "Retake",
      "lv.topics": "Topics", "lv.lessons": "lessons", "lv.lessonsT": "Lessons", "lv.progress": "Progress", "lv.current": "Your level", "lv.examPassed": "Exam passed",
      "lv.noTopics": "Lessons for this level are coming soon", "lv.open": "Open level", "lv.more": "and {n} more",
      "lv.k.theory": "Theory", "lv.k.words": "Words", "lv.k.practice": "Practice", "lv.k.listening": "Reading and listening", "lv.k.speaking": "Speaking and writing",
      "lv.level": "Level *{level}*", "lv.backLevels": "All levels", "lv.words": "Level words", "lv.grammar": "Level grammar", "lv.videos": "Level video lessons",
      "lv.allVideos": "All videos", "lv.noGrammar": "Grammar topics will be added later", "lv.noVideos": "No videos for this level yet",
      "lv.tests": "Check your knowledge", "lv.midTest": "Progress test", "lv.midTestSub": "10 random tasks from this level's topics", "lv.midBest": "Best result: {pct}%",
      "lv.finalExam": "Final exam", "lv.finalExamSub": "Pass the exam to get the level certificate", "lv.lockedTitle": "This level is locked for now",
      "lv.notFound": "Lesson not found", "lv.markDone": "Mark as completed", "lv.doneOn": "Completed · {date}", "lv.doneToast": "Lesson completed",
      "lv.prev": "Previous lesson", "lv.next": "Next lesson", "lv.examples": "Examples", "lv.toGrammar": "More in the grammar section", "lv.relVideo": "Video for this level",
      "lv.wordsList": "Lesson words", "lv.quiz": "Test yourself", "lv.quizStart": "Start practice", "lv.quizSub": "Translation, spelling and listening with the lesson words",
      "lv.text": "Text", "lv.play": "Listen", "lv.pause": "Pause", "lv.stop": "From the start", "lv.showText": "Show text", "lv.hideText": "Hide text",
      "lv.showTr": "Translation", "lv.hideTr": "Hide translation", "lv.questions": "Questions", "lv.dialog": "Dialogue", "lv.playAll": "Play the whole dialogue",
      "lv.listenFirst": "Listen to the text first, then answer the questions. You can open the text at any time.",
      "lv.roleplay": "Role play", "lv.roleplaySub": "You are speaker B. Listen to A, then say your line out loud.", "lv.rpStart": "Start dialogue",
      "lv.yourLine": "Your line", "lv.speak": "Speak", "lv.listening": "Listening…", "lv.typeInstead": "Type instead", "lv.typeHere": "Type your line in English",
      "lv.heard": "Recognised", "lv.good": "Well done", "lv.tryAgain": "Almost. Try again or move on", "lv.rpDone": "Dialogue finished: {ok} of {total} lines",
      "lv.rpAgain": "Again", "lv.phrases": "Useful phrases", "lv.task": "Task", "lv.writing": "Writing", "lv.wordsCount": "{n} words, minimum {min}",
      "lv.checkText": "Check text", "lv.checking": "Checking…", "lv.noIssues": "No issues found. Great work.", "lv.corrected": "Corrected version",
      "lv.issues": "Issues found: {n}", "lv.tooShort": "Write at least {min} words", "lv.checkNote": "Checked by LanguageTool. Your draft is saved automatically.",
      "lv.cat.spelling": "Spelling", "lv.cat.punctuation": "Punctuation", "lv.cat.style": "Style", "lv.cat.grammar": "Grammar", "lv.lessonOf": "Lesson {n} of 5",
      "lv.micDenied": "Couldn't recognise speech. Check microphone access or type instead.",
      "dg.title": "Placement *test*", "dg.sub": "Let's find your level from A0 to C2. Answer honestly without a dictionary for an accurate recommendation.",
      "dg.items": "{n} tasks", "dg.time": "about 10 minutes", "dg.how": "Tasks go from easy to hard. A level counts if at least 3 of its 4 tasks are correct, consecutively from A0.",
      "dg.start": "Start test", "dg.empty": "Placement tasks are not loaded yet", "dg.prev": "Previous result: {level} · {date}",
      "dg.result": "Your level", "dg.score": "Correct answers: {score} of {total}", "dg.byLevel": "Results by level", "dg.goLevel": "Go to level {level}",
      "dg.toLevels": "All levels", "dg.retake": "Retake", "dg.teacherNote": "This result is above your current level ({cur}). Your teacher will see it in the teacher room and can open level {level} for you.",
      "dg.recTitle": "Recommendation",
      "dg.rec.A0": "Start with the alphabet, sounds and first words. Practise 15 minutes a day and the basics will come quickly.",
      "dg.rec.A1": "You know the basics. Strengthen Present Simple, core vocabulary and simple dialogues.",
      "dg.rec.A2": "A good base. Work on the past tense, future plans and reading short texts.",
      "dg.rec.B1": "You handle everyday topics with confidence. Next: Perfect tenses, conditionals and listening.",
      "dg.rec.B2": "A strong level. Grow your vocabulary, practise essays, the passive and complex structures.",
      "dg.rec.C1": "Advanced English. Focus on academic style, idioms and translation.",
      "dg.rec.C2": "Near-native level. Polish style, shades of meaning and professional translation.",
    },
  });

  /* ---------- helpers ---------- */
  const hl = (s) => PK.esc(s).replace(/\*(.+?)\*/, '<span class="hl">$1</span>');
  const KINDS = ["theory", "words", "practice", "listening", "speaking"];
  const KIND_ICON = { theory: "book-open", words: "book-a", practice: "dumbbell", listening: "headphones", speaking: "mic" };
  const topicsOf = (lvl) => (PK.topics || []).filter((t) => t && t.level === lvl).sort((a, b) => (a.n || 0) - (b.n || 0));
  const levelName = (L) => (PK.lang === "en" ? L.name : PK.T(L)) || L.name;
  const words = (s) => (String(s || "").trim().match(/[A-Za-zÀ-ÿ'’-]+/g) || []).length;

  PK.LESSON_KINDS = KINDS;
  PK.lessonTitle = (kind) => PK.t("lv.k." + kind);
  /** all generated lessons, ordered by level → topic n → kind */
  PK.lessonsAll = () => {
    const out = [];
    PK.LEVEL_IDS.forEach((l) => topicsOf(l).forEach((t) => KINDS.forEach((k, i) => out.push({ id: `${t.id}--${k}`, topic: t, kind: k, level: t.level, n: i + 1, title: PK.t("lv.k." + k) }))));
    return out;
  };
  const levelLessons = (lvl) => topicsOf(lvl).length * 5;
  const levelDone = (lvl, p) => { p = p || PK.P(); let d = 0; topicsOf(lvl).forEach((t) => KINDS.forEach((k) => { if (p.lessons[`${t.id}--${k}`]) d++; })); return d; };

  /** text similarity: share of target words found in the spoken/typed answer */
  function similarity(target, said) {
    const T = PK.norm(target).split(" ").filter(Boolean); const S = new Set(PK.norm(said).split(" ").filter(Boolean));
    if (!T.length) return 0;
    return T.filter((w) => S.has(w)).length / T.length;
  }
  PK.textSimilarity = PK.textSimilarity || similarity;

  function lockedView(el, lvl) {
    el.innerHTML = `<div class="card pad-lg"><div class="empty">${PK.icon("lock")}<h2>${PK.esc(PK.t("lv.lockedTitle"))} · ${PK.esc(lvl)}</h2><p class="mt8">${PK.esc(PK.t("ui.locked"))}</p><a class="btn mt16" href="#/levels">${PK.icon("arrow-left")}${PK.esc(PK.t("lv.backLevels"))}</a></div></div>`;
  }
  function examPassed(lvl) { return PK.P().exams.some((e) => e.level === lvl && e.passed); }
  function videosOf(lvl) { return (PK.videos || []).filter((v) => v.level === lvl).sort((a, b) => (a.n || 0) - (b.n || 0)); }
  function thumbCard(v) {
    const seen = ((PK.P().videos || {})[v.id] || {}).watched;
    return `<a class="card link flat" href="#/video/${PK.attr(v.id)}" style="padding:10px"><div class="thumb"><img loading="lazy" src="https://i.ytimg.com/vi/${PK.attr(v.id)}/mqdefault.jpg" alt=""/><span class="dur">${PK.esc(PK.fmtDur(v.dur))}</span>${seen ? `<span class="seen badge ok">${PK.icon("check")}</span>` : ""}</div><div class="small mt8" style="font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${PK.esc(v.title)}</div></a>`;
  }

  /* =============== levels =============== */
  PK.page("levels", {
    render(el) {
      const p = PK.P(); const me = PK.me();
      const diag = p.diagnostic;
      const cards = PK.LEVELS.map((L) => {
        const ts = topicsOf(L.id); const total = ts.length * 5; const done = levelDone(L.id, p); const pct = total ? Math.round((done / total) * 100) : 0;
        const open = PK.canLevel(L.id); const cur = me && me.role === "student" && me.level === L.id;
        const shown = ts.slice(0, 5);
        return `<div class="card ${open ? "link" : ""} stack" data-lvl="${L.id}" ${open ? `role="link" tabindex="0"` : ""} style="display:flex;flex-direction:column;gap:12px;${cur ? "border-color:rgba(190,24,93,.45);box-shadow:0 0 0 3px rgba(236,72,153,.1);" : ""}${open ? "" : "opacity:.72;"}">
          <div class="row between nowrap"><div class="row nowrap grow" style="min-width:0"><span class="lvl" style="font-size:14px;height:28px;min-width:42px">${L.id}</span><div class="grow" style="min-width:0"><h3>${PK.esc(L.name)}</h3><div class="small muted">${PK.esc(levelName(L))}</div></div></div>${open ? (cur ? `<span class="badge pink">${PK.esc(PK.t("lv.current"))}</span>` : examPassed(L.id) ? `<span class="badge ok">${PK.icon("check")}${PK.esc(PK.t("lv.examPassed"))}</span>` : "") : PK.icon("lock", "muted")}</div>
          ${ts.length ? `<div class="chips">${shown.map((t) => `<span class="badge">${PK.esc(PK.L(t.title))}</span>`).join("")}${ts.length > shown.length ? `<span class="badge">${PK.esc(PK.t("lv.more", { n: ts.length - shown.length }))}</span>` : ""}</div>` : `<p class="small muted" style="margin:0">${PK.esc(PK.t("lv.noTopics"))}</p>`}
          <div class="row between small"><span class="soft-text">${PK.esc(PK.t("lv.topics"))}: ${ts.length} · ${total} ${PK.esc(PK.t("lv.lessons"))}</span><span class="num" style="font-weight:700">${pct}%</span></div>
          ${PK.bar(pct, "thin")}
          ${open ? "" : `<div class="row nowrap small muted">${PK.icon("lock")}<span>${PK.esc(PK.t("ui.locked"))}</span></div>`}
        </div>`;
      }).join("");
      el.innerHTML = `
        <div class="page-head"><div><h1>${hl(PK.t("lv.title"))}</h1><p>${PK.esc(PK.t("lv.sub"))}</p></div><div class="actions"><a class="btn" href="#/diagnostic">${PK.icon("target")}${PK.esc(PK.t("lv.diag"))}</a></div></div>
        ${!diag ? `<div class="callout mb24">${PK.icon("lightbulb")}<div class="grow">${PK.esc(PK.t("lv.diagBanner"))}<div class="mt8"><a class="btn btn-primary btn-sm" href="#/diagnostic">${PK.esc(PK.t("dg.start"))}${PK.icon("arrow-right")}</a></div></div></div>`
          : `<div class="callout mb24">${PK.icon("clipboard-check")}<div class="grow row between"><span>${PK.esc(PK.t("lv.diagDone", { level: diag.level, score: diag.score, date: PK.fmtDate(diag.date) }))}</span><a class="btn btn-sm btn-ghost" href="#/diagnostic">${PK.icon("rotate-ccw")}${PK.esc(PK.t("lv.diagRetake"))}</a></div></div>`}
        <div class="grid gauto">${cards}</div>`;
      const openLvl = (c) => { const id = c.dataset.lvl; if (PK.canLevel(id)) PK.go("level/" + id); else PK.toast(PK.t("ui.locked"), "lock"); };
      el.querySelectorAll("[data-lvl]").forEach((c) => {
        c.addEventListener("click", () => openLvl(c));
        c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLvl(c); } });
      });
    },
  });

  /* =============== one level =============== */
  PK.page("level", {
    hidden: true,
    render(el, params) {
      const lvl = String(params[0] || "").toUpperCase();
      if (!PK.LEVEL_IDS.includes(lvl)) { PK.go("levels"); return; }
      if (!PK.canLevel(lvl)) { lockedView(el, lvl); return; }
      const L = PK.level(lvl); const p = PK.P();
      const ts = topicsOf(lvl); const total = ts.length * 5; const done = levelDone(lvl, p); const pct = total ? Math.round((done / total) * 100) : 0;
      const gram = (PK.grammar || []).filter((g) => g.level === lvl);
      const vids = videosOf(lvl);
      const midBest = p.notes["mid_" + lvl];
      const topicsHtml = ts.length ? ts.map((t, ti) => {
        const tDone = KINDS.filter((k) => p.lessons[`${t.id}--${k}`]).length;
        return `<div class="card"><div class="card-head" style="margin-bottom:8px"><h3><span class="badge num">${ti + 1}</span>${PK.esc(PK.L(t.title))}</h3><span class="small muted num">${tDone} / 5</span></div>
          <div class="list">${KINDS.map((k) => { const id = `${t.id}--${k}`; const d = !!p.lessons[id]; return `<a class="list-row" href="#/lesson/${PK.attr(id)}" style="color:inherit;min-height:44px;padding:8px 0"><span class="ic-box" style="width:32px;height:32px">${PK.icon(KIND_ICON[k])}</span><span class="grow" style="font-weight:600">${PK.esc(PK.t("lv.k." + k))}</span>${d ? `<span class="badge ok">${PK.icon("check")}${PK.esc(PK.t("ui.done"))}</span>` : PK.icon("chevron-right", "muted")}</a>`; }).join("")}</div></div>`;
      }).join("") : `<div class="card"><div class="empty">${PK.icon("layers")}<p>${PK.esc(PK.t("lv.noTopics"))}</p></div></div>`;
      el.innerHTML = `
        <div class="page-head"><div><h1>${hl(PK.t("lv.level", { level: lvl }))} · ${PK.esc(L.name)}</h1><p>${PK.esc(levelName(L))}</p></div><div class="actions"><a class="btn" href="#/levels">${PK.icon("arrow-left")}${PK.esc(PK.t("lv.backLevels"))}</a></div></div>
        <div class="grid g4 mb24">
          <div class="card stat"><div class="label">${PK.esc(PK.t("lv.topics"))}</div><div class="value">${ts.length}</div></div>
          <div class="card stat"><div class="label">${PK.esc(PK.t("lv.lessonsT"))}</div><div class="value">${done} <span class="muted" style="font-size:18px">/ ${total}</span></div></div>
          <div class="card stat"><div class="label">${PK.esc(PK.t("lv.words"))}</div><div class="value">${PK.fmtNum(PK.wordsBy(lvl).length)}</div></div>
          <div class="card stat"><div class="label">${PK.esc(PK.t("lv.progress"))}</div><div class="value">${pct}%</div>${PK.bar(pct, "thin")}</div>
        </div>
        <div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)" data-cols>
          <div class="stack">${topicsHtml}</div>
          <div class="stack">
            <div class="card"><div class="card-head"><h3>${PK.icon("file-check")}${PK.esc(PK.t("lv.tests"))}</h3></div>
              <div class="stack">
                <div><button class="btn btn-block" data-mid ${ts.length ? "" : "disabled"}>${PK.icon("list-checks")}${PK.esc(PK.t("lv.midTest"))}</button><div class="tiny muted mt8">${PK.esc(PK.t("lv.midTestSub"))}${midBest != null ? " · " + PK.esc(PK.t("lv.midBest", { pct: midBest })) : ""}</div></div>
                <div><button class="btn btn-primary btn-block" data-exam>${PK.icon("graduation-cap")}${PK.esc(PK.t("lv.finalExam"))}</button><div class="tiny muted mt8">${PK.esc(PK.t("lv.finalExamSub"))}</div></div>
              </div></div>
            <div class="card"><div class="card-head"><h3>${PK.icon("book-open-check")}${PK.esc(PK.t("lv.grammar"))}</h3></div>
              ${gram.length ? `<div class="list">${gram.map((g) => `<a class="list-row" href="#/grammar/${PK.attr(g.id)}" style="color:inherit;min-height:40px;padding:8px 0"><span class="grow">${PK.esc(PK.L(g.title))}</span>${p.notes["g_" + g.id] != null ? `<span class="badge ok num">${PK.esc(p.notes["g_" + g.id])}%</span>` : ""}${PK.icon("chevron-right", "muted")}</a>`).join("")}</div>` : `<p class="small muted">${PK.esc(PK.t("lv.noGrammar"))}</p>`}</div>
            <div class="card"><div class="card-head"><h3>${PK.icon("circle-play")}${PK.esc(PK.t("lv.videos"))}</h3>${vids.length ? `<a class="small" href="#/videos">${PK.esc(PK.t("lv.allVideos"))}</a>` : ""}</div>
              ${vids.length ? `<div class="grid g2" style="gap:10px">${vids.slice(0, 4).map(thumbCard).join("")}</div>` : `<p class="small muted">${PK.esc(PK.t("lv.noVideos"))}</p>`}</div>
          </div>
        </div>`;
      if (!document.getElementById("pk-levels-css")) { const st = document.createElement("style"); st.id = "pk-levels-css"; st.textContent = "@media (max-width:900px){[data-cols]{grid-template-columns:1fr !important}}"; document.head.appendChild(st); }
      el.querySelector("[data-exam]").onclick = () => PK.go("exam/" + lvl);
      el.querySelector("[data-mid]").onclick = () => {
        const pool = ts.flatMap((t) => t.tasks || []);
        if (!pool.length) { PK.toast(PK.t("ex.empty"), "info"); return; }
        const items = PK.sample(pool, 10);
        PK.modal({ title: PK.t("lv.midTest") + " · " + lvl, wide: true, body: `<div data-ex></div>`, onOpen(m) {
          PK.exercise(m.querySelector("[data-ex]"), items, { skill: "grammar", onFinish(score, tot) { const pc = Math.round((score / tot) * 100); const P = PK.P(); P.notes["mid_" + lvl] = Math.max(P.notes["mid_" + lvl] || 0, pc); PK.save(); } });
        } });
      };
    },
  });

  /* =============== lesson =============== */
  PK.page("lesson", {
    hidden: true,
    render(el, params) {
      const id = String(params[0] || ""); const parts = id.split("--"); const kind = parts[1];
      const topic = (PK.topics || []).find((t) => t.id === parts[0]);
      if (!topic || !KINDS.includes(kind)) { el.innerHTML = `<div class="empty">${PK.icon("book-open")}<h2>${PK.esc(PK.t("lv.notFound"))}</h2><a class="btn mt16" href="#/levels">${PK.icon("arrow-left")}${PK.esc(PK.t("lv.backLevels"))}</a></div>`; return; }
      if (!PK.canLevel(topic.level)) { lockedView(el, topic.level); return; }
      const all = PK.lessonsAll(); const idx = all.findIndex((l) => l.id === id);
      const prev = idx > 0 ? all[idx - 1] : null; const next = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;
      const p = PK.P();
      let token = 0; const timers = [];
      const cleanups = [];

      const vids = videosOf(topic.level); const rel = vids.find((v) => v.n === topic.n) || vids.find((v) => v.n > 0) || vids[0];
      const doneBox = () => { const d = PK.P().lessons[id]; return d ? `<span class="badge ok" style="height:32px;padding:0 12px">${PK.icon("circle-check")}${PK.esc(PK.t("lv.doneOn", { date: PK.fmtDate(d) }))}</span>` : `<button class="btn btn-primary" data-done>${PK.icon("check")}${PK.esc(PK.t("lv.markDone"))}</button>`; };
      const complete = () => { if (!PK.P().lessons[id]) { PK.lessonDone(id); PK.toast(PK.t("lv.doneToast"), "circle-check"); } refreshDone(); };
      function refreshDone() { el.querySelectorAll("[data-done-slot]").forEach((s) => { s.innerHTML = doneBox(); PK.icons(s); const b = s.querySelector("[data-done]"); if (b) b.onclick = complete; }); el.querySelectorAll("[data-kind-tab]").forEach((a) => { const d = !!PK.P().lessons[a.dataset.kindTab]; const ic = a.querySelector(".tab-done"); if (ic) ic.style.display = d ? "" : "none"; }); }

      const tabs = KINDS.map((k) => { const lid = `${topic.id}--${k}`; return `<a class="chip ${k === kind ? "on" : ""}" href="#/lesson/${PK.attr(lid)}" data-kind-tab="${PK.attr(lid)}">${PK.icon(KIND_ICON[k])}${PK.esc(PK.t("lv.k." + k))}<span class="tab-done" style="${p.lessons[lid] ? "" : "display:none"};color:var(--ok)">${PK.icon("check")}</span></a>`; }).join("");
      const kt = PK.t("lv.k." + kind); const sp = kt.indexOf(" ");
      const titleHtml = sp > 0 ? `<span class="hl">${PK.esc(kt.slice(0, sp))}</span>${PK.esc(kt.slice(sp))}` : `<span class="hl">${PK.esc(kt)}</span>`;
      el.innerHTML = `
        <div class="page-head"><div><div class="row small muted mb8"><a href="#/level/${topic.level}"><span class="lvl">${PK.esc(topic.level)}</span></a><span>${PK.esc(PK.t("lv.lessonOf", { n: KINDS.indexOf(kind) + 1 }))}</span></div><h1>${titleHtml}</h1><p>${PK.esc(PK.L(topic.title))}</p></div><div class="actions"><a class="btn" href="#/level/${topic.level}">${PK.icon("arrow-left")}${PK.esc(PK.t("nav.level"))} ${PK.esc(topic.level)}</a></div></div>
        <div class="chips scroll mb24">${tabs}</div>
        <div class="stack-lg" data-body></div>
        ${rel ? `<div class="card mt24"><div class="card-head"><h3>${PK.icon("circle-play")}${PK.esc(PK.t("lv.relVideo"))}</h3></div><div style="max-width:360px">${thumbCard(rel)}</div></div>` : ""}
        <div class="row between mt24"><div data-done-slot></div><div class="row">
          ${prev ? `<a class="btn" href="#/lesson/${PK.attr(prev.id)}" title="${PK.attr(PK.L(prev.topic.title) + " · " + prev.title)}">${PK.icon("arrow-left")}${PK.esc(PK.t("lv.prev"))}</a>` : ""}
          ${next ? (PK.canLevel(next.level) ? `<a class="btn btn-soft" href="#/lesson/${PK.attr(next.id)}" title="${PK.attr(PK.L(next.topic.title) + " · " + next.title)}">${PK.esc(PK.t("lv.next"))}${PK.icon("arrow-right")}</a>` : `<button class="btn" disabled title="${PK.attr(PK.t("ui.locked"))}">${PK.icon("lock")}${PK.esc(PK.t("lv.next"))}</button>`) : ""}
        </div></div>`;
      const body = el.querySelector("[data-body]");
      refreshDone();

      if (kind === "theory") renderTheory();
      else if (kind === "words") renderWords();
      else if (kind === "practice") renderPractice();
      else if (kind === "listening") renderListening();
      else renderSpeaking();

      function renderTheory() {
        const g = topic.grammar && (PK.grammar || []).find((x) => x.id === topic.grammar);
        body.innerHTML = `
          <div class="card pad-lg lesson-theory" style="line-height:1.7">${PK.T(topic.theory) || `<p class="muted">${PK.esc(PK.t("ex.empty"))}</p>`}</div>
          ${(topic.examples || []).length ? `<div class="card"><div class="card-head"><h3>${PK.icon("list")}${PK.esc(PK.t("lv.examples"))}</h3></div><div class="list">${topic.examples.map((x) => `<div class="list-row">${PK.sayBtn(x.en)}<div class="grow"><b>${PK.esc(x.en)}</b><div class="small soft-text">${PK.esc(PK.T(x))}</div></div></div>`).join("")}</div></div>` : ""}
          ${g ? `<a class="card link row nowrap" href="#/grammar/${PK.attr(g.id)}" style="display:flex;align-items:center;gap:12px"><span class="ic-box" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:var(--pink-50);color:var(--pink-700)">${PK.icon("book-open-check")}</span><div class="grow"><b>${PK.esc(PK.L(g.title))}</b><div class="small muted">${PK.esc(PK.t("lv.toGrammar"))}</div></div>${PK.icon("chevron-right", "muted")}</a>` : ""}`;
        if (!document.getElementById("pk-theory-css")) { const st = document.createElement("style"); st.id = "pk-theory-css"; st.textContent = ".lesson-theory table{border-collapse:collapse;width:100%;margin:12px 0;font-size:14px;display:block;overflow-x:auto}.lesson-theory td,.lesson-theory th{border:1px solid var(--line-2);padding:6px 10px;text-align:left}.lesson-theory th{background:var(--surface-2)}.lesson-theory ul{padding-left:20px}"; document.head.appendChild(st); }
      }

      function lessonWords() {
        const list = []; const seen = new Set();
        const vocab = topic.vocab || [];
        const heads = (topic.words && topic.words.length ? topic.words : vocab.map((v) => v.en)) || [];
        heads.forEach((en) => {
          const k = String(en).toLowerCase(); if (seen.has(k)) return; seen.add(k);
          const dict = PK.findWord(en); const v = vocab.find((x) => String(x.en).toLowerCase() === k);
          if (dict) list.push({ w: dict, dict: true });
          else if (v) list.push({ w: { id: v.en, en: v.en, ru: v.ru || "", kk: v.kk || "", ipa: v.ipa || "" }, dict: false });
        });
        return list;
      }
      function customSaved(en) { return PK.P().custom.some((c) => PK.norm(c.en) === PK.norm(en)); }
      function customBtn(w) { const on = customSaved(w.en); return `<button class="btn btn-sm ${on ? "btn-soft" : ""}" data-csave="${PK.attr(w.en)}" ${on ? "disabled" : ""}>${PK.icon(on ? "bookmark-check" : "bookmark-plus")}<span>${PK.esc(on ? PK.t("dict.saved") : PK.t("dict.save"))}</span></button>`; }

      function renderWords() {
        const list = lessonWords();
        body.innerHTML = `
          <div class="card"><div class="card-head"><h3>${PK.icon("book-a")}${PK.esc(PK.t("lv.wordsList"))}</h3><span class="small muted num">${list.length}</span></div>
            ${list.length ? `<div class="list">${list.map(({ w, dict }) => `<div class="list-row">${PK.sayBtn(w.en)}<div class="grow"><button class="word-en" ${dict ? `data-word="${PK.attr(PK.wordKey(w))}"` : "disabled"} style="background:none;border:0;padding:0;cursor:${dict ? "pointer" : "default"};text-align:left">${PK.esc(w.en)}</button> <span class="ipa">${PK.esc(w.ipa || "")}</span><div class="small soft-text">${PK.esc(PK.lang === "kk" && w.kk ? w.kk : w.ru)}</div></div>${dict ? PK.savedWordBtn(PK.wordKey(w)) : customBtn(w)}</div>`).join("")}</div>` : `<div class="empty">${PK.icon("book-a")}<p>${PK.esc(PK.t("ex.empty"))}</p></div>`}
          </div>
          <div class="card"><div class="card-head"><h3>${PK.icon("brain")}${PK.esc(PK.t("lv.quiz"))}</h3></div><div data-quiz><p class="soft-text">${PK.esc(PK.t("lv.quizSub"))}</p><button class="btn btn-primary" data-quiz-start ${list.length >= 2 ? "" : "disabled"}>${PK.icon("play")}${PK.esc(PK.t("lv.quizStart"))}</button></div></div>`;
        body.addEventListener("click", (e) => {
          const wb = e.target.closest("[data-word]"); if (wb) { PK.wordModal(wb.dataset.word); return; }
          const cs = e.target.closest("[data-csave]");
          if (cs) { const it = list.find((x) => x.w.en === cs.dataset.csave); if (it && !customSaved(it.w.en)) { PK.addCustomWord({ en: it.w.en, ru: it.w.ru, kk: it.w.kk }); PK.toast(PK.t("dict.addedToast"), "bookmark-check"); } cs.outerHTML = customBtn(it.w); PK.icons(body); }
        });
        const qs = body.querySelector("[data-quiz-start]");
        if (qs) qs.onclick = () => {
          const ws = list.map((x) => x.w);
          const items = PK.wordItems(ws, Math.min(10, ws.length), ["en-ru", "ru-en", "write-en", "audio", "en-kk"]);
          PK.exercise(body.querySelector("[data-quiz]"), items, { skill: "vocabulary", onFinish: complete });
        };
      }

      function renderPractice() {
        body.innerHTML = `<div class="card pad-lg" data-ex></div>`;
        PK.exercise(body.querySelector("[data-ex]"), topic.tasks || [], { skill: topic.grammar ? "grammar" : "vocabulary", onFinish: complete });
      }

      function renderListening() {
        const tx = topic.text || {}; const dlg = topic.dialog || [];
        const sents = String(tx.en || "").match(/[^.!?]+[.!?]+["'”»]?\s*|[^.!?]+$/g) || [];
        const rates = [0.6, 0.75, 0.9, 1, 1.15];
        const curRate = PK.prefs().rate || 0.9;
        body.innerHTML = `
          ${tx.en ? `<div class="card pad-lg">
            <div class="card-head"><h3>${PK.icon("headphones")}${PK.esc(PK.t("lv.text"))}</h3>
              <div class="row"><label class="small muted" for="pk-rate">${PK.esc(PK.t("ui.speed"))}</label><select class="select" id="pk-rate" style="width:auto;height:34px">${rates.map((r) => `<option value="${r}" ${Math.abs(r - curRate) < 0.01 ? "selected" : ""}>${r}×</option>`).join("")}</select></div></div>
            <p class="small soft-text">${PK.esc(PK.t("lv.listenFirst"))}</p>
            <div class="row"><button class="btn btn-primary" data-play>${PK.icon("play")}<span>${PK.esc(PK.t("lv.play"))}</span></button><button class="btn" data-restart>${PK.icon("rotate-ccw")}${PK.esc(PK.t("lv.stop"))}</button><button class="btn btn-ghost" data-show>${PK.icon("eye")}<span>${PK.esc(PK.t("lv.showText"))}</span></button><button class="btn btn-ghost" data-tr>${PK.icon("languages")}<span>${PK.esc(PK.t("lv.showTr"))}</span></button></div>
            ${PK.bar(0, "thin mt16")}
            <div class="hidden mt16" data-text style="font-size:16px;line-height:1.8">${sents.map((s, i) => `<span data-s="${i}" style="border-radius:4px;transition:background-color 200ms">${PK.esc(s)}</span>`).join("")}</div>
            <div class="hidden card soft mt12" data-trtext>${PK.esc(PK.T(tx))}</div>
          </div>` : ""}
          ${(tx.questions || []).length ? `<div class="card pad-lg"><div class="card-head"><h3>${PK.icon("list-checks")}${PK.esc(PK.t("lv.questions"))}</h3></div><div data-q></div></div>` : ""}
          ${dlg.length ? `<div class="card"><div class="card-head"><h3>${PK.icon("messages-square")}${PK.esc(PK.t("lv.dialog"))}</h3><button class="btn btn-sm btn-soft" data-dlg-all>${PK.icon("play")}<span>${PK.esc(PK.t("lv.playAll"))}</span></button></div>
            <div class="list">${dlg.map((d, i) => `<div class="list-row" data-dl="${i}">${PK.sayBtn(d.en, d.s === "B" ? "en-GB" : "en-US")}<span class="badge ${d.s === "B" ? "lav" : "pink"}">${PK.esc(d.s || "")}</span><div class="grow"><b>${PK.esc(d.en)}</b><div class="small soft-text">${PK.esc(PK.T(d))}</div></div></div>`).join("")}</div></div>` : ""}`;
        if (!tx.en && !dlg.length) body.innerHTML = `<div class="card"><div class="empty">${PK.icon("headphones")}<p>${PK.esc(PK.t("ex.empty"))}</p></div></div>`;
        if (tx.questions && tx.questions.length) PK.exercise(body.querySelector("[data-q]"), tx.questions, { skill: "listening", onFinish: complete });
        if (tx.en) {
          let pos = 0, playing = false;
          const playBtn = body.querySelector("[data-play]"); const barI = body.querySelector(".bar > i"); const rateSel = body.querySelector("#pk-rate");
          const setBtn = () => { playBtn.innerHTML = `${PK.icon(playing ? "pause" : "play")}<span>${PK.esc(PK.t(playing ? "lv.pause" : "lv.play"))}</span>`; PK.icons(playBtn); };
          const mark = () => { body.querySelectorAll("[data-s]").forEach((s) => (s.style.background = playing && +s.dataset.s === pos ? "var(--pink-100)" : "")); barI.style.width = Math.round((pos / Math.max(1, sents.length)) * 100) + "%"; };
          const run = () => {
            const my = ++token;
            if (pos >= sents.length) { playing = false; pos = 0; setBtn(); mark(); barI.style.width = "100%"; return; }
            mark();
            PK.speak(sents[pos], { rate: +rateSel.value }).then(() => { if (my !== token || !playing) return; pos++; run(); });
          };
          playBtn.onclick = () => { if (playing) { playing = false; token++; PK.stopSpeak(); } else { playing = true; run(); } setBtn(); mark(); };
          body.querySelector("[data-restart]").onclick = () => { token++; PK.stopSpeak(); pos = 0; playing = true; setBtn(); run(); };
          rateSel.onchange = () => { PK.setPrefs({ rate: +rateSel.value }); if (playing) { token++; PK.stopSpeak(); run(); } };
          const show = body.querySelector("[data-show]"); const tEl = body.querySelector("[data-text]");
          show.onclick = () => { tEl.classList.toggle("hidden"); show.querySelector("span").textContent = PK.t(tEl.classList.contains("hidden") ? "lv.showText" : "lv.hideText"); };
          const trb = body.querySelector("[data-tr]"); const trEl = body.querySelector("[data-trtext]");
          trb.onclick = () => { trEl.classList.toggle("hidden"); trb.querySelector("span").textContent = PK.t(trEl.classList.contains("hidden") ? "lv.showTr" : "lv.hideTr"); };
          cleanups.push(() => { playing = false; });
        }
        const all = body.querySelector("[data-dlg-all]");
        if (all) {
          let on = false;
          const setAll = () => { all.innerHTML = `${PK.icon(on ? "square" : "play")}<span>${PK.esc(on ? PK.t("lv.pause") : PK.t("lv.playAll"))}</span>`; PK.icons(all); };
          const hi = (i) => body.querySelectorAll("[data-dl]").forEach((r) => (r.style.background = +r.dataset.dl === i ? "var(--pink-50)" : ""));
          all.onclick = async () => {
            if (on) { on = false; token++; PK.stopSpeak(); hi(-1); setAll(); return; }
            on = true; setAll(); const my = ++token;
            for (let i = 0; i < dlg.length; i++) { if (my !== token || !on) break; hi(i); await PK.speak(dlg[i].en, { lang: dlg[i].s === "B" ? "en-GB" : "en-US" }); }
            if (my === token) { on = false; hi(-1); setAll(); }
          };
          cleanups.push(() => { on = false; });
        }
      }

      function renderSpeaking() {
        const dlg = topic.dialog || []; const spk = topic.speaking || {}; const wr = topic.writing || {};
        const draftKey = "w_" + id; const minW = wr.minWords || 30;
        body.innerHTML = `
          ${dlg.length ? `<div class="card pad-lg"><div class="card-head"><h3>${PK.icon("messages-square")}${PK.esc(PK.t("lv.roleplay"))}</h3></div><p class="soft-text">${PK.esc(PK.t("lv.roleplaySub"))}</p><div data-rp><button class="btn btn-primary" data-rp-start>${PK.icon("play")}${PK.esc(PK.t("lv.rpStart"))}</button></div></div>` : ""}
          ${spk.ru || spk.kk || (spk.phrases || []).length ? `<div class="card"><div class="card-head"><h3>${PK.icon("mic")}${PK.esc(PK.t("lv.task"))}</h3></div>${spk.ru || spk.kk ? `<p>${PK.esc(PK.T(spk))}</p>` : ""}
            ${(spk.phrases || []).length ? `<div class="tiny muted mb8">${PK.esc(PK.t("lv.phrases"))}</div><div class="list">${spk.phrases.map((ph) => `<div class="list-row" style="min-height:44px;padding:6px 0">${PK.sayBtn(ph.replace(/…|\.\.\./g, ""))}<span class="grow" style="font-weight:600">${PK.esc(ph)}</span></div>`).join("")}</div>` : ""}</div>` : ""}
          ${wr.ru || wr.kk ? `<div class="card pad-lg"><div class="card-head"><h3>${PK.icon("pen-line")}${PK.esc(PK.t("lv.writing"))}</h3><span class="small muted num" data-wc></span></div>
            <p>${PK.esc(PK.T(wr))}</p>
            <textarea class="textarea" data-wr rows="7" spellcheck="false" lang="en" aria-label="${PK.attr(PK.t("lv.writing"))}">${PK.esc(p.notes[draftKey] || "")}</textarea>
            <div class="row between mt12"><span class="tiny muted">${PK.esc(PK.t("lv.checkNote"))}</span><button class="btn btn-primary" data-check>${PK.icon("wand-sparkles")}<span>${PK.esc(PK.t("lv.checkText"))}</span></button></div>
            <div data-check-out class="mt16"></div></div>` : ""}`;
        if (!body.innerHTML.trim()) body.innerHTML = `<div class="card"><div class="empty">${PK.icon("mic")}<p>${PK.esc(PK.t("ex.empty"))}</p></div></div>`;

        /* role play */
        const rpStart = body.querySelector("[data-rp-start]");
        if (rpStart) rpStart.onclick = () => startRP();
        function startRP() {
          const box = body.querySelector("[data-rp]"); const my = ++token;
          let i = 0, ok = 0, total = 0;
          box.innerHTML = `<div class="stack" data-rp-log></div><div data-rp-act class="mt16"></div>`;
          const log = box.querySelector("[data-rp-log]"); const act = box.querySelector("[data-rp-act]");
          const line = (d) => { const r = document.createElement("div"); r.className = "row nowrap"; r.style.alignItems = "flex-start"; r.innerHTML = `<span class="badge ${d.s === "B" ? "lav" : "pink"}">${PK.esc(d.s || "")}</span><div class="grow"><b>${PK.esc(d.en)}</b><div class="small soft-text">${PK.esc(PK.T(d))}</div></div>${PK.sayBtn(d.en, d.s === "B" ? "en-GB" : "en-US")}`; log.appendChild(r); PK.icons(r); return r; };
          async function step() {
            if (my !== token) return;
            if (i >= dlg.length) return finish();
            const d = dlg[i];
            if (d.s !== "B") { line(d); act.innerHTML = ""; await PK.speak(d.en); if (my !== token) return; i++; return step(); }
            askB(d);
          }
          function askB(d) {
            act.innerHTML = `<div class="card soft"><div class="tiny muted">${PK.esc(PK.t("lv.yourLine"))} · ${PK.esc(PK.T(d))}</div><div class="word-en mt8">${PK.esc(d.en)}</div>
              <div class="row mt12">${PK.SR ? `<button class="btn btn-primary" data-mic>${PK.icon("mic")}<span>${PK.esc(PK.t("lv.speak"))}</span></button>` : ""}${PK.sayBtn(d.en, "en-GB")}<button class="btn btn-ghost btn-sm" data-type>${PK.icon("keyboard")}${PK.esc(PK.t("lv.typeInstead"))}</button></div>
              <form class="row nowrap mt12 ${PK.SR ? "hidden" : ""}" data-tform><input class="input" placeholder="${PK.attr(PK.t("lv.typeHere"))}" autocomplete="off" lang="en"/><button class="btn">${PK.esc(PK.t("ex.check"))}</button></form>
              ${PK.SR ? "" : `<p class="tiny muted mt8">${PK.esc(PK.t("ui.unsupported"))}</p>`}<div data-res class="mt12"></div></div>`;
            PK.icons(act);
            const res = act.querySelector("[data-res]"); const form = act.querySelector("[data-tform]");
            const judge = (said) => {
              const sim = similarity(d.en, said); const good = sim >= 0.6; total++; if (good) ok++;
              PK.answer("speaking", good, { cat: "pronunciation", q: d.en, given: said, correct: d.en, explain: "" });
              res.innerHTML = `<div class="feedback ${good ? "ok" : "bad"}" style="margin-top:0"><h4>${PK.icon(good ? "circle-check" : "circle-x")}${PK.esc(good ? PK.t("lv.good") : PK.t("lv.tryAgain"))}</h4><p><span class="muted">${PK.esc(PK.t("lv.heard"))}:</span> ${PK.esc(said)} <span class="muted num">(${Math.round(sim * 100)}%)</span></p></div><div class="ex-actions">${good ? "" : `<button class="btn" data-again>${PK.icon("rotate-ccw")}${PK.esc(PK.t("ex.retry"))}</button>`}<button class="btn btn-primary" data-go>${PK.esc(PK.t("ui.next"))}${PK.icon("arrow-right")}</button></div>`;
              PK.icons(res);
              const ag = res.querySelector("[data-again]"); if (ag) ag.onclick = () => { total--; askB(d); };
              res.querySelector("[data-go]").onclick = () => { line(d); i++; step(); };
            };
            const mic = act.querySelector("[data-mic]");
            if (mic) mic.onclick = () => {
              mic.disabled = true; mic.querySelector("span").textContent = PK.t("lv.listening");
              PK.listen("en-US").then((r) => { if (my !== token) return; const best = (r.alternatives || [r.text]).reduce((a, b) => (similarity(d.en, b) > similarity(d.en, a) ? b : a), r.text); judge(best); })
                .catch(() => { if (my !== token) return; mic.disabled = false; mic.querySelector("span").textContent = PK.t("lv.speak"); res.innerHTML = `<p class="small" style="color:var(--bad)">${PK.esc(PK.t("lv.micDenied"))}</p>`; form.classList.remove("hidden"); });
            };
            act.querySelector("[data-type]").onclick = () => { form.classList.remove("hidden"); form.querySelector("input").focus(); };
            form.onsubmit = (e) => { e.preventDefault(); const v = form.querySelector("input").value.trim(); if (!v) return; form.querySelector("button").disabled = true; form.querySelector("input").disabled = true; judge(v); };
          }
          function finish() {
            if (total > 0) PK.award(5 + ok * 3, "speaking");
            act.innerHTML = `<div class="card soft row between"><b>${PK.esc(PK.t("lv.rpDone", { ok, total }))}</b><button class="btn" data-rp-again>${PK.icon("rotate-ccw")}${PK.esc(PK.t("lv.rpAgain"))}</button></div>`;
            PK.icons(act);
            act.querySelector("[data-rp-again]").onclick = () => startRP();
            complete();
          }
          step();
        }

        /* writing */
        const ta = body.querySelector("[data-wr]");
        if (ta) {
          const wc = body.querySelector("[data-wc]");
          const upd = () => { wc.textContent = PK.t("lv.wordsCount", { n: words(ta.value), min: minW }); };
          const saveDraft = PK.debounce(() => { const P = PK.P(); P.notes[draftKey] = ta.value; PK.save(); }, 500);
          ta.addEventListener("input", () => { upd(); saveDraft(); });
          cleanups.push(() => { const P = PK.P(); if (P.notes[draftKey] !== ta.value && (ta.value || P.notes[draftKey])) { P.notes[draftKey] = ta.value; PK.save(); } });
          upd();
          const out = body.querySelector("[data-check-out]"); const cb = body.querySelector("[data-check]");
          cb.onclick = async () => {
            const text = ta.value.trim(); const n = words(text);
            if (n < Math.min(minW, 3) || !text) { out.innerHTML = `<div class="callout warn">${PK.icon("triangle-alert")}<div>${PK.esc(PK.t("lv.tooShort", { min: minW }))}</div></div>`; PK.icons(out); return; }
            cb.disabled = true; cb.querySelector("span").textContent = PK.t("lv.checking");
            try {
              const ms = await PK.api.check(text);
              if (!document.body.contains(out)) return;
              const fixed = PK.api.applyFixes(text, ms);
              out.innerHTML = ms.length ? `<h4 class="mb8">${PK.esc(PK.t("lv.issues", { n: ms.length }))}</h4><div class="list">${ms.slice(0, 30).map((m) => { const c = PK.api.category(m); const bad = text.slice(m.offset, m.offset + m.length); const rep = m.replacements && m.replacements[0] ? m.replacements[0].value : ""; return `<div class="list-row" style="align-items:flex-start"><span class="badge ${c === "spelling" ? "bad" : c === "style" ? "lav" : "warn"}">${PK.esc(PK.t("lv.cat." + c))}</span><div class="grow small"><div><s style="color:var(--bad)">${PK.esc(bad)}</s>${rep ? ` → <b style="color:var(--ok)">${PK.esc(rep)}</b>` : ""}</div><div class="soft-text">${PK.esc(m.message || "")}</div></div></div>`; }).join("")}</div><div class="card soft mt12"><div class="tiny muted mb8">${PK.esc(PK.t("lv.corrected"))}</div><div style="white-space:pre-wrap">${PK.esc(fixed)}</div></div>`
                : `<div class="feedback ok" style="margin-top:0"><h4>${PK.icon("circle-check")}${PK.esc(PK.t("lv.noIssues"))}</h4></div>`;
              PK.icons(out);
              PK.answer("writing", ms.length <= 2);
              if (n >= minW) { const P = PK.P(); if (!P.notes["wx_" + id]) { P.notes["wx_" + id] = 1; PK.save(); PK.award(15, "writing"); } complete(); }
              else out.insertAdjacentHTML("afterbegin", `<p class="small muted">${PK.esc(PK.t("lv.tooShort", { min: minW }))}</p>`);
            } catch (e) {
              out.innerHTML = `<div class="callout warn">${PK.icon("triangle-alert")}<div>${PK.esc(PK.t("ui.offline"))}</div></div>`; PK.icons(out);
            } finally { if (document.body.contains(cb)) { cb.disabled = false; cb.querySelector("span").textContent = PK.t("lv.checkText"); } }
          };
        }
      }

      return () => { token++; timers.forEach(clearTimeout); cleanups.forEach((f) => { try { f(); } catch (e) {} }); PK.stopSpeak(); try { PK._recognizer && PK._recognizer.abort(); } catch (e) {} };
    },
  });

  /* =============== diagnostic =============== */
  PK.page("diagnostic", {
    hidden: true,
    render(el) {
      const bank = (PK.diagnostic || []).filter((x) => x && x.level);
      const items = bank.slice().sort((a, b) => PK.levelIdx(a.level) - PK.levelIdx(b.level));
      const me = PK.me();
      function intro() {
        const prev = PK.P().diagnostic;
        el.innerHTML = `
          <div class="page-head"><div><h1>${hl(PK.t("dg.title"))}</h1><p>${PK.esc(PK.t("dg.sub"))}</p></div><div class="actions"><a class="btn" href="#/levels">${PK.icon("arrow-left")}${PK.esc(PK.t("dg.toLevels"))}</a></div></div>
          ${items.length ? `<div class="card pad-lg" style="max-width:760px">
            <div class="row"><span class="badge pink">${PK.icon("list-checks")}${PK.esc(PK.t("dg.items", { n: items.length }))}</span><span class="badge">${PK.icon("timer")}${PK.esc(PK.t("dg.time"))}</span><span class="badge">A0 → C2</span></div>
            <p class="mt16 soft-text">${PK.esc(PK.t("dg.how"))}</p>
            ${prev ? `<p class="small muted">${PK.esc(PK.t("dg.prev", { level: prev.level, date: PK.fmtDate(prev.date) }))}</p>` : ""}
            <button class="btn btn-primary btn-lg mt8" data-start>${PK.icon("play")}${PK.esc(PK.t("dg.start"))}</button></div>`
            : `<div class="card"><div class="empty">${PK.icon("target")}<p>${PK.esc(PK.t("dg.empty"))}</p></div></div>`}`;
        const s = el.querySelector("[data-start]"); if (s) s.onclick = run;
      }
      function run() {
        el.innerHTML = `<div class="page-head"><div><h1>${hl(PK.t("dg.title"))}</h1></div></div><div class="card pad-lg" data-ex></div>`;
        PK.exercise(el.querySelector("[data-ex]"), items, { skill: "grammar", xp: 4, onFinish: (score, total, results) => result(results) });
      }
      function result(results) {
        const by = {}; PK.LEVEL_IDS.forEach((l) => (by[l] = { ok: 0, total: 0 }));
        results.forEach((r) => { const l = r.item.level; if (by[l]) { by[l].total++; if (r.ok) by[l].ok++; } });
        let level = "A0";
        for (const l of PK.LEVEL_IDS) { const b = by[l]; if (!b.total) continue; if (b.ok >= Math.ceil(b.total * 0.75)) level = l; else break; }
        const score = results.filter((r) => r.ok).length;
        const P = PK.P(); P.diagnostic = { level, score, total: results.length, date: new Date().toISOString() }; PK.save();
        const above = me && me.role === "student" && PK.levelIdx(level) > PK.levelIdx(me.level);
        const L = PK.level(level);
        el.innerHTML = `
          <div class="page-head"><div><h1>${hl(PK.t("dg.title"))}</h1></div></div>
          <div class="grid g2">
            <div class="card pad-lg center"><div class="tiny muted">${PK.esc(PK.t("dg.result"))}</div>
              <div style="font-family:var(--font-display);font-size:64px;font-weight:600;color:var(--pink-700);line-height:1.1" class="mt8">${PK.esc(level)}</div>
              <div style="font-weight:600">${PK.esc(L.name)} · ${PK.esc(levelName(L))}</div>
              <p class="soft-text mt8">${PK.esc(PK.t("dg.score", { score, total: results.length }))}</p>
              <div class="card soft mt16" style="text-align:left"><div class="tiny muted mb8">${PK.esc(PK.t("dg.recTitle"))}</div>${PK.esc(PK.t("dg.rec." + level))}</div>
              ${above ? `<div class="callout mt16" style="text-align:left">${PK.icon("info")}<div>${PK.esc(PK.t("dg.teacherNote", { cur: me.level, level }))}</div></div>` : ""}
              <div class="row mt16" style="justify-content:center">
                ${PK.canLevel(level) ? `<a class="btn btn-primary" href="#/level/${level}">${PK.esc(PK.t("dg.goLevel", { level }))}${PK.icon("arrow-right")}</a>` : `<a class="btn btn-primary" href="#/levels">${PK.esc(PK.t("dg.toLevels"))}</a>`}
                <button class="btn" data-retake>${PK.icon("rotate-ccw")}${PK.esc(PK.t("dg.retake"))}</button></div>
            </div>
            <div class="card pad-lg"><h3 class="mb16">${PK.esc(PK.t("dg.byLevel"))}</h3><div class="stack">
              ${PK.LEVEL_IDS.filter((l) => by[l].total).map((l) => { const b = by[l]; const pc = Math.round((b.ok / b.total) * 100); return `<div><div class="row between small"><span><span class="lvl">${l}</span></span><span class="num">${b.ok} / ${b.total}</span></div><div class="mt8">${PK.bar(pc, pc >= 75 ? "" : "light")}</div></div>`; }).join("")}
            </div></div>
          </div>`;
        el.querySelector("[data-retake]").onclick = run;
        PK.icons(el);
        window.scrollTo(0, 0);
      }
      intro();
      return () => PK.stopSpeak();
    },
  });
})();
