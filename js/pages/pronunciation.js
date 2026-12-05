/* Pinklish — pronunciation trainer: sounds, words, sentences, dialogues, tongue twisters,
   shadowing, free speech, word stress and intonation. Records the voice (MediaRecorder) and,
   in parallel, runs browser speech recognition to compare the transcript with the target. */
(function () {
  "use strict";
  PK.addStrings({
    ru: {
      "pron.title": "Тренажёр", "pron.titleHl": "произношения",
      "pron.lead": "Слушайте диктора, записывайте свой голос и сравнивайте. Американский и британский акцент.",
      "pron.m.sounds": "Звуки", "pron.m.words": "Слова", "pron.m.sentences": "Предложения", "pron.m.dialogs": "Диалоги", "pron.m.twisters": "Скороговорки",
      "pron.m.shadow": "Повторение за диктором", "pron.m.free": "Свободная речь", "pron.m.stress": "Ударение", "pron.m.intonation": "Интонация",
      "pron.target": "Произнесите", "pron.record": "Записать", "pron.stop": "Стоп", "pron.myRec": "Моя запись", "pron.listenRepeat": "Слушать и повторить",
      "pron.recording": "Идёт запись", "pron.processing": "Обработка записи…", "pron.match": "Совпадение распознавания", "pron.heard": "Браузер услышал",
      "pron.redHint": "Красным отмечены слова, которые распознавание не услышало или услышало иначе.",
      "pron.fb.great": "Распознаётся отлично. Так держать.", "pron.fb.ok": "Почти. Послушайте диктора ещё раз и повторите отмеченные слова.", "pron.fb.low": "Распознавание услышало мало слов. Говорите чуть медленнее и чётче, ближе к микрофону.",
      "pron.nothing": "Речь не распознана. Попробуйте ещё раз — говорите ближе к микрофону.",
      "pron.noSR": "Распознавание речи в этом браузере недоступно. Прослушайте свою запись и сравните с диктором самостоятельно. Для распознавания откройте платформу в Chrome или Safari.",
      "pron.noMR": "Запись голоса в этом браузере недоступна.",
      "pron.err.denied": "Нет доступа к микрофону. Разрешите доступ в настройках браузера и обновите страницу.",
      "pron.err.nomic": "Микрофон не найден. Подключите микрофон и попробуйте снова.",
      "pron.err.busy": "Микрофон занят другим приложением.", "pron.err.generic": "Не удалось включить микрофон.",
      "pron.err.network": "Распознавание речи требует интернет-соединения.", "pron.err.sr": "Ошибка распознавания речи. Попробуйте ещё раз.",
      "pron.err.unsupported": "Ваш браузер не поддерживает ни запись, ни распознавание речи. Попробуйте Chrome или Safari.",
      "pron.err.play": "Не удалось воспроизвести запись",
      "pron.honest": "Это распознавание речи браузером, а не профессиональная фонетическая оценка: процент показывает, сколько слов браузер узнал. Точная оценка звуков требует специализированного сервиса (например, Speechace или Azure Pronunciation Assessment) — его можно будет подключить по API-ключу.",
      "pron.mistakeExplain": "Распознавание речи не узнало это слово. Послушайте диктора и повторите медленно.",
      "pron.steps": "Слушайте → повторите → сравните", "pron.next": "Следующее",
      "pron.playDialog": "Слушать диалог", "pron.twoVoices": "Реплики A и B звучат разными голосами (US и UK), если они есть в системе.", "pron.oneVoice": "В системе найден один английский голос — реплики A и B звучат одинаково.",
      "pron.dialog": "Диалог", "pron.stressQuiz": "Квиз: где ударение", "pron.stressQ": "Выберите слог с ударением", "pron.backList": "К списку",
      "pron.freePromptLabel": "Тема для рассказа", "pron.freeHint": "Нажмите «Записать» и говорите 30–60 секунд. Платформа покажет, что распознал браузер.",
      "pron.transcript": "Транскрипт", "pron.wordsCount": "Слов", "pron.duration": "Длительность", "pron.wpm": "Слов в минуту", "pron.unique": "Разных слов",
      "pron.checkText": "Проверить грамматику текста", "pron.noIssues": "LanguageTool не нашёл ошибок в распознанном тексте.",
      "pron.issues": "Замечания LanguageTool", "pron.empty": "Материалы для этого режима пока не загружены.", "pron.sound": "Звук",
      "pron.capNote": "Для записи и распознавания нужен микрофон. Лучше всего работает в Chrome.",
    },
    kk: {
      "pron.title": "Айтылым", "pron.titleHl": "тренажері",
      "pron.lead": "Дикторды тыңдаңыз, өз дауысыңызды жазып, салыстырыңыз. Америкалық және британдық акцент.",
      "pron.m.sounds": "Дыбыстар", "pron.m.words": "Сөздер", "pron.m.sentences": "Сөйлемдер", "pron.m.dialogs": "Диалогтар", "pron.m.twisters": "Жаңылтпаштар",
      "pron.m.shadow": "Диктордан кейін қайталау", "pron.m.free": "Еркін сөйлеу", "pron.m.stress": "Екпін", "pron.m.intonation": "Интонация",
      "pron.target": "Айтыңыз", "pron.record": "Жазу", "pron.stop": "Тоқтату", "pron.myRec": "Менің жазбам", "pron.listenRepeat": "Тыңдап, қайталау",
      "pron.recording": "Жазылып жатыр", "pron.processing": "Жазба өңделуде…", "pron.match": "Тану сәйкестігі", "pron.heard": "Браузер естігені",
      "pron.redHint": "Қызылмен тану жүйесі естімеген немесе басқаша естіген сөздер белгіленген.",
      "pron.fb.great": "Өте жақсы танылады. Осылай жалғастырыңыз.", "pron.fb.ok": "Жақсы. Дикторды тағы тыңдап, белгіленген сөздерді қайталаңыз.", "pron.fb.low": "Тану жүйесі аз сөз естіді. Сәл баяу әрі анық, микрофонға жақынырақ сөйлеңіз.",
      "pron.nothing": "Сөз танылмады. Қайталап көріңіз — микрофонға жақынырақ сөйлеңіз.",
      "pron.noSR": "Бұл браузерде сөйлеуді тану қолжетімсіз. Жазбаңызды тыңдап, дикторға өзіңіз салыстырыңыз. Тану үшін платформаны Chrome немесе Safari-де ашыңыз.",
      "pron.noMR": "Бұл браузерде дауыс жазу қолжетімсіз.",
      "pron.err.denied": "Микрофонға рұқсат жоқ. Браузер баптауларында рұқсат беріп, бетті жаңартыңыз.",
      "pron.err.nomic": "Микрофон табылмады. Микрофонды қосып, қайталап көріңіз.",
      "pron.err.busy": "Микрофонды басқа қолданба пайдаланып жатыр.", "pron.err.generic": "Микрофонды қосу мүмкін болмады.",
      "pron.err.network": "Сөйлеуді тану үшін интернет қажет.", "pron.err.sr": "Сөйлеуді тану қатесі. Қайталап көріңіз.",
      "pron.err.unsupported": "Браузеріңіз дауыс жазуды да, сөйлеуді тануды да қолдамайды. Chrome немесе Safari қолданып көріңіз.",
      "pron.err.play": "Жазбаны ойнату мүмкін болмады",
      "pron.honest": "Бұл — браузердің сөйлеуді тануы, кәсіби фонетикалық бағалау емес: пайыз браузер қанша сөзді танығанын көрсетеді. Дыбыстарды дәл бағалау үшін арнайы сервис қажет (мысалы, Speechace немесе Azure Pronunciation Assessment) — оны болашақта API-кілт арқылы қосуға болады.",
      "pron.mistakeExplain": "Сөйлеуді тану жүйесі бұл сөзді танымады. Дикторды тыңдап, баяу қайталаңыз.",
      "pron.steps": "Тыңдаңыз → қайталаңыз → салыстырыңыз", "pron.next": "Келесі",
      "pron.playDialog": "Диалогты тыңдау", "pron.twoVoices": "Жүйеде болса, A және B репликалары әртүрлі дауыспен (US және UK) айтылады.", "pron.oneVoice": "Жүйеде бір ғана ағылшын дауысы табылды — A және B репликалары бірдей естіледі.",
      "pron.dialog": "Диалог", "pron.stressQuiz": "Квиз: екпін қайда", "pron.stressQ": "Екпін түсетін буынды таңдаңыз", "pron.backList": "Тізімге",
      "pron.freePromptLabel": "Әңгіме тақырыбы", "pron.freeHint": "«Жазу» батырмасын басып, 30–60 секунд сөйлеңіз. Платформа браузер не танығанын көрсетеді.",
      "pron.transcript": "Транскрипт", "pron.wordsCount": "Сөз саны", "pron.duration": "Ұзақтығы", "pron.wpm": "Минутына сөз", "pron.unique": "Әртүрлі сөздер",
      "pron.checkText": "Мәтін грамматикасын тексеру", "pron.noIssues": "LanguageTool танылған мәтіннен қате тапқан жоқ.",
      "pron.issues": "LanguageTool ескертулері", "pron.empty": "Бұл режимге арналған материалдар әлі жүктелмеген.", "pron.sound": "Дыбыс",
      "pron.capNote": "Жазу мен тану үшін микрофон қажет. Chrome-да ең жақсы жұмыс істейді.",
    },
    en: {
      "pron.title": "Pronunciation", "pron.titleHl": "trainer",
      "pron.lead": "Listen to the speaker, record your voice and compare. American and British accents.",
      "pron.m.sounds": "Sounds", "pron.m.words": "Words", "pron.m.sentences": "Sentences", "pron.m.dialogs": "Dialogues", "pron.m.twisters": "Tongue twisters",
      "pron.m.shadow": "Shadowing", "pron.m.free": "Free speech", "pron.m.stress": "Word stress", "pron.m.intonation": "Intonation",
      "pron.target": "Say it", "pron.record": "Record", "pron.stop": "Stop", "pron.myRec": "My recording", "pron.listenRepeat": "Listen and repeat",
      "pron.recording": "Recording", "pron.processing": "Processing…", "pron.match": "Recognition match", "pron.heard": "The browser heard",
      "pron.redHint": "Words in red were not recognised or were heard differently.",
      "pron.fb.great": "Recognised very well. Keep it up.", "pron.fb.ok": "Almost. Listen to the speaker again and repeat the marked words.", "pron.fb.low": "Few words were recognised. Speak a little slower and clearer, closer to the mic.",
      "pron.nothing": "No speech recognised. Try again closer to the microphone.",
      "pron.noSR": "Speech recognition isn't available in this browser. Play your recording and compare it with the speaker yourself. Open the platform in Chrome or Safari for recognition.",
      "pron.noMR": "Voice recording isn't available in this browser.",
      "pron.err.denied": "No microphone access. Allow it in your browser settings and reload the page.",
      "pron.err.nomic": "No microphone found. Connect one and try again.",
      "pron.err.busy": "The microphone is used by another app.", "pron.err.generic": "Couldn't start the microphone.",
      "pron.err.network": "Speech recognition needs an internet connection.", "pron.err.sr": "Speech recognition error. Try again.",
      "pron.err.unsupported": "Your browser supports neither recording nor speech recognition. Try Chrome or Safari.",
      "pron.err.play": "Couldn't play the recording",
      "pron.honest": "This is browser speech recognition, not a professional phonetic assessment: the percentage shows how many words the browser recognised. Precise phoneme scoring needs a specialised service (e.g. Speechace or Azure Pronunciation Assessment), which can be connected with an API key in the future.",
      "pron.mistakeExplain": "Speech recognition didn't recognise this word. Listen to the speaker and repeat slowly.",
      "pron.steps": "Listen → repeat → compare", "pron.next": "Next",
      "pron.playDialog": "Play dialogue", "pron.twoVoices": "Lines A and B use different voices (US and UK) when your system has them.", "pron.oneVoice": "Only one English voice was found — lines A and B sound the same.",
      "pron.dialog": "Dialogue", "pron.stressQuiz": "Quiz: where is the stress", "pron.stressQ": "Choose the stressed syllable", "pron.backList": "Back to list",
      "pron.freePromptLabel": "Topic", "pron.freeHint": "Press Record and speak for 30–60 seconds. You'll see what the browser recognised.",
      "pron.transcript": "Transcript", "pron.wordsCount": "Words", "pron.duration": "Duration", "pron.wpm": "Words per minute", "pron.unique": "Different words",
      "pron.checkText": "Check the grammar", "pron.noIssues": "LanguageTool found no issues in the recognised text.",
      "pron.issues": "LanguageTool notes", "pron.empty": "Materials for this mode aren't loaded yet.", "pron.sound": "Sound",
      "pron.capNote": "Recording and recognition need a microphone. Works best in Chrome.",
    },
  });

  const t = PK.t, esc = PK.esc, attr = PK.attr, ic = PK.icon;
  const MODES = [["sounds", "audio-lines"], ["words", "book-a"], ["sentences", "subtitles"], ["dialogs", "messages-square"], ["twisters", "zap"], ["shadow", "headphones"], ["free", "mic"], ["stress", "target"], ["intonation", "chart-line"]];
  const FREE_PROMPTS = [
    { en: "Tell me about yourself and your studies.", ru: "Расскажите о себе и своей учёбе.", kk: "Өзіңіз және оқуыңыз туралы айтыңыз." },
    { en: "Describe your favourite place in your city.", ru: "Опишите любимое место в вашем городе.", kk: "Қалаңыздағы сүйікті орныңызды сипаттаңыз." },
    { en: "Why do you want to become a translator?", ru: "Почему вы хотите стать переводчиком?", kk: "Неліктен аудармашы болғыңыз келеді?" },
    { en: "Talk about your perfect weekend.", ru: "Расскажите о своих идеальных выходных.", kk: "Мінсіз демалыс күндеріңіз туралы айтыңыз." },
    { en: "What are the pros and cons of social media?", ru: "Плюсы и минусы социальных сетей.", kk: "Әлеуметтік желілердің артықшылықтары мен кемшіліктері." },
    { en: "Describe a book or film that changed you.", ru: "Опишите книгу или фильм, который вас изменил.", kk: "Сізді өзгерткен кітап немесе фильмді сипаттаңыз." },
  ];
  const NUMS = { zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10", eleven: "11", twelve: "12", thirteen: "13", fourteen: "14", fifteen: "15", sixteen: "16", seventeen: "17", eighteen: "18", nineteen: "19", twenty: "20" };
  const txt = (x) => (typeof x === "string" ? x : (x && (x.en || x.text || x.word)) || "");
  const gloss = (w) => String((w && (PK.lang === "kk" && w.kk ? w.kk : w.ru)) || "").split(/[,;]/)[0].trim();
  const normWord = (w) => { w = String(w || "").toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9']/g, "").replace(/^'+|'+$/g, ""); return NUMS[w] || w; };

  /** align the target with the recognised transcript (LCS over words, one-letter typos forgiven for long words) */
  function compare(target, heard) {
    const disp = String(target).split(/\s+/).filter(Boolean);
    const tn = disp.map(normWord);
    const hn = String(heard || "").split(/\s+/).map(normWord).filter(Boolean);
    const eq = (a, b) => a === b || (a.length > 4 && b.length > 4 && PK.lev(a, b) <= 1);
    const n = tn.length, m = hn.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = tn[i] && eq(tn[i], hn[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const ok = new Array(n).fill(false);
    let i = 0, j = 0;
    while (i < n && j < m) { if (tn[i] && eq(tn[i], hn[j])) { ok[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
    let total = 0, hit = 0;
    const words = disp.map((d, k) => { if (!tn[k]) return { d, skip: true }; total++; if (ok[k]) hit++; return { d, ok: ok[k], n: tn[k] }; });
    return { words, pct: total ? Math.round((hit / total) * 100) : 0, total, hit };
  }
  function micError(e) {
    const n = (e && e.name) || "";
    if (/NotAllowed|Security|PermissionDenied/.test(n)) return t("pron.err.denied");
    if (/NotFound|DevicesNotFound|Overconstrained/.test(n)) return t("pron.err.nomic");
    if (/NotReadable|TrackStart/.test(n)) return t("pron.err.busy");
    return t("pron.err.generic");
  }
  function srError(code) {
    if (code === "not-allowed" || code === "service-not-allowed") return t("pron.err.denied");
    if (code === "audio-capture") return t("pron.err.nomic");
    if (code === "network") return t("pron.err.network");
    return t("pron.err.sr");
  }
  const warnBox = (msg) => `<div class="callout warn mt12">${ic("triangle-alert")}<div>${esc(msg)}</div></div>`;
  const stressHTML = (mark) => String(mark || "").split("-").map((s) => (/[A-Z]/.test(s) && s === s.toUpperCase() ? `<b class="pr-stress">${esc(s)}</b>` : esc(s))).join("<span class=\"muted\">·</span>");

  function injectCSS() {
    if (document.getElementById("pk-css-pronunciation")) return;
    const s = document.createElement("style"); s.id = "pk-css-pronunciation";
    s.textContent = `.pr-target{font-family:var(--font-display);font-size:24px;font-weight:600;line-height:1.4;margin-top:4px;word-break:break-word}
.pr-prompt{font-family:var(--font-display);font-size:20px;font-weight:600;line-height:1.4;margin-top:4px}
.pr-target .pr-ok{color:var(--ok)}.pr-target .pr-miss{color:var(--bad);text-decoration:underline wavy;text-underline-offset:5px;text-decoration-thickness:1px}
.btn.pr-rec{background:var(--bad);border-color:var(--bad);color:#2B0A0A}
.pr-list .opt.on{border-color:var(--pink-700);background:var(--pink-50)}
.pr-stress{color:var(--pink-700);font-weight:800}
.pr-sound{font-family:var(--font-display);font-size:26px;font-weight:600;color:var(--pink-700);min-width:56px}
@media (min-width:901px){.pr-sticky{position:sticky;top:80px}}`;
    document.head.appendChild(s);
  }

  /* ================= practice box: record + recognise + compare ================= */
  function mountPractice(slot, target, opts) {
    opts = opts || {};
    const free = !!opts.free;
    const hasMR = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    const nWords = String(target || "").split(/\s+/).filter(Boolean).length;
    const continuous = free || nWords > 10;
    const maxSec = free ? 90 : Math.min(40, Math.max(8, 5 + nWords));
    const st = { active: false, token: 0, stream: null, mr: null, mrPending: false, chunks: [], url: null, sr: null, transcript: "", interim: "", srDone: true, mrDone: true, finished: true, micErr: "", srErr: "", t0: 0, dur: 0, timer: null, safety: null, audio: null, dead: false };

    slot.innerHTML = `<div class="card">
      ${free
        ? `<div class="tiny muted">${esc(t("pron.freePromptLabel"))}</div><div class="pr-prompt">${esc(opts.prompt || "")}</div>${opts.promptTr ? `<div class="small soft-text mt8">${esc(opts.promptTr)}</div>` : ""}<p class="small muted mt8">${esc(t("pron.freeHint"))}</p>`
        : `<div class="row between nowrap"><div class="tiny muted">${esc(opts.label || t("pron.target"))}</div>${opts.ipa ? `<span class="ipa">${esc(opts.ipa)}</span>` : ""}</div>
           <div class="pr-target" data-p-target>${esc(target)}</div>
           ${opts.subHtml ? `<div class="mt8">${opts.subHtml}</div>` : ""}${opts.sub ? `<div class="small soft-text mt8">${esc(opts.sub)}</div>` : ""}`}
      ${opts.shadow ? `<div class="badge pink mt12">${esc(t("pron.steps"))}</div>` : ""}
      <div class="row mt16">
        ${free ? "" : `<button class="btn btn-soft" data-p-listen>${ic("volume-2")}<span>${esc(t("ui.listen"))}</span></button><button class="btn btn-ghost btn-sm" data-p-slow>${ic("snail")}<span>${esc(t("ui.slow"))}</span></button>`}
        ${opts.shadow ? `<button class="btn btn-soft" data-p-shadow>${ic("headphones")}<span>${esc(t("pron.listenRepeat"))}</span></button>` : ""}
        <button class="btn btn-primary" data-p-rec>${ic("mic")}<span>${esc(t("pron.record"))}</span></button>
        <button class="btn" data-p-play disabled>${ic("play")}<span>${esc(t("pron.myRec"))}</span></button>
      </div>
      <div class="small muted mt8" data-p-status aria-live="polite"></div>
      <div class="small soft-text mt8" data-p-live></div>
      <div data-p-result></div>
      <p class="tiny muted mt16">${esc(t("pron.honest"))}</p>
    </div>`;
    PK.icons(slot);
    const $ = (s) => slot.querySelector(s);
    const on = (s, fn) => { const b = $(s); if (b) b.onclick = fn; };
    on("[data-p-listen]", () => { stopAudio(); PK.speak(target); });
    on("[data-p-slow]", () => { stopAudio(); PK.speak(target, { rate: 0.6 }); });
    on("[data-p-shadow]", () => { if (st.active) return; stopAudio(); const b = $("[data-p-shadow]"); b.disabled = true; PK.speak(target).then(() => { if (st.dead) return; b.disabled = false; start(); }); });
    on("[data-p-rec]", () => start());
    on("[data-p-play]", () => play());

    function setRecUI(rec) {
      const b = $("[data-p-rec]"); b.classList.toggle("pr-rec", rec); b.classList.toggle("btn-primary", !rec);
      b.innerHTML = rec ? `${ic("square")}<span>${esc(t("pron.stop"))}</span>` : `${ic("mic")}<span>${esc(t("pron.record"))}</span>`; PK.icons(b);
    }
    function tick() { const sec = (Date.now() - st.t0) / 1000; $("[data-p-status]").textContent = t("pron.recording") + " · " + PK.fmtDur(sec); if (sec >= maxSec) stop(); }
    function live() { $("[data-p-live]").textContent = [st.transcript, st.interim].filter(Boolean).join(" "); }
    function releaseStream() { if (st.stream) { st.stream.getTracks().forEach((tr) => { try { tr.stop(); } catch (e) {} }); st.stream = null; } }
    function stopAudio() { if (st.audio) { try { st.audio.pause(); } catch (e) {} st.audio = null; } }
    function play() { if (!st.url) return; stopAudio(); PK.stopSpeak(); st.audio = new Audio(st.url); const p = st.audio.play(); if (p && p.catch) p.catch(() => PK.toast(t("pron.err.play"), "triangle-alert")); }

    async function start() {
      if (st.active) return stop();
      if (!hasMR && !PK.SR) { $("[data-p-result]").innerHTML = warnBox(t("pron.err.unsupported")); PK.icons(slot); return; }
      PK.stopSpeak(); stopAudio();
      const tok = ++st.token;
      Object.assign(st, { active: true, finished: false, transcript: "", interim: "", micErr: "", srErr: "", srDone: !PK.SR, mrDone: !hasMR, t0: Date.now(), dur: 0 });
      setRecUI(true); $("[data-p-result]").innerHTML = ""; $("[data-p-live]").textContent = "";
      if (!free) $("[data-p-target]").textContent = target;
      clearInterval(st.timer); st.timer = setInterval(tick, 250); tick();
      if (PK.SR) startSR(tok);
      if (!hasMR) return;
      let stream = null;
      st.mrPending = true;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { st.micErr = micError(e); }
      st.mrPending = false;
      if (st.dead || tok !== st.token || !st.active) { if (stream) stream.getTracks().forEach((tr) => tr.stop()); st.mrDone = true; maybeFinish(tok); return; }
      if (!stream) { st.mrDone = true; $("[data-p-live]").textContent = st.micErr; if (!PK.SR || st.srDone) stop(); return; }
      st.stream = stream; st.chunks = [];
      let mr = null;
      try { mr = new MediaRecorder(stream); } catch (e) { mr = null; }
      if (!mr) { releaseStream(); st.mrDone = true; return; }
      st.mr = mr;
      mr.ondataavailable = (e) => { if (e.data && e.data.size) st.chunks.push(e.data); };
      mr.onstop = () => {
        releaseStream();
        if (st.chunks.length) { if (st.url) URL.revokeObjectURL(st.url); st.url = URL.createObjectURL(new Blob(st.chunks, { type: mr.mimeType || "audio/webm" })); }
        if (st.mr === mr) st.mr = null;
        st.mrDone = true; maybeFinish(tok);
      };
      try { mr.start(); } catch (e) { releaseStream(); st.mr = null; st.mrDone = true; }
    }
    function startSR(tok) {
      let r;
      try { r = new PK.SR(); } catch (e) { st.srDone = true; st.srErr = "start"; return; }
      r.lang = PK.prefs().accent || "en-US"; r.continuous = continuous; r.interimResults = true; r.maxAlternatives = 1;
      r.onresult = (e) => {
        if (tok !== st.token) return;
        let fin = "", int = "";
        for (let i = 0; i < e.results.length; i++) { const res = e.results[i]; if (res.isFinal) fin += res[0].transcript + " "; else int += res[0].transcript + " "; }
        st.transcript = fin.trim(); st.interim = int.trim(); live();
      };
      r.onerror = (e) => { if (tok === st.token) st.srErr = e.error || "error"; };
      r.onend = () => { if (st.sr === r) st.sr = null; if (tok !== st.token || st.dead) return; st.srDone = true; if (st.active) stop(); else maybeFinish(tok); };
      st.sr = r;
      try { r.start(); } catch (e) { st.sr = null; st.srDone = true; st.srErr = "start"; }
    }
    function stop() {
      if (!st.active) return;
      st.active = false; clearInterval(st.timer); st.timer = null; st.dur = (Date.now() - st.t0) / 1000; setRecUI(false);
      if (st.mr && st.mr.state !== "inactive") { try { st.mr.stop(); } catch (e) { st.mrDone = true; } } else if (!st.mrPending && !st.mr) st.mrDone = true;
      if (st.sr) { try { st.sr.stop(); } catch (e) { st.srDone = true; } }
      $("[data-p-status]").textContent = t("pron.processing");
      const tok = st.token; clearTimeout(st.safety);
      st.safety = setTimeout(() => {
        if (tok !== st.token || st.finished || st.dead) return;
        if (st.sr) { try { st.sr.abort(); } catch (e) {} st.sr = null; }
        st.srDone = true; if (!st.mrPending) st.mrDone = true; maybeFinish(tok);
      }, 3000);
      maybeFinish(tok);
    }
    function maybeFinish(tok) {
      if (st.dead || tok !== st.token || st.finished || st.active || !st.srDone || !st.mrDone) return;
      st.finished = true; clearTimeout(st.safety); showResult();
    }

    function showResult() {
      $("[data-p-status]").textContent = ""; $("[data-p-live]").textContent = "";
      const pb = $("[data-p-play]"); if (pb) pb.disabled = !st.url;
      const heard = (st.transcript || st.interim || "").trim();
      const errs = [];
      if (st.micErr) errs.push(st.micErr);
      if (st.srErr && !/no-speech|aborted/.test(st.srErr)) errs.push(srError(st.srErr));
      let html = Array.from(new Set(errs)).map(warnBox).join("");
      if (!hasMR) html += `<p class="small muted mt12">${esc(t("pron.noMR"))}</p>`;
      if (!PK.SR) html += `<div class="callout mt12">${ic("info")}<div>${esc(t("pron.noSR"))}</div></div>`;
      else if (!heard) { if (!errs.length) html += `<p class="soft-text mt12">${esc(t("pron.nothing"))}</p>`; }
      else html += free ? freeResult(heard) : targetResult(heard);
      if (opts.next && (heard || !PK.SR)) html += `<div class="row mt16" style="justify-content:flex-end"><button class="btn btn-primary" data-p-next>${esc(t("pron.next"))}${ic("arrow-right")}</button></div>`;
      const box = $("[data-p-result]"); box.innerHTML = html; PK.icons(box);
      const nx = $("[data-p-next]"); if (nx) nx.onclick = () => opts.next();
      const ck = $("[data-p-check]"); if (ck) ck.onclick = () => checkGrammar(heard, ck);
    }
    function targetResult(heard) {
      const cmp = compare(target, heard);
      $("[data-p-target]").innerHTML = cmp.words.map((w) => (w.skip ? esc(w.d) : `<span class="${w.ok ? "pr-ok" : "pr-miss"}">${esc(w.d)}</span>`)).join(" ");
      const ok = cmp.pct >= 80;
      const missed = Array.from(new Set(cmp.words.filter((w) => !w.skip && !w.ok).map((w) => w.n)));
      cmp.words.forEach((w) => { if (w.ok) PK.mistakeHit(w.n); });
      missed.slice(0, 6).forEach((w) => PK.addMistake({ cat: "pronunciation", q: w, given: heard, correct: w, explain: t("pron.mistakeExplain"), example: target.length <= 160 ? target : "" }));
      PK.answer("speaking", ok);
      if (ok) PK.award(4, "speaking"); else if (cmp.pct >= 50) PK.award(2, "speaking", true);
      if (opts.onResult) opts.onResult(cmp);
      const fb = cmp.pct >= 90 ? t("pron.fb.great") : cmp.pct >= 60 ? t("pron.fb.ok") : t("pron.fb.low");
      return `<div class="row nowrap mt16" style="align-items:flex-start">${PK.ring(cmp.pct, 76)}<div class="grow">
        <div class="small" style="font-weight:600">${esc(t("pron.match"))}: <span class="num">${cmp.hit} / ${cmp.total}</span></div>
        <div class="small soft-text mt8">${esc(t("pron.heard"))}: <b>«${esc(heard)}»</b></div>
        <div class="small mt8">${esc(fb)}</div>
        ${missed.length ? `<div class="tiny muted mt8">${esc(t("pron.redHint"))}</div>` : ""}</div></div>`;
    }
    function freeResult(heard) {
      const words = heard.split(/\s+/).filter(Boolean);
      const uniq = new Set(words.map(normWord).filter(Boolean));
      const dur = Math.max(1, st.dur);
      const wpm = Math.round(words.length / (dur / 60));
      if (words.length >= 3) { PK.answer("speaking", true); PK.award(5, "speaking"); }
      return `<div class="card soft mt16"><div class="tiny muted">${esc(t("pron.transcript"))}</div><p class="mt8" style="margin-bottom:0">${esc(heard)}</p></div>
        <div class="grid g4 mt12">
          <div class="stat"><div class="label">${esc(t("pron.wordsCount"))}</div><div class="value">${words.length}</div></div>
          <div class="stat"><div class="label">${esc(t("pron.duration"))}</div><div class="value">${PK.fmtDur(dur)}</div></div>
          <div class="stat"><div class="label">${esc(t("pron.wpm"))}</div><div class="value">${wpm}</div></div>
          <div class="stat"><div class="label">${esc(t("pron.unique"))}</div><div class="value">${words.length ? Math.round((uniq.size / words.length) * 100) : 0}%</div></div>
        </div>
        <div class="row mt12"><button class="btn btn-sm" data-p-check>${ic("file-check")}<span>${esc(t("pron.checkText"))}</span></button></div>
        <div data-p-issues></div>`;
    }
    async function checkGrammar(text, btn) {
      const box = $("[data-p-issues]"); btn.disabled = true; box.innerHTML = `<p class="small muted mt8">${esc(t("ui.loading"))}</p>`;
      try {
        const ms = await PK.api.check(text);
        if (st.dead) return;
        box.innerHTML = ms.length
          ? `<div class="mt12"><div class="small" style="font-weight:600">${esc(t("pron.issues"))}</div><ul class="small soft-text">${ms.slice(0, 10).map((m) => `<li><b>${esc(text.substr(m.offset, m.length))}</b> — ${esc(m.message)}${m.replacements && m.replacements.length ? ` → <b>${esc(m.replacements.slice(0, 3).map((r) => r.value).join(", "))}</b>` : ""}</li>`).join("")}</ul></div>`
          : `<p class="small mt8" style="color:var(--ok)">${esc(t("pron.noIssues"))}</p>`;
      } catch (e) { if (!st.dead) box.innerHTML = warnBox(t("ui.offline")); }
      if (!st.dead) { btn.disabled = false; PK.icons(box); }
    }
    function destroy() {
      st.dead = true; st.active = false; st.token++;
      clearInterval(st.timer); clearTimeout(st.safety);
      if (st.sr) { try { st.sr.onend = null; st.sr.onresult = null; st.sr.abort(); } catch (e) {} st.sr = null; }
      if (st.mr && st.mr.state !== "inactive") { st.mr.onstop = null; try { st.mr.stop(); } catch (e) {} }
      st.mr = null; releaseStream(); stopAudio();
      if (st.url) { URL.revokeObjectURL(st.url); st.url = null; }
    }
    return { destroy };
  }

  /* ================= page ================= */
  PK.page("pronunciation", {
    render(el) {
      injectCSS();
      const pron = PK.pron || {};
      let mode = "sounds", practice = null, playTok = 0;
      const prefs = PK.prefs();
      const capOK = !!PK.SR && !!(navigator.mediaDevices && window.MediaRecorder);
      el.innerHTML = `
        <div class="page-head"><div><h1>${esc(t("pron.title"))} <span class="hl">${esc(t("pron.titleHl"))}</span></h1><p>${esc(t("pron.lead"))}</p></div>
          <div class="actions" style="align-items:center">
            <div class="chips" role="group" aria-label="${attr(t("ui.accent"))}"><button class="chip" data-accent="en-US">US</button><button class="chip" data-accent="en-GB">UK</button></div>
            <label class="row nowrap small soft-text" style="gap:8px">${ic("snail")}<span class="sr-only">${esc(t("ui.speed"))}</span><input type="range" min="0.5" max="1.3" step="0.1" value="${attr(prefs.rate)}" data-rate style="width:120px"/><span class="num" data-rate-v style="min-width:36px">${esc(Number(prefs.rate).toFixed(1))}×</span></label>
          </div></div>
        ${capOK ? "" : `<div class="callout mb16">${ic("info")}<div>${esc(!PK.SR ? t("pron.noSR") : t("pron.capNote"))}</div></div>`}
        <div class="tabs" role="tablist">${MODES.map(([m]) => `<button class="tab" role="tab" data-mode="${m}">${esc(t("pron.m." + m))}</button>`).join("")}</div>
        <div data-body></div>`;
      const body = el.querySelector("[data-body]");

      const syncAccent = () => el.querySelectorAll("[data-accent]").forEach((b) => b.classList.toggle("on", b.dataset.accent === PK.prefs().accent));
      syncAccent();
      el.querySelectorAll("[data-accent]").forEach((b) => (b.onclick = () => { PK.setPrefs({ accent: b.dataset.accent }); syncAccent(); PK.speak(b.dataset.accent === "en-GB" ? "Hello, lovely to meet you." : "Hi, nice to meet you."); }));
      const rate = el.querySelector("[data-rate]");
      rate.oninput = () => { const v = Number(rate.value); PK.setPrefs({ rate: v }); el.querySelector("[data-rate-v]").textContent = v.toFixed(1) + "×"; };

      function stopAll() { playTok++; PK.stopSpeak(); if (practice) { practice.destroy(); practice = null; } }
      function setPractice(slot, target, opts) { if (practice) practice.destroy(); practice = mountPractice(slot, target, opts); }
      const empty = () => { body.innerHTML = `<div class="empty">${ic("inbox")}<p>${esc(t("pron.empty"))}</p></div>`; PK.icons(body); };

      /** generic list + practice layout. items: [{en, sub, ipa, html, practice}] */
      function listMode(items, o) {
        o = o || {};
        if (!items.length) return empty();
        body.innerHTML = `<div class="split"><div><div class="pr-sticky" data-practice></div></div><div class="stack pr-list" style="gap:8px">${o.top || ""}${items.map((it, i) => `<button class="opt" data-i="${i}"><span class="grow">${it.html || esc(it.en)}${it.sub ? `<span class="small soft-text" style="display:block;font-weight:500">${esc(it.sub)}</span>` : ""}</span>${it.ipa ? `<span class="ipa">${esc(it.ipa)}</span>` : ""}</button>`).join("")}</div></div>`;
        PK.icons(body);
        const slot = body.querySelector("[data-practice]");
        const sel = (i) => {
          body.querySelectorAll(".pr-list .opt").forEach((b) => b.classList.toggle("on", +b.dataset.i === i));
          const it = items[i];
          const next = i + 1 < items.length ? () => { sel(i + 1); slot.scrollIntoView({ behavior: "smooth", block: "nearest" }); } : null;
          setPractice(slot, it.en, Object.assign({ ipa: it.ipa, sub: it.sub, next: o.withNext ? next : null }, o.practice || {}, it.practice || {}));
        };
        body.querySelector(".pr-list").addEventListener("click", (e) => { const b = e.target.closest(".opt[data-i]"); if (!b) return; sel(+b.dataset.i); if (window.innerWidth <= 900) slot.scrollIntoView({ behavior: "smooth", block: "start" }); });
        sel(0);
        return slot;
      }
      const wordItem = (x) => { const en = txt(x); const w = PK.findWord(en); return { en, ipa: (w && w.ipa) || (x && x.ipa) || "", sub: w ? gloss(w) : PK.T(x && typeof x === "object" ? x : null) }; };
      const sentItem = (x) => ({ en: txt(x), sub: x && typeof x === "object" ? PK.T(x) : "" });

      const modes = {
        sounds() {
          const sounds = pron.sounds || [];
          if (!sounds.length) return empty();
          body.innerHTML = `<div class="split"><div><div class="pr-sticky" data-practice></div></div><div class="stack" data-sounds>${sounds.map((s, si) => `
            <div class="card flat"><div class="row nowrap" style="align-items:flex-start"><div class="pr-sound">${esc(s.ipa)}</div><div class="grow"><b>${esc(PK.T(s.name))}</b><p class="small soft-text mt8" style="margin-bottom:0">${esc(PK.T(s.tip))}</p></div></div>
            <div class="chips mt12">${(s.words || []).map((w, wi) => `<button class="chip" data-s="${si}" data-w="${wi}">${esc(txt(w))}</button>`).join("")}</div></div>`).join("")}</div></div>`;
          PK.icons(body);
          const slot = body.querySelector("[data-practice]");
          const sel = (si, wi) => {
            body.querySelectorAll("[data-s]").forEach((b) => b.classList.toggle("on", +b.dataset.s === si && +b.dataset.w === wi));
            const s = sounds[si]; const en = txt((s.words || [])[wi]); const w = PK.findWord(en);
            setPractice(slot, en, { ipa: (w && w.ipa) || "", sub: t("pron.sound") + " " + s.ipa + " · " + PK.T(s.name) + (w ? " · " + gloss(w) : "") });
          };
          body.querySelector("[data-sounds]").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (!b) return; sel(+b.dataset.s, +b.dataset.w); if (window.innerWidth <= 900) slot.scrollIntoView({ behavior: "smooth", block: "start" }); });
          const first = sounds.findIndex((s) => s.words && s.words.length);
          if (first >= 0) sel(first, 0);
        },
        words() {
          let list = (pron.words || []).map(wordItem).filter((x) => x.en);
          if (!list.length) list = PK.adaptiveWords(20).map((w) => ({ en: w.en, ipa: w.ipa, sub: gloss(w) }));
          listMode(list);
        },
        sentences() { listMode((pron.sentences || []).map(sentItem).filter((x) => x.en)); },
        twisters() { listMode((pron.twisters || []).map(sentItem).filter((x) => x.en)); },
        shadow() {
          let list = (pron.sentences || []).map(sentItem).filter((x) => x.en);
          if (!list.length) list = (PK.topics || []).flatMap((tp) => tp.examples || []).slice(0, 30).map((x) => ({ en: x.en, sub: PK.T(x) }));
          listMode(list, { practice: { shadow: true }, withNext: true });
        },
        dialogs() {
          const dialogs = (pron.dialogs || []).filter((d) => Array.isArray(d) && d.length);
          if (!dialogs.length) return empty();
          let di = 0;
          const gb = PK.voiceFor("en-GB"), us = PK.voiceFor("en-US");
          const twoVoices = !!(gb && us && gb !== us);
          const draw = () => {
            stopAll();
            const lines = dialogs[di];
            const items = lines.map((l) => ({ en: l.en, html: `<span class="badge ${l.s === "B" ? "lav" : "pink"}" style="margin-right:8px">${esc(l.s || "A")}</span>${esc(l.en)}`, sub: l.ru || l.kk ? PK.T(l) : "", practice: { label: t("pron.target") + " · " + (l.s || "A") } }));
            const top = `<div class="chips">${dialogs.map((_, k) => `<button class="chip ${k === di ? "on" : ""}" data-d="${k}">${esc(t("pron.dialog"))} ${k + 1}</button>`).join("")}</div>
              <div class="row"><button class="btn btn-soft" data-play-d>${ic("play")}<span>${esc(t("pron.playDialog"))}</span></button><button class="btn btn-ghost btn-sm" data-stop-d>${ic("square")}<span>${esc(t("pron.stop"))}</span></button></div>
              <p class="tiny muted">${esc(twoVoices ? t("pron.twoVoices") : t("pron.oneVoice"))}</p>`;
            listMode(items, { top });
            body.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => { di = +b.dataset.d; draw(); }));
            body.querySelector("[data-play-d]").onclick = async () => {
              const my = ++playTok;
              const btns = body.querySelectorAll(".pr-list .opt[data-i]");
              for (let i = 0; i < lines.length; i++) {
                if (my !== playTok) return;
                btns.forEach((b) => b.classList.toggle("on", +b.dataset.i === i));
                await PK.speak(lines[i].en, { lang: lines[i].s === "B" ? "en-GB" : "en-US" });
                if (my !== playTok) return;
                await new Promise((r) => setTimeout(r, 300));
              }
            };
            body.querySelector("[data-stop-d]").onclick = () => { playTok++; PK.stopSpeak(); };
          };
          draw();
        },
        stress() {
          const list = (pron.stress || []).filter((s) => s && s.word);
          if (!list.length) return empty();
          const items = list.map((s) => ({ en: s.word, html: `${esc(s.word)} <span class="small muted" style="font-weight:500">· ${stressHTML(s.mark)}</span>`, sub: PK.T(s.tip), practice: { subHtml: `<div class="row"><span class="badge pink">${esc(t("pron.m.stress"))}</span><span>${stressHTML(s.mark)}</span></div>` } }));
          const top = `<button class="btn btn-soft" data-quiz>${ic("target")}<span>${esc(t("pron.stressQuiz"))}</span></button>`;
          listMode(items, { top });
          body.querySelector("[data-quiz]").onclick = () => {
            stopAll();
            const q = PK.shuffle(list).map((s) => {
              const syl = String(s.mark || "").split("-").filter(Boolean);
              if (syl.length < 2) return null;
              const si = syl.findIndex((x) => /[A-Z]/.test(x) && x === x.toUpperCase());
              if (si < 0) return null;
              let idx = syl.map((_, k) => k);
              if (idx.length > 4) idx = PK.shuffle([si, ...PK.sample(idx.filter((k) => k !== si), 3)]).sort((a, b) => a - b);
              const options = idx.map((k) => syl.map((x, j) => (j === k ? x.toUpperCase() : x.toLowerCase())).join("-"));
              return { type: "choice", kind: t("pron.stressQ"), q: esc(s.word), say: s.word, options, answer: syl.map((x, j) => (j === si ? x.toUpperCase() : x.toLowerCase())).join("-"), explain: s.tip ? esc(PK.T(s.tip)) : "", cat: "pronunciation", skill: "speaking", noSayAfter: true };
            }).filter(Boolean).slice(0, 10);
            body.innerHTML = `<div class="row mb16"><button class="btn btn-ghost btn-sm" data-back>${ic("arrow-left")}<span>${esc(t("pron.backList"))}</span></button></div><div data-ex></div>`;
            PK.icons(body);
            body.querySelector("[data-back]").onclick = () => modes.stress();
            PK.exercise(body.querySelector("[data-ex]"), q, { skill: "speaking", xp: 6, title: t("pron.stressQuiz") });
          };
        },
        intonation() {
          listMode((pron.intonation || []).filter((x) => x && x.en).map((x) => ({ en: x.en, sub: PK.T(x.pattern) })));
        },
        free() {
          body.innerHTML = `<div class="chips mb16">${FREE_PROMPTS.map((p, i) => `<button class="chip" data-fp="${i}">${esc(PK.T(p))}</button>`).join("")}</div><div data-practice style="max-width:760px"></div>`;
          const slot = body.querySelector("[data-practice]");
          const sel = (i) => { body.querySelectorAll("[data-fp]").forEach((b) => b.classList.toggle("on", +b.dataset.fp === i)); const p = FREE_PROMPTS[i]; setPractice(slot, "", { free: true, prompt: p.en, promptTr: PK.T(p) }); };
          body.querySelectorAll("[data-fp]").forEach((b) => (b.onclick = () => sel(+b.dataset.fp)));
          sel(0);
        },
      };

      function show(m) {
        mode = m; stopAll();
        el.querySelectorAll("[data-mode]").forEach((b) => { b.classList.toggle("on", b.dataset.mode === m); b.setAttribute("aria-selected", b.dataset.mode === m ? "true" : "false"); });
        body.innerHTML = "";
        modes[m]();
      }
      el.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => show(b.dataset.mode)));
      show(mode);
      return () => stopAll();
    },
  });
})();
