/* Pinklish — AI tutor Lily: an honest rule-based tutor (platform data + LanguageTool + MyMemory) with role-play scenarios. */
(function () {
  "use strict";

  PK.addStrings({
    ru: {
      "ly.title": "AI-преподаватель *Lily*", "ly.sub": "Объясняет грамматику, проверяет предложения, переводит, даёт упражнения и разговаривает с вами по-английски.",
      "ly.demo": "Lily работает в демо-режиме на правилах платформы, LanguageTool и MyMemory; для живого ИИ можно подключить API.",
      "ly.voiceOn": "Голос включён", "ly.voiceOff": "Голос выключен", "ly.clear": "Очистить чат", "ly.clearQ": "Очистить чат с Lily?", "ly.clearText": "История сообщений будет удалена из этого браузера.",
      "ly.ph": "Напишите Lily сообщение…", "ly.send": "Отправить", "ly.mic": "Сказать голосом", "ly.listening": "Слушаю…", "ly.left": "Сегодня осталось сообщений: {n} из {max}",
      "ly.limitTitle": "Дневной лимит бесплатного плана", "ly.limitText": "В плане Free можно отправить Lily {max} сообщений в день. Продолжим завтра — или откройте безлимитный чат в подписке Plus.", "ly.upgrade": "Посмотреть подписку",
      "ly.greet": "Привет, я Lily — ваш преподаватель английского. Я умею объяснять грамматику, проверять предложения, переводить, объяснять слова, давать упражнения и болтать с вами по-английски. С чего начнём?",
      "ly.helpTitle": "Вот что я умею:", "ly.can1": "Объяснить грамматику: «Объясни Present Perfect»", "ly.can2": "Проверить предложение: «Проверь: She don't like coffee»", "ly.can3": "Перевести: «Переведи: доброе утро»",
      "ly.can4": "Объяснить слово: «Что значит resilient?»", "ly.can5": "Дать упражнение: «Дай упражнение»", "ly.can6": "Советы к экзамену и разговор по-английски — просто напишите мне на английском",
      "ly.notUnderstood": "Я пока не поняла запрос. Попробуйте одну из подсказок ниже.", "ly.askCheck": "Напишите английское предложение — я его проверю.", "ly.askTranslate": "Напишите текст, который нужно перевести.",
      "ly.translation": "Перевод", "ly.alts": "Другие варианты", "ly.noMistakes": "Ошибок не нашла. Предложение звучит правильно.", "ly.corrected": "Исправленный вариант", "ly.issues": "Что исправить",
      "ly.wordNotFound": "Этого слова нет в словаре платформы. Вот машинный перевод:", "ly.wordAsk": "Напишите английское слово, например: «Что значит confident?»", "ly.example": "Пример",
      "ly.openGrammar": "Открыть тему", "ly.practiceThis": "Упражнение по теме", "ly.grammarMenu": "Какую тему объяснить? Вот несколько тем вашего уровня:", "ly.grammarEmpty": "Темы грамматики пока не загружены.",
      "ly.exReady": "Подготовила упражнение из 5 заданий.", "ly.exReadyG": "Подготовила упражнение по теме «{topic}».", "ly.exStart": "Начать упражнение", "ly.exTitle": "Упражнение от Lily",
      "ly.exResult": "Результат упражнения: {score} из {total}.", "ly.exGood": "Отличная работа.", "ly.exMore": "Давайте повторим ещё раз чуть позже.", "ly.exEmpty": "Пока не из чего составить упражнение — данные ещё загружаются.",
      "ly.examTitle": "Как подготовиться к экзамену {level}", "ly.openExam": "Экзамен {level}", "ly.allExams": "Все экзамены",
      "ly.tips.A": "Повторяйте слова каждый день в карточках — по 10–15 минут.|Выучите формы to be и Present Simple до автоматизма.|Читайте короткие тексты вслух и слушайте диалоги уровня.|Перед экзаменом пройдите промежуточный тест уровня.",
      "ly.tips.B1": "Сравнивайте Past Simple и Present Perfect — это частая ловушка.|Пишите короткие письма по 80–100 слов и проверяйте их в разделе «Письмо».|Слушайте видеоуроки уровня и пересказывайте их вслух.|Разберите свои ошибки в «Работе над ошибками».",
      "ly.tips.B2": "Тренируйте эссе с аргументами: вступление, 2 аргумента, вывод.|Повторите пассив, условные предложения и косвенную речь.|Учите слова в словосочетаниях, а не по одному.|Делайте пробный экзамен на время.",
      "ly.tips.C": "Читайте академические и публицистические тексты, выписывайте связки.|Отрабатывайте перевод в Школе переводчиков: точность и стиль.|Следите за регистром: формальный и разговорный стиль.|Записывайте себя и сравнивайте с образцом.",
      "ly.scenStop": "Чтобы выйти из сценария, напишите «стоп».", "ly.scenNotFound": "Такой сценарий не найден.", "ly.hint": "Подсказка", "ly.sample": "Можно ответить так", "ly.grammarNote": "Заметка по грамматике",
      "ly.scenDone": "Сценарий завершён: {good} из {total} ответов по теме.", "ly.scenAgain": "Пройти ещё раз", "ly.scenOther": "Другие сценарии", "ly.scenStopped": "Сценарий остановлен. Возвращайтесь, когда захотите.",
      "ly.scenarios": "Ролевые сценарии", "ly.scenEmpty": "Сценарии пока не загружены", "ly.quick": "Быстрые действия", "ly.err": "Что-то пошло не так. Попробуйте ещё раз.", "ly.micErr": "Не удалось распознать речь. Проверьте доступ к микрофону.",
      "ly.q.grammar": "Объясни грамматику", "ly.q.check": "Проверь предложение", "ly.q.translate": "Переведи", "ly.q.word": "Объясни слово", "ly.q.ex": "Дай упражнение", "ly.q.exam": "Советы к экзамену", "ly.q.talk": "Поговорим по-английски",
      "ly.s.grammar": "Объясни Present Perfect", "ly.s.word": "Что значит resilient?", "ly.s.ex": "Дай упражнение", "ly.s.exam": "Советы к экзамену", "ly.pre.check": "Проверь: ", "ly.pre.translate": "Переведи: ",
      "ly.cat.spelling": "орфография", "ly.cat.punctuation": "пунктуация", "ly.cat.style": "стиль", "ly.cat.grammar": "грамматика", "ly.you": "Вы",
    },
    kk: {
      "ly.title": "AI-оқытушы *Lily*", "ly.sub": "Грамматиканы түсіндіреді, сөйлемдерді тексереді, аударады, жаттығу береді және сізбен ағылшынша сөйлеседі.",
      "ly.demo": "Lily платформа ережелері, LanguageTool және MyMemory негізінде демо-режимде жұмыс істейді; нағыз ЖИ үшін API қосуға болады.",
      "ly.voiceOn": "Дауыс қосулы", "ly.voiceOff": "Дауыс өшірулі", "ly.clear": "Чатты тазалау", "ly.clearQ": "Lily-мен чатты тазалау керек пе?", "ly.clearText": "Хабарлама тарихы осы браузерден өшіріледі.",
      "ly.ph": "Lily-ге хабарлама жазыңыз…", "ly.send": "Жіберу", "ly.mic": "Дауыспен айту", "ly.listening": "Тыңдап тұрмын…", "ly.left": "Бүгін қалған хабарламалар: {max} ішінен {n}",
      "ly.limitTitle": "Тегін жоспардың күндізгі лимиті", "ly.limitText": "Free жоспарында Lily-ге күніне {max} хабарлама жіберуге болады. Ертең жалғастырайық — немесе Plus жазылымында шексіз чатты ашыңыз.", "ly.upgrade": "Жазылымды көру",
      "ly.greet": "Сәлем, мен Lily — сіздің ағылшын тілі оқытушыңызбын. Грамматиканы түсіндіре аламын, сөйлемдерді тексеремін, аударамын, сөздердің мағынасын айтамын, жаттығу беремін және сізбен ағылшынша сөйлесемін. Неден бастаймыз?",
      "ly.helpTitle": "Міне, мен не істей аламын:", "ly.can1": "Грамматиканы түсіндіру: «Present Perfect түсіндірші»", "ly.can2": "Сөйлемді тексеру: «Тексер: She don't like coffee»", "ly.can3": "Аудару: «Аудар: қайырлы таң»",
      "ly.can4": "Сөзді түсіндіру: «resilient сөзінің мағынасы»", "ly.can5": "Жаттығу беру: «Жаттығу бер»", "ly.can6": "Емтиханға кеңестер және ағылшынша әңгіме — маған ағылшынша жаза беріңіз",
      "ly.notUnderstood": "Сұрауды әзірге түсінбедім. Төмендегі кеңестердің бірін байқап көріңіз.", "ly.askCheck": "Ағылшынша сөйлем жазыңыз — мен оны тексеремін.", "ly.askTranslate": "Аудару керек мәтінді жазыңыз.",
      "ly.translation": "Аударма", "ly.alts": "Басқа нұсқалар", "ly.noMistakes": "Қате таппадым. Сөйлем дұрыс естіледі.", "ly.corrected": "Түзетілген нұсқа", "ly.issues": "Нені түзету керек",
      "ly.wordNotFound": "Бұл сөз платформа сөздігінде жоқ. Міне, машиналық аударма:", "ly.wordAsk": "Ағылшын сөзін жазыңыз, мысалы: «confident сөзінің мағынасы»", "ly.example": "Мысал",
      "ly.openGrammar": "Тақырыпты ашу", "ly.practiceThis": "Тақырып бойынша жаттығу", "ly.grammarMenu": "Қай тақырыпты түсіндірейін? Міне, сіздің деңгейіңіздің бірнеше тақырыбы:", "ly.grammarEmpty": "Грамматика тақырыптары әлі жүктелмеген.",
      "ly.exReady": "5 тапсырмадан тұратын жаттығу дайындадым.", "ly.exReadyG": "«{topic}» тақырыбы бойынша жаттығу дайындадым.", "ly.exStart": "Жаттығуды бастау", "ly.exTitle": "Lily-ден жаттығу",
      "ly.exResult": "Жаттығу нәтижесі: {total} ішінен {score}.", "ly.exGood": "Керемет жұмыс.", "ly.exMore": "Кейінірек тағы бір рет қайталайық.", "ly.exEmpty": "Жаттығу құрастыруға әзірге дерек жоқ — мәліметтер әлі жүктелуде.",
      "ly.examTitle": "{level} емтиханына қалай дайындалу керек", "ly.openExam": "{level} емтиханы", "ly.allExams": "Барлық емтихандар",
      "ly.tips.A": "Сөздерді күн сайын карточкалармен қайталаңыз — 10–15 минуттан.|to be формалары мен Present Simple-ді автоматты түрде білетіндей үйреніңіз.|Қысқа мәтіндерді дауыстап оқып, деңгей диалогтарын тыңдаңыз.|Емтихан алдында деңгейдің аралық тестінен өтіңіз.",
      "ly.tips.B1": "Past Simple мен Present Perfect-ті салыстырыңыз — бұл жиі кездесетін тұзақ.|80–100 сөздік қысқа хаттар жазып, оларды «Жазу» бөлімінде тексеріңіз.|Деңгей бейнесабақтарын тыңдап, оларды дауыстап айтып беріңіз.|Қателеріңізді «Қатемен жұмыс» бөлімінде талдаңыз.",
      "ly.tips.B2": "Дәлелді эссе жазуды жаттықтырыңыз: кіріспе, 2 дәлел, қорытынды.|Ырықсыз етісті, шартты сөйлемдерді және төлеу сөзді қайталаңыз.|Сөздерді жеке емес, тіркестермен үйреніңіз.|Уақытқа сынақ емтихан тапсырыңыз.",
      "ly.tips.C": "Академиялық және публицистикалық мәтіндерді оқып, байланыстырушы сөздерді жазып алыңыз.|Аудармашылар мектебінде аударманы жаттықтырыңыз: дәлдік пен стиль.|Регистрді қадағалаңыз: ресми және ауызекі стиль.|Өзіңізді жазып алып, үлгімен салыстырыңыз.",
      "ly.scenStop": "Сценарийден шығу үшін «тоқта» деп жазыңыз.", "ly.scenNotFound": "Мұндай сценарий табылмады.", "ly.hint": "Кеңес", "ly.sample": "Былай жауап беруге болады", "ly.grammarNote": "Грамматика бойынша ескерту",
      "ly.scenDone": "Сценарий аяқталды: {total} жауаптың {good}-і тақырыпқа сай.", "ly.scenAgain": "Қайта өту", "ly.scenOther": "Басқа сценарийлер", "ly.scenStopped": "Сценарий тоқтатылды. Қалаған кезде қайта оралыңыз.",
      "ly.scenarios": "Рөлдік сценарийлер", "ly.scenEmpty": "Сценарийлер әлі жүктелмеген", "ly.quick": "Жылдам әрекеттер", "ly.err": "Бірдеңе дұрыс болмады. Қайталап көріңіз.", "ly.micErr": "Сөйлеуді тану мүмкін болмады. Микрофонға рұқсатты тексеріңіз.",
      "ly.q.grammar": "Грамматиканы түсіндір", "ly.q.check": "Сөйлемді тексер", "ly.q.translate": "Аудар", "ly.q.word": "Сөзді түсіндір", "ly.q.ex": "Жаттығу бер", "ly.q.exam": "Емтиханға кеңес", "ly.q.talk": "Ағылшынша сөйлесейік",
      "ly.s.grammar": "Present Perfect түсіндірші", "ly.s.word": "resilient сөзінің мағынасы", "ly.s.ex": "Жаттығу бер", "ly.s.exam": "Емтиханға кеңес", "ly.pre.check": "Тексер: ", "ly.pre.translate": "Аудар: ",
      "ly.cat.spelling": "емле", "ly.cat.punctuation": "тыныс белгілері", "ly.cat.style": "стиль", "ly.cat.grammar": "грамматика", "ly.you": "Сіз",
    },
    en: {
      "ly.title": "AI tutor *Lily*", "ly.sub": "Explains grammar, checks sentences, translates, gives exercises and chats with you in English.",
      "ly.demo": "Lily runs in demo mode on platform rules, LanguageTool and MyMemory; a live AI can be connected via an API.",
      "ly.voiceOn": "Voice on", "ly.voiceOff": "Voice off", "ly.clear": "Clear chat", "ly.clearQ": "Clear the chat with Lily?", "ly.clearText": "The message history will be removed from this browser.",
      "ly.ph": "Write a message to Lily…", "ly.send": "Send", "ly.mic": "Speak", "ly.listening": "Listening…", "ly.left": "Messages left today: {n} of {max}",
      "ly.limitTitle": "Free plan daily limit", "ly.limitText": "On the Free plan you can send Lily {max} messages a day. Let's continue tomorrow — or unlock unlimited chat with Plus.", "ly.upgrade": "See plans",
      "ly.greet": "Hi, I'm Lily, your English tutor. I can explain grammar, check your sentences, translate, explain words, give you exercises and chat with you in English. Where shall we start?",
      "ly.helpTitle": "Here's what I can do:", "ly.can1": "Explain grammar: “Explain Present Perfect”", "ly.can2": "Check a sentence: “Check: She don't like coffee”", "ly.can3": "Translate: “Translate: доброе утро”",
      "ly.can4": "Explain a word: “What does resilient mean?”", "ly.can5": "Give an exercise: “Give me an exercise”", "ly.can6": "Exam tips and English small talk — just write to me in English",
      "ly.notUnderstood": "I didn't quite get that. Try one of the suggestions below.", "ly.askCheck": "Write an English sentence and I'll check it.", "ly.askTranslate": "Write the text you want to translate.",
      "ly.translation": "Translation", "ly.alts": "Other options", "ly.noMistakes": "I found no mistakes. The sentence sounds right.", "ly.corrected": "Corrected version", "ly.issues": "What to fix",
      "ly.wordNotFound": "This word isn't in the platform dictionary. Here is a machine translation:", "ly.wordAsk": "Write an English word, for example: “What does confident mean?”", "ly.example": "Example",
      "ly.openGrammar": "Open topic", "ly.practiceThis": "Practise this topic", "ly.grammarMenu": "Which topic shall I explain? Here are some topics for your level:", "ly.grammarEmpty": "Grammar topics are not loaded yet.",
      "ly.exReady": "I've prepared a 5-task exercise.", "ly.exReadyG": "I've prepared an exercise on “{topic}”.", "ly.exStart": "Start exercise", "ly.exTitle": "Exercise from Lily",
      "ly.exResult": "Exercise result: {score} of {total}.", "ly.exGood": "Great work.", "ly.exMore": "Let's review it again a bit later.", "ly.exEmpty": "There's nothing to build an exercise from yet — data is still loading.",
      "ly.examTitle": "How to prepare for the {level} exam", "ly.openExam": "{level} exam", "ly.allExams": "All exams",
      "ly.tips.A": "Review words every day with flashcards — 10–15 minutes.|Learn the forms of to be and Present Simple until they're automatic.|Read short texts aloud and listen to level dialogues.|Take the level progress test before the exam.",
      "ly.tips.B1": "Compare Past Simple and Present Perfect — a common trap.|Write short letters of 80–100 words and check them in Writing.|Watch the level video lessons and retell them aloud.|Go through your mistakes in Mistake review.",
      "ly.tips.B2": "Practise argumentative essays: introduction, two arguments, conclusion.|Review the passive, conditionals and reported speech.|Learn words in collocations, not one by one.|Take a timed mock exam.",
      "ly.tips.C": "Read academic and opinion texts and note linking phrases.|Practise translation in the translator school: accuracy and style.|Watch your register: formal versus conversational.|Record yourself and compare with a model.",
      "ly.scenStop": "To leave the scenario, type “stop”.", "ly.scenNotFound": "Scenario not found.", "ly.hint": "Hint", "ly.sample": "You could say", "ly.grammarNote": "Grammar note",
      "ly.scenDone": "Scenario finished: {good} of {total} answers on topic.", "ly.scenAgain": "Play again", "ly.scenOther": "Other scenarios", "ly.scenStopped": "Scenario stopped. Come back any time.",
      "ly.scenarios": "Role-play scenarios", "ly.scenEmpty": "Scenarios are not loaded yet", "ly.quick": "Quick actions", "ly.err": "Something went wrong. Please try again.", "ly.micErr": "Couldn't recognise speech. Check microphone access.",
      "ly.q.grammar": "Explain grammar", "ly.q.check": "Check a sentence", "ly.q.translate": "Translate", "ly.q.word": "Explain a word", "ly.q.ex": "Give an exercise", "ly.q.exam": "Exam tips", "ly.q.talk": "Let's talk in English",
      "ly.s.grammar": "Explain Present Perfect", "ly.s.word": "What does resilient mean?", "ly.s.ex": "Give me an exercise", "ly.s.exam": "Exam tips", "ly.pre.check": "Check: ", "ly.pre.translate": "Translate: ",
      "ly.cat.spelling": "spelling", "ly.cat.punctuation": "punctuation", "ly.cat.style": "style", "ly.cat.grammar": "grammar", "ly.you": "You",
    },
  });

  const hl = (s) => PK.esc(s).replace(/\*(.+?)\*/, '<span class="hl">$1</span>');
  const FREE_MAX = 15;
  const AV = `<span class="lily-av" aria-hidden="true"><svg viewBox="0 0 40 40" width="32" height="32"><defs><linearGradient id="lilyg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE4EF"/><stop offset="1" stop-color="#F9A8D4"/></linearGradient></defs><circle cx="20" cy="20" r="19.5" fill="url(#lilyg)"/><path d="M9.5 23c-.6-7.4 4-13 10.5-13s11.1 5.6 10.5 13c-1.6-4.6-5.4-7.4-10.5-7.4S11.1 18.4 9.5 23z" fill="#BE185D"/><path d="M12.5 22.5c.6 5.2 3.7 8.5 7.5 8.5s6.9-3.3 7.5-8.5" fill="none" stroke="#9D174D" stroke-width="1.3" stroke-linecap="round"/><circle cx="16.4" cy="22.6" r="1.25" fill="#2B1D24"/><circle cx="23.6" cy="22.6" r="1.25" fill="#2B1D24"/><path d="M17.3 26.6c1.6 1.3 3.8 1.3 5.4 0" fill="none" stroke="#BE185D" stroke-width="1.4" stroke-linecap="round"/></svg></span>`;

  /* ---------- small html builders (everything escaped) ---------- */
  const P = (s) => `<p>${PK.esc(s)}</p>`;
  const EN = (s) => `<p class="lily-en"><b>${PK.esc(s)}</b> ${PK.sayBtn(s)}</p>`;
  const BTN = (label, act, icon, primary) => `<button class="btn btn-sm ${primary ? "btn-primary" : "btn-soft"}" data-act="${PK.attr(act)}">${icon ? PK.icon(icon) : ""}${PK.esc(label)}</button>`;
  const ROW = (...b) => `<div class="row lily-acts">${b.join("")}</div>`;
  const CHIP = (s) => `<span class="lily-f">${PK.esc(s)}</span>`;
  const withTimeout = (p, ms) => { let t; return Promise.race([p, new Promise((_, rej) => { t = setTimeout(() => rej(new Error("timeout")), ms); })]).finally(() => clearTimeout(t)); };

  function injectCss() {
    if (document.getElementById("pk-lily-css")) return;
    const st = document.createElement("style"); st.id = "pk-lily-css";
    st.textContent = `
      .lily-row{display:flex;gap:8px;align-items:flex-end;align-self:flex-start;max-width:86%;min-width:0}
      .lily-row .msg{max-width:100%;min-width:0;white-space:normal;overflow-wrap:anywhere}
      .lily-av{width:32px;height:32px;flex:none;border-radius:50%;box-shadow:0 0 0 1px rgba(190,24,93,.15)}
      .lily-av svg{display:block}
      .msg.me{overflow-wrap:anywhere}
      .msg p{margin:0 0 6px}.msg p:last-child{margin-bottom:0}
      .msg ul{margin:4px 0 6px;padding-left:18px}
      .lily-en{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .lily-en .say{width:26px;height:26px}
      .lily-acts{margin-top:8px;gap:8px}
      .lily-f{display:inline-block;font-family:ui-monospace,"SF Mono",Menlo,monospace;font-size:12.5px;font-weight:600;padding:3px 8px;border-radius:8px;background:var(--pink-50);color:var(--pink-800);margin:2px 4px 2px 0}
      .lily-typing span{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--ink-3);margin:0 2px;animation:lilyb 1s infinite ease-in-out}
      .lily-typing span:nth-child(2){animation-delay:.15s}.lily-typing span:nth-child(3){animation-delay:.3s}
      @keyframes lilyb{0%,80%,100%{opacity:.25}40%{opacity:1}}
      .lily-layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px}
      .lily-chat.chat{padding:16px}
      @media (max-width:1000px){.lily-layout{grid-template-columns:1fr}}
      @media (max-width:640px){.lily-row{max-width:96%}.lily-chat.chat{padding:12px;height:calc(100vh - 220px)}}`;
    document.head.appendChild(st);
  }

  /* ---------- intent patterns (normalised text, ru/kk/en) ---------- */
  const RE = {
    stop: /^(stop|стоп|тоқта|toqta|хватит|exit|выход)$/,
    translate: /^\s*(переведи(те)?|перевести|перевод|translate|аудар(ып беріңіз|ып бер|ыңыз|шы)?)(\s*[:\-—]\s*|\s+|$)/i,
    check: /^\s*(проверь(те)?|проверить|провери|исправь(те)?|исправить|check|correct|fix|тексер(іңіз|ші)?|түзет(іңіз|ші)?)(\s*[:\-—]\s*|\s+|$)/i,
    exercise: /(упражнен|задани|потренир|exercise|practice|quiz|drill|тапсырма|жаттығу)/,
    word: /(что значит|что означает|значение слова|значение|meaning of|what does|what is the meaning|define|мағынасы|деген не|сөзі не)/,
    exam: /(экзамен|exam|ielts|toefl|емтихан|сертификат|certificate)/,
    grammar: /(объясни|объяснить|правило|грамматик|что такое|как использовать|когда использовать|explain|grammar|rule|tense|время|времена|түсіндір|ереже|шақ)/,
    help: /(помощь|помоги|что ты умеешь|что умеешь|help|what can you do|көмек|не істей аласың)/,
    greet: /^(привет|здравствуй(те)?|добрый (день|вечер)|доброе утро|сәлем|салем|сәлеметсіз бе|hello|hi|hey|good (morning|afternoon|evening))( |$)/,
  };
  const ALIASES = [["артикл", "article"], ["пассив", "passive"], ["страдательн", "passive"], ["ырықсыз", "passive"], ["условн", "conditional"], ["шартты", "conditional"], ["модальн", "modal"], ["модаль", "modal"], ["косвенн", "reported"], ["төлеу", "reported"], ["сравнит", "comparative"], ["предлог", "preposition"], ["герунди", "gerund"], ["инфинитив", "infinitive"], ["неправильн", "irregular"], ["бұрыс", "irregular"], ["множествен", "plural"], ["көпше", "plural"], ["местоимен", "pronoun"], ["есімдік", "pronoun"], ["to be", "to-be"], ["there is", "there"], ["оборот", "there"]];

  function findGrammar(n) {
    let best = null, bs = 0;
    (PK.grammar || []).forEach((g) => {
      const names = [g.id.replace(/-/g, " "), g.title && g.title.en, g.title && g.title.ru, g.title && g.title.kk].filter(Boolean).map(PK.norm).filter((x) => x.length > 2);
      let s = 0;
      names.forEach((nm) => { if (n.includes(nm)) s = Math.max(s, 100 + nm.length); });
      if (!s) { const ws = PK.norm(g.id.replace(/-/g, " ")).split(" ").filter((w) => w.length > 2); const hit = ws.filter((w) => new RegExp("(^| )" + w + "( |$)").test(n)).length; if (ws.length && hit === ws.length) s = 50 + hit; }
      if (!s) ALIASES.forEach(([k, id]) => { if (n.includes(k) && g.id.includes(id)) s = Math.max(s, 40 - PK.levelIdx(g.level)); });
      if (s > bs) { bs = s; best = g; }
    });
    return best;
  }
  function findTense(n) { return (PK.tenses || []).find((t) => n.includes(PK.norm(t.name))) || null; }
  const levelGroup = (lvl) => { const i = PK.levelIdx(lvl); return i <= 1 ? "A" : i <= 3 ? "B1" : i === 4 ? "B2" : "C"; };

  const FOLLOW = {
    A: ["Do you like tea or coffee?", "What is your favourite colour?", "Do you have a sister or a brother?", "What do you do in the evening?", "What is your favourite food?"],
    B1: ["What did you do last weekend?", "What are your plans for the summer?", "Why do you want to learn English?", "What is the best film you have seen this year?", "What do you usually do after classes?"],
    B2: ["What would you do if you had a free week?", "How has your university changed you so far?", "Which skill would you like to master and why?", "What is something you have recently changed your mind about?"],
    C: ["If you could live in any country, where would it be and why?", "Do you think machine translation will replace human translators?", "How has social media changed the way we communicate?", "What would you change about higher education in Kazakhstan?"],
  };
  const SMALL = [
    [/(how are you|how r u|how s it going|how are things|how do you do)/, () => "I'm doing great, thank you for asking. I love chatting with my students."],
    [/(what is your name|what s your name|who are you)/, () => "I'm Lily, your English tutor on Pinklish. I'm here to help you practise every day."],
    [/(?:my name is|call me) ([a-z]+)/, (m) => { const nm = m[1]; return `Nice to meet you, ${nm.charAt(0).toUpperCase() + nm.slice(1)}. What a lovely name.`; }],
    [/(let s talk|lets talk|talk to me|chat with me|small talk|speak english)/, () => "Of course, let's chat in English. Don't worry about mistakes — I'll help you."],
    [/(thank|thanks|thx)/, () => "You're very welcome. I'm always happy to help."],
    [/(bye|goodbye|see you|good night)/, () => "Bye for now. See you soon — keep practising."],
    [/(weather|rain|snow|sunny|cold|hot|warm|wind)/, () => "Weather is a perfect small-talk topic. In Taldykorgan the winters can be really cold, can't they?"],
    [/(university|study|student|class|lesson|teacher|homework)/, () => "University life is busy but exciting. Studying languages is a great choice for a future translator."],
    [/(music|song|singer|film|movie|series|book|read)/, () => "That sounds interesting. Books, films and songs are a wonderful way to learn real English."],
    [/(food|eat|cook|tea|coffee|breakfast|lunch|dinner)/, () => "Yummy. Talking about food is one of my favourite topics."],
    [/(travel|trip|country|city|almaty|astana|abroad|holiday|vacation)/, () => "Travelling is the best motivation to learn English. Where would you like to go?"],
    [/(family|mother|mom|mum|father|dad|sister|brother|parents|grandmother)/, () => "Family is so important. It's lovely that you want to talk about them."],
    [/(tired|sad|bored|stress|nervous|worried)/, () => "I'm sorry to hear that. Take a short break, drink some water, and remember: small steps, big dreams."],
    [/(happy|great|good|fine|excellent|wonderful|ok|okay)/, () => "That's wonderful to hear."],
    [/^(hello|hi|hey|good morning|good afternoon|good evening)/, () => "Hello. It's lovely to see you here."],
  ];

  PK.page("tutor", {
    render(el, params) {
      injectCss();
      const me = PK.me();
      const key = "lily_" + me.id, cntKey = "lily_cnt_" + me.id;
      let msgs = PK.store.get(key, []); if (!Array.isArray(msgs)) msgs = [];
      let voice = !!PK.store.get("lily_voice", false);
      let scen = null, busy = false, alive = true, pending = null, listening = false;
      const unlimited = () => PK.hasPlan("plus");
      const used = () => { const c = PK.store.get(cntKey, null); return c && c.day === PK.today() ? c.n : 0; };
      const bump = () => PK.store.set(cntKey, { day: PK.today(), n: used() + 1 });
      const scenarios = PK.scenarios || [];

      el.innerHTML = `
        <div class="page-head"><div class="row nowrap" style="align-items:center">${AV.replace('width="32" height="32"', 'width="48" height="48"').replace('class="lily-av"', 'class="lily-av" style="width:48px;height:48px"')}<div><h1>${hl(PK.t("ly.title"))}</h1><p>${PK.esc(PK.t("ly.sub"))}</p></div></div>
          <div class="actions"><button class="btn" data-voice aria-pressed="${voice}"></button><button class="btn btn-ghost" data-clear>${PK.icon("trash-2")}${PK.esc(PK.t("ly.clear"))}</button></div></div>
        <div class="callout mb16 small">${PK.icon("info")}<div>${PK.esc(PK.t("ly.demo"))}</div></div>
        <div class="lily-layout">
          <div class="card lily-chat chat">
            <div class="chat-log" data-log aria-live="polite"></div>
            <div class="chips scroll" data-quick style="padding:8px 0 4px">
              <button class="chip" data-q="send:${PK.attr(PK.t("ly.s.grammar"))}">${PK.icon("book-open-check")}${PK.esc(PK.t("ly.q.grammar"))}</button>
              <button class="chip" data-q="pre:${PK.attr(PK.t("ly.pre.check"))}">${PK.icon("wand-sparkles")}${PK.esc(PK.t("ly.q.check"))}</button>
              <button class="chip" data-q="pre:${PK.attr(PK.t("ly.pre.translate"))}">${PK.icon("languages")}${PK.esc(PK.t("ly.q.translate"))}</button>
              <button class="chip" data-q="send:${PK.attr(PK.t("ly.s.word"))}">${PK.icon("book-a")}${PK.esc(PK.t("ly.q.word"))}</button>
              <button class="chip" data-q="send:${PK.attr(PK.t("ly.s.ex"))}">${PK.icon("dumbbell")}${PK.esc(PK.t("ly.q.ex"))}</button>
              <button class="chip" data-q="send:${PK.attr(PK.t("ly.s.exam"))}">${PK.icon("graduation-cap")}${PK.esc(PK.t("ly.q.exam"))}</button>
              <button class="chip" data-q="send:Let's talk in English">${PK.icon("messages-square")}${PK.esc(PK.t("ly.q.talk"))}</button>
            </div>
            <form class="chat-input" data-form>
              ${PK.SR ? `<button type="button" class="btn btn-icon" data-mic title="${PK.attr(PK.t("ly.mic"))}" aria-label="${PK.attr(PK.t("ly.mic"))}">${PK.icon("mic")}</button>` : ""}
              <input class="input" data-input maxlength="600" autocomplete="off" placeholder="${PK.attr(PK.t("ly.ph"))}" aria-label="${PK.attr(PK.t("ly.ph"))}"/>
              <button class="btn btn-primary btn-icon" data-send title="${PK.attr(PK.t("ly.send"))}" aria-label="${PK.attr(PK.t("ly.send"))}">${PK.icon("send")}</button>
            </form>
            <div class="tiny muted mt8" data-left></div>
          </div>
          <div class="stack">
            <div class="card"><div class="card-head"><h3>${PK.icon("sparkles")}${PK.esc(PK.t("ly.scenarios"))}</h3></div>
              ${scenarios.length ? `<div class="list">${scenarios.map((s) => `<button class="list-row" data-act="scen:${PK.attr(s.id)}" style="background:none;border:0;border-bottom:1px solid var(--line);width:100%;text-align:left;cursor:pointer;font:inherit;color:inherit;padding:10px 0;min-height:44px"><span class="ic-box" style="width:32px;height:32px">${PK.icon(s.icon || "messages-square")}</span><span class="grow small" style="font-weight:600">${PK.esc(PK.L(s.title))}</span>${s.level ? `<span class="lvl">${PK.esc(s.level)}</span>` : ""}</button>`).join("")}</div>` : `<p class="small muted">${PK.esc(PK.t("ly.scenEmpty"))}</p>`}
            </div>
            <div class="card soft small"><b>${PK.esc(PK.t("ly.helpTitle"))}</b><ul style="margin:8px 0 0;padding-left:18px;display:grid;gap:4px">${[1, 2, 3, 4, 5, 6].map((i) => `<li>${PK.esc(PK.t("ly.can" + i))}</li>`).join("")}</ul></div>
          </div>
        </div>`;

      const log = el.querySelector("[data-log]"), input = el.querySelector("[data-input]"), form = el.querySelector("[data-form]");
      const leftEl = el.querySelector("[data-left]"), voiceBtn = el.querySelector("[data-voice]"), micBtn = el.querySelector("[data-mic]");
      const inDom = () => alive && document.body.contains(log);

      const msgHtml = (m) => m.from === "me" ? `<div class="msg me">${PK.esc(m.text)}</div>` : `<div class="lily-row">${AV}<div class="msg bot">${m.html}</div></div>`;
      const scrollEnd = () => { log.scrollTop = log.scrollHeight; };
      function renderLog() { log.innerHTML = msgs.map(msgHtml).join(""); PK.icons(log); scrollEnd(); }
      function persist() { if (msgs.length > 60) msgs = msgs.slice(-60); PK.store.set(key, msgs); }
      function push(m) {
        m.ts = Date.now(); msgs.push(m); persist();
        if (!inDom()) return;
        const typing = log.querySelector("[data-typing]");
        const wrap = document.createElement("div"); wrap.innerHTML = msgHtml(m);
        const node = wrap.firstElementChild; log.insertBefore(node, typing || null); PK.icons(node); scrollEnd();
      }
      const addMe = (text) => push({ from: "me", text });
      const addBot = (html, say) => { push({ from: "bot", html }); if (say && voice && inDom()) PK.speak(say); };
      function typing(on) {
        const t = log.querySelector("[data-typing]");
        if (on && !t) { const d = document.createElement("div"); d.className = "lily-row"; d.setAttribute("data-typing", ""); d.innerHTML = `${AV}<div class="msg bot lily-typing" aria-label="${PK.attr(PK.t("ui.loading"))}"><span></span><span></span><span></span></div>`; log.appendChild(d); scrollEnd(); }
        if (!on && t) t.remove();
      }
      function drawVoice() { voiceBtn.innerHTML = `${PK.icon(voice ? "volume-2" : "volume-x")}${PK.esc(PK.t(voice ? "ly.voiceOn" : "ly.voiceOff"))}`; voiceBtn.setAttribute("aria-pressed", String(voice)); PK.icons(voiceBtn); }
      function drawLeft() { leftEl.textContent = unlimited() ? "" : PK.t("ly.left", { n: Math.max(0, FREE_MAX - used()), max: FREE_MAX }); }

      /* ---------- replies ---------- */
      function help(prefix) {
        return `${prefix ? P(prefix) : ""}<p><b>${PK.esc(PK.t("ly.helpTitle"))}</b></p><ul>${[1, 2, 3, 4, 5, 6].map((i) => `<li>${PK.esc(PK.t("ly.can" + i))}</li>`).join("")}</ul>`
          + ROW(BTN(PK.t("ly.q.grammar"), "send:" + PK.t("ly.s.grammar"), "book-open-check"), BTN(PK.t("ly.q.ex"), "send:" + PK.t("ly.s.ex"), "dumbbell"), BTN(PK.t("ly.q.talk"), "send:Let's talk in English", "messages-square"));
      }
      function explainGrammar(g) {
        const ex = (g.examples || []).slice(0, 2);
        addBot(`<p><b>${PK.esc(PK.L(g.title))}</b> <span class="lvl">${PK.esc(g.level)}</span></p>${g.simple ? P(PK.T(g.simple)) : ""}`
          + ((g.formula || []).length ? `<p>${g.formula.map(CHIP).join("")}</p>` : "")
          + ex.map((x) => `<p class="lily-en"><b>${PK.esc(x.en)}</b> ${PK.sayBtn(x.en)}</p><p class="small soft-text">${PK.esc(PK.T(x))}</p>`).join("")
          + ROW(BTN(PK.t("ly.openGrammar"), "go:grammar/" + g.id, "book-open-check"), (g.tasks || []).length || (g.test || []).length ? BTN(PK.t("ly.practiceThis"), "ex:g:" + g.id, "dumbbell", true) : ""));
      }
      function explainTense(x) {
        addBot(`<p><b>${PK.esc(x.name)}</b></p><p>${CHIP(x.formula || "")}</p>${x.use ? P(PK.T(x.use)) : ""}${x.markers ? `<p class="small soft-text">${PK.esc(x.markers)}</p>` : ""}${x.ex ? EN(x.ex.en) + `<p class="small soft-text">${PK.esc(PK.T(x.ex))}</p>` : ""}` + (x.grammar && (PK.grammar || []).some((g) => g.id === x.grammar) ? ROW(BTN(PK.t("ly.openGrammar"), "go:grammar/" + x.grammar, "book-open-check")) : ""));
      }
      function grammarMenu() {
        const lvl = me.level || "A1";
        const list = (PK.grammar || []).filter((g) => Math.abs(PK.levelIdx(g.level) - PK.levelIdx(lvl)) <= 1).slice(0, 6);
        if (!list.length) { addBot(P(PK.t("ly.grammarEmpty"))); return; }
        addBot(P(PK.t("ly.grammarMenu")) + ROW(...list.map((g) => BTN(PK.L(g.title), "gram:" + g.id))));
      }
      function exItems(spec) {
        if (spec.startsWith("g:")) { const g = (PK.grammar || []).find((x) => x.id === spec.slice(2)); return g ? { items: PK.sample((g.tasks || []).concat(g.test || []), 5), skill: "grammar" } : { items: [] }; }
        const ws = PK.adaptiveWords(5);
        if (ws.length >= 4) return { items: PK.wordItems(ws, 5), skill: "vocabulary" };
        const li = PK.levelIdx(me.level);
        let pool = (PK.grammar || []).filter((g) => PK.levelIdx(g.level) <= li).flatMap((g) => g.tasks || []);
        if (!pool.length) pool = (PK.topics || []).filter((t) => PK.canLevel(t.level)).flatMap((t) => t.tasks || []);
        return { items: PK.sample(pool, 5), skill: "grammar" };
      }
      function offerExercise(spec) {
        const test = exItems(spec);
        if (!test.items.length) { addBot(P(PK.t("ly.exEmpty"))); return; }
        const g = spec.startsWith("g:") && (PK.grammar || []).find((x) => x.id === spec.slice(2));
        addBot(P(g ? PK.t("ly.exReadyG", { topic: PK.L(g.title) }) : PK.t("ly.exReady")) + ROW(BTN(PK.t("ly.exStart"), "run:" + spec, "play", true)));
      }
      function runExercise(spec) {
        const { items, skill } = exItems(spec);
        if (!items.length) { addBot(P(PK.t("ly.exEmpty"))); return; }
        PK.modal({ title: PK.t("ly.exTitle"), wide: true, body: `<div data-ex></div>`, onOpen(m) {
          PK.exercise(m.querySelector("[data-ex]"), items, { skill, onFinish(score, total) { addBot(P(PK.t("ly.exResult", { score, total }) + " " + PK.t(score / total >= 0.8 ? "ly.exGood" : "ly.exMore")) + ROW(BTN(PK.t("ly.q.ex"), "run:" + spec, "rotate-ccw"))); } });
        } });
      }
      function examTips(n) {
        const m = n.match(/(^| )([abc][012])( |$)/); const lvl = m ? m[2].toUpperCase() : me.level || "A1";
        const tips = PK.t("ly.tips." + levelGroup(lvl)).split("|");
        addBot(`<p><b>${PK.esc(PK.t("ly.examTitle", { level: lvl }))}</b></p><ul>${tips.map((t) => `<li>${PK.esc(t)}</li>`).join("")}</ul>` + ROW(BTN(PK.t("ly.openExam", { level: lvl }), "go:exam/" + lvl, "graduation-cap", true), BTN(PK.t("ly.allExams"), "go:exams", "file-check")));
      }
      const trTarget = () => (PK.lang === "kk" ? "kk" : "ru");
      async function doTranslate(text) {
        let to = null;
        const hint = text.match(/(на английский|на английском|into english|to english|ағылшынша|ағылшын тіліне|на русский|на русском|into russian|to russian|орысша|орыс тіліне|на казахский|на казахском|into kazakh|to kazakh|қазақша|қазақ тіліне)\s*[:\-—]?\s*/i);
        if (hint) { const h = hint[1].toLowerCase(); to = /англ|english|ағылшын/.test(h) ? "en" : /русск|russian|орыс/.test(h) ? "ru" : "kk"; text = text.replace(hint[0], " ").trim(); }
        text = text.replace(/^["«“']+|["»”']+$/g, "").trim();
        if (!text) { pending = "translate"; addBot(P(PK.t("ly.askTranslate"))); return; }
        const from = PK.detectLang(text);
        if (!to) to = from === "en" ? trTarget() : "en";
        if (to === from) to = from === "en" ? trTarget() : "en";
        try {
          const r = await withTimeout(PK.api.translate(text, from, to), 12000);
          addBot(`<p class="tiny muted">${PK.esc(PK.t("ly.translation"))} · ${from.toUpperCase()} → ${to.toUpperCase()}</p>${to === "en" ? EN(r.text) : `<p><b>${PK.esc(r.text)}</b></p>`}${r.alternatives && r.alternatives.length ? `<p class="small soft-text">${PK.esc(PK.t("ly.alts"))}: ${PK.esc(r.alternatives.join("; "))}</p>` : ""}`, to === "en" ? r.text : null);
          PK.answer("translation", true);
        } catch (e) { addBot(P(PK.t("ui.offline"))); }
      }
      async function doCheck(text) {
        text = text.replace(/^(предложение|sentence|сөйлем(ді)?)\s*[:\-—]?\s*/i, "").replace(/^["«“']+|["»”']+$/g, "").trim();
        if (!text) { pending = "check"; addBot(P(PK.t("ly.askCheck"))); return; }
        try {
          const ms = await withTimeout(PK.api.check(text), 12000);
          if (!ms.length) { addBot(P(PK.t("ly.noMistakes")) + EN(text)); PK.answer("writing", true); return; }
          const fixed = PK.api.applyFixes(text, ms);
          addBot(`<p class="tiny muted">${PK.esc(PK.t("ly.corrected"))}</p>${EN(fixed)}<p class="tiny muted mt8">${PK.esc(PK.t("ly.issues"))}</p><ul>${ms.slice(0, 8).map((m) => { const bad = text.slice(m.offset, m.offset + m.length); const rep = m.replacements && m.replacements[0] ? m.replacements[0].value : ""; return `<li><s style="color:var(--bad)">${PK.esc(bad)}</s>${rep ? ` → <b style="color:var(--ok)">${PK.esc(rep)}</b>` : ""} <span class="muted">(${PK.esc(PK.t("ly.cat." + PK.api.category(m)))})</span><div class="small soft-text">${PK.esc(m.message || "")}</div></li>`; }).join("")}</ul>`, fixed);
          PK.answer("writing", false, { cat: "grammar", q: text, given: text, correct: fixed, explain: ms[0].message || "" });
        } catch (e) { addBot(P(PK.t("ui.offline"))); }
      }
      async function doWord(raw) {
        const stop = new Set(["what", "does", "do", "mean", "meaning", "of", "the", "word", "is", "define", "a", "an"]);
        const tokens = (raw.match(/[A-Za-z][A-Za-z'’-]*/g) || []).filter((w) => !stop.has(w.toLowerCase()));
        if (!tokens.length) { addBot(P(PK.t("ly.wordAsk"))); return; }
        const phrase = tokens.join(" ");
        const w = PK.findWord(phrase) || tokens.map((t) => PK.findWord(t)).find(Boolean);
        if (w) {
          addBot(`<p class="lily-en"><b style="font-size:17px">${PK.esc(w.en)}</b> <span class="ipa">${PK.esc(w.ipa || "")}</span> ${PK.sayBtn(w.en)}</p><p>${PK.esc(PK.lang === "kk" && w.kk ? w.kk : w.ru)}${PK.lang !== "kk" && w.kk ? ` <span class="soft-text">· ${PK.esc(w.kk)}</span>` : PK.lang === "kk" && w.ru ? ` <span class="soft-text">· ${PK.esc(w.ru)}</span>` : ""}</p>${w.def ? `<p class="small soft-text">${PK.esc(w.def)}</p>` : ""}${w.ex ? `<p class="small"><span class="muted">${PK.esc(PK.t("ly.example"))}:</span> <b>${PK.esc(w.ex)}</b> ${PK.sayBtn(w.ex)}</p>${w.exRu || w.exKk ? `<p class="small soft-text">${PK.esc(PK.lang === "kk" && w.exKk ? w.exKk : w.exRu)}</p>` : ""}` : ""}<div class="lily-acts">${PK.savedWordBtn(PK.wordKey(w))}</div>`, w.en);
          return;
        }
        try {
          const r = await withTimeout(PK.api.translate(phrase, "en", trTarget()), 12000);
          addBot(P(PK.t("ly.wordNotFound")) + EN(phrase) + `<p><b>${PK.esc(r.text)}</b></p>`);
        } catch (e) { addBot(P(PK.t("ui.offline"))); }
      }
      async function grammarNote(text) {
        if (text.split(/\s+/).length < 3) return "";
        try {
          const ms = (await withTimeout(PK.api.check(text), 6000)).filter((m) => m.replacements && m.replacements.length && PK.api.category(m) !== "style");
          if (!ms.length) return "";
          return `<p class="tiny muted mt8">${PK.esc(PK.t("ly.grammarNote"))}</p><p><s style="color:var(--bad)">${PK.esc(text)}</s></p>${EN(PK.api.applyFixes(text, ms))}<p class="small soft-text">${PK.esc(ms[0].message || "")}</p>`;
        } catch (e) { return ""; }
      }
      async function smallTalk(raw, n) {
        let reply = null;
        for (const [re, fn] of SMALL) { const m = n.match(re); if (m) { reply = fn(m); break; } }
        if (!reply) reply = PK.pick(["That's interesting. Thank you for sharing.", "I see. Tell me a little more about it.", "Sounds great.", "Good point. I like the way you put it."]);
        const fq = PK.pick(FOLLOW[levelGroup(me.level)]);
        const note = await grammarNote(raw);
        addBot(EN(reply) + EN(fq) + note, reply + " " + fq);
        PK.answer("writing", !note);
      }

      /* ---------- scenarios ---------- */
      function startScenario(id) {
        const s = scenarios.find((x) => x.id === id);
        if (!s || !(s.steps || []).length) { addBot(P(PK.t("ly.scenNotFound"))); return; }
        scen = { s, i: 0, good: 0 };
        addBot(`<p><b>${PK.esc(PK.L(s.title))}</b>${s.level ? ` <span class="lvl">${PK.esc(s.level)}</span>` : ""}</p>${s.intro ? P(PK.T(s.intro)) : ""}<p class="tiny muted">${PK.esc(PK.t("ly.scenStop"))}</p>`);
        askStep();
      }
      function askStep() { const st = scen.s.steps[scen.i]; addBot(EN(st.lily), st.lily); }
      async function scenarioReply(raw, n) {
        if (RE.stop.test(n)) { scen = null; addBot(P(PK.t("ly.scenStopped"))); return; }
        const st = scen.s.steps[scen.i]; const cur = scen;
        const exp = (st.expect || []).map(PK.norm).filter(Boolean);
        const good = !exp.length || exp.some((k) => (" " + n + " ").includes(" " + k + " ") || n.includes(k));
        if (good) cur.good++;
        PK.answer("speaking", good, { cat: "pronunciation", q: st.lily, given: raw, correct: st.sample || "", explain: PK.T(st.hint) });
        const note = await grammarNote(raw);
        if (scen !== cur) return;
        const praise = PK.pick(["Great answer.", "Nice, that sounds natural.", "Well said.", "Perfect, I understood you."]);
        addBot((good ? EN(praise) : `<p><b>${PK.esc(PK.t("ly.hint"))}:</b> ${PK.esc(PK.T(st.hint))}</p>`) + (st.sample && (!good || note) ? `<p class="small muted">${PK.esc(PK.t("ly.sample"))}:</p>${EN(st.sample)}` : "") + note);
        cur.i++;
        if (cur.i < cur.s.steps.length) { askStep(); return; }
        const total = cur.s.steps.length;
        scen = null;
        PK.award(10 + cur.good * 5, "speaking");
        addBot(`<p><b>${PK.esc(PK.t("ly.scenDone", { good: cur.good, total }))}</b></p><p>${PK.esc(PK.motivation())}</p>` + ROW(BTN(PK.t("ly.scenAgain"), "scen:" + cur.s.id, "rotate-ccw", true), BTN(PK.t("ly.scenOther"), "go:speaking", "messages-square")));
        if (cur.good === total) PK.confetti();
      }

      /* ---------- router of intents ---------- */
      async function respond(raw) {
        const n = PK.norm(raw);
        if (scen) return scenarioReply(raw, n);
        if (pending) { const p = pending; pending = null; if (p === "check") return doCheck(raw); if (p === "translate") return doTranslate(raw); }
        let m;
        if ((m = raw.match(RE.translate))) return doTranslate(raw.slice(m[0].length));
        if ((m = raw.match(RE.check))) return doCheck(raw.slice(m[0].length));
        if (RE.exercise.test(n)) { const g = findGrammar(n); return offerExercise(g ? "g:" + g.id : "w"); }
        if (RE.word.test(n)) return doWord(raw);
        if (RE.exam.test(n)) return examTips(n);
        const g = findGrammar(n);
        if (g && (RE.grammar.test(n) || n.split(" ").length <= 4)) return explainGrammar(g);
        const tn = findTense(n);
        if (tn) return explainTense(tn);
        if (RE.grammar.test(n) && PK.detectLang(raw) !== "en") return grammarMenu();
        if (RE.grammar.test(n) && /(explain|grammar|tense|rule)/.test(n)) return grammarMenu();
        if (RE.help.test(n)) { addBot(help()); return; }
        const lang = PK.detectLang(raw);
        if (lang !== "en" && RE.greet.test(n)) { addBot(help(PK.t("ly.greet"))); return; }
        if (lang === "en") {
          const ws = n.split(" ").filter(Boolean);
          if (ws.length <= 2 && !RE.greet.test(n) && PK.findWord(raw.trim())) return doWord(raw);
          return smallTalk(raw.trim(), n);
        }
        addBot(help(PK.t("ly.notUnderstood")));
      }

      async function send(text) {
        text = String(text || "").trim();
        if (!text || busy) return;
        if (!unlimited() && used() >= FREE_MAX) {
          addBot(`<p><b>${PK.esc(PK.t("ly.limitTitle"))}</b></p>${P(PK.t("ly.limitText", { max: FREE_MAX }))}` + ROW(BTN(PK.t("ly.upgrade"), "go:pricing", "gem", true)));
          return;
        }
        if (!unlimited()) bump();
        addMe(text); input.value = ""; drawLeft();
        busy = true; typing(true);
        try { await respond(text); } catch (e) { console.error(e); addBot(P(PK.t("ly.err"))); }
        finally { busy = false; if (inDom()) { typing(false); input.focus({ preventScroll: true }); } }
      }

      /* ---------- events ---------- */
      form.onsubmit = (e) => { e.preventDefault(); send(input.value); };
      el.querySelector("[data-quick]").onclick = (e) => {
        const c = e.target.closest("[data-q]"); if (!c) return;
        const v = c.dataset.q;
        if (v.startsWith("pre:")) { input.value = v.slice(4); input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
        else send(v.slice(5));
      };
      el.querySelector(".lily-layout").addEventListener("click", (e) => {
        const b = e.target.closest("[data-act]"); if (!b) return;
        const a = b.dataset.act;
        if (a.startsWith("go:")) PK.go(a.slice(3));
        else if (a.startsWith("send:")) send(a.slice(5));
        else if (a.startsWith("run:")) runExercise(a.slice(4));
        else if (a.startsWith("ex:")) offerExercise(a.slice(3));
        else if (a.startsWith("gram:")) { const g = (PK.grammar || []).find((x) => x.id === a.slice(5)); if (g) explainGrammar(g); }
        else if (a.startsWith("scen:")) { if (busy) return; PK.stopSpeak(); startScenario(a.slice(5)); }
      });
      voiceBtn.onclick = () => { voice = !voice; PK.store.set("lily_voice", voice); if (!voice) PK.stopSpeak(); drawVoice(); };
      el.querySelector("[data-clear]").onclick = async () => {
        if (!(await PK.confirm(PK.t("ly.clearQ"), PK.t("ly.clearText")))) return;
        if (!inDom()) return;
        msgs = []; scen = null; pending = null; persist(); PK.stopSpeak(); renderLog(); addBot(help(PK.t("ly.greet")));
      };
      if (micBtn) micBtn.onclick = () => {
        if (listening) { try { PK._recognizer && PK._recognizer.stop(); } catch (e) {} return; }
        PK.stopSpeak(); listening = true; micBtn.classList.add("btn-soft"); input.placeholder = PK.t("ly.listening");
        PK.listen(PK.prefs().accent || "en-US").then((r) => { if (!inDom()) return; input.value = r.text; send(r.text); })
          .catch((err) => { if (inDom() && err && err.message !== "aborted" && err.message !== "no-speech") PK.toast(PK.t("ly.micErr"), "mic-off"); })
          .finally(() => { listening = false; if (inDom()) { micBtn.classList.remove("btn-soft"); input.placeholder = PK.t("ly.ph"); } });
      };

      renderLog(); drawVoice(); drawLeft();
      if (!msgs.length) addBot(help(PK.t("ly.greet")));
      if (params[0]) {
        try { history.replaceState(null, "", "#/tutor"); } catch (e) {}
        startScenario(params[0]);
      }
      return () => { alive = false; PK.stopSpeak(); try { PK._recognizer && PK._recognizer.abort(); } catch (e) {} };
    },
  });
})();
