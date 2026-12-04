/* Pinklish — page "about": what the platform is, methodology, technologies and limits, university, credits. */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "abt.title1": "О", "abt.title2": "платформе", "abt.sub": "Pinklish — English Academy: учебная платформа английского языка от A0 до C2.",
      "abt.what": "Что такое Pinklish", "abt.whatText": "Pinklish — веб-платформа для изучения английского с нуля до уровня C2 с переводом на русский и казахский. Уроки, словарь, карточки, произношение, письмо, аудирование, грамматика, Школа переводчиков и AI-преподаватель Lily собраны в одном кабинете.",
      "abt.who": "Для кого", "abt.whoText": "Для студенток университета, которые учат английский и готовятся стать переводчиками. У каждой студентки свой логин, пароль и назначенный уровень CEFR; преподаватель ведёт группу в отдельном кабинете.",
      "abt.sections": "Разделы", "abt.method": "Методика",
      "abt.m1": "Уровни по шкале CEFR: A0, A1, A2, B1, B2, C1, C2. Каждый уровень — темы из пяти уроков: теория, слова, практика, аудирование, говорение.",
      "abt.m2": "Интервальное повторение слов: 1, 3, 7, 14 и 30 дней. Трудные слова возвращаются чаще.",
      "abt.m3": "Работа над ошибками: каждая ошибка сохраняется с правильным ответом и объяснением и считается исправленной после двух верных ответов подряд.",
      "abt.m4": "Итоговый экзамен уровня с проходным баллом 80% открывает следующий уровень.",
      "abt.m5": "Настоящие видеоуроки с публичного YouTube-канала «{a}».", "abt.channel": "Открыть канал",
      "abt.tech": "Технологии и честные ограничения",
      "abt.t1": "Данные хранятся в этом браузере (localStorage). Это демо-версия: аккаунты и прогресс не синхронизируются между устройствами.",
      "abt.t2": "Онлайн-перевод — бесплатный сервис MyMemory. Машинный перевод может ошибаться.",
      "abt.t3": "Проверка письма — открытый сервис LanguageTool.",
      "abt.t4": "Озвучка и распознавание речи — Web Speech API браузера. Набор голосов зависит от устройства.",
      "abt.t5": "Оценка произношения сравнивает распознанный текст с образцом. Это не профессиональный фонетический анализ.",
      "abt.t6": "Подписки демонстрационные: оплата не производится.",
      "abt.inNumbers": "В цифрах", "abt.nWords": "слов в словаре", "abt.nTopics": "тем уроков", "abt.nVideos": "видеоуроков", "abt.nLevels": "уровней CEFR",
      "abt.uni": "Университет", "abt.uniText": "Учебный проект студентки университета.",
      "abt.founder": "Основатель платформы", "abt.group": "Группа", "abt.teacher": "Преподаватель",
      "abt.credits": "Иконки — Lucide, шрифты — Poppins и Manrope, PDF — jsPDF, видео — {a}. Перевод — MyMemory, проверка текста — LanguageTool.",
      "abt.logoNote": "Логотип университета загружается из assets/university-logo.png, если файл добавлен.",
    },
    kk: {
      "abt.title1": "Платформа", "abt.title2": "туралы", "abt.sub": "Pinklish — English Academy: A0-ден C2-ге дейінгі ағылшын тілін үйрену платформасы.",
      "abt.what": "Pinklish деген не", "abt.whatText": "Pinklish — ағылшын тілін нөлден C2 деңгейіне дейін орысша және қазақша аудармамен үйренуге арналған веб-платформа. Сабақтар, сөздік, карточкалар, айтылым, жазылым, тыңдалым, грамматика, Аудармашылар мектебі және AI-оқытушы Lily бір кабинетте жиналған.",
      "abt.who": "Кімге арналған", "abt.whoText": "Ағылшын тілін үйреніп, аудармашы болуға дайындалып жүрген университет студенттеріне. Әр студенттің өз логині, құпиясөзі және тағайындалған CEFR деңгейі бар; оқытушы топты бөлек кабинетте жүргізеді.",
      "abt.sections": "Бөлімдер", "abt.method": "Әдістеме",
      "abt.m1": "CEFR шкаласы бойынша деңгейлер: A0, A1, A2, B1, B2, C1, C2. Әр деңгей — бес сабақтан тұратын тақырыптар: теория, сөздер, жаттығу, тыңдалым, айтылым.",
      "abt.m2": "Сөздерді аралықпен қайталау: 1, 3, 7, 14 және 30 күн. Қиын сөздер жиірек қайталанады.",
      "abt.m3": "Қатемен жұмыс: әр қате дұрыс жауабымен және түсіндірмесімен сақталады, қатарынан екі рет дұрыс жауап берген соң түзетілді деп саналады.",
      "abt.m4": "Деңгейдің қорытынды емтиханы 80% өту шегімен келесі деңгейді ашады.",
      "abt.m5": "«{a}» ашық YouTube-арнасындағы нағыз бейнесабақтар.", "abt.channel": "Арнаны ашу",
      "abt.tech": "Технологиялар және шынайы шектеулер",
      "abt.t1": "Деректер осы браузерде сақталады (localStorage). Бұл демо-нұсқа: аккаунттар мен прогресс құрылғылар арасында синхрондалмайды.",
      "abt.t2": "Онлайн-аударма — тегін MyMemory сервисі. Машиналық аударма қателесуі мүмкін.",
      "abt.t3": "Жазуды тексеру — ашық LanguageTool сервисі.",
      "abt.t4": "Дыбыстау және сөйлеуді тану — браузердің Web Speech API құралы. Дауыстар жиынтығы құрылғыға байланысты.",
      "abt.t5": "Айтылымды бағалау танылған мәтінді үлгімен салыстырады. Бұл кәсіби фонетикалық талдау емес.",
      "abt.t6": "Жазылымдар демонстрациялық: төлем жасалмайды.",
      "abt.inNumbers": "Сандармен", "abt.nWords": "сөздіктегі сөз", "abt.nTopics": "сабақ тақырыбы", "abt.nVideos": "бейнесабақ", "abt.nLevels": "CEFR деңгейі",
      "abt.uni": "Университет", "abt.uniText": "Университет студентінің оқу жобасы.",
      "abt.founder": "Платформа негізін қалаушы", "abt.group": "Топ", "abt.teacher": "Оқытушы",
      "abt.credits": "Белгішелер — Lucide, қаріптер — Poppins және Manrope, PDF — jsPDF, бейне — {a}. Аударма — MyMemory, мәтінді тексеру — LanguageTool.",
      "abt.logoNote": "Университет логотипі assets/university-logo.png файлы қосылған болса, сол жерден жүктеледі.",
    },
    en: {
      "abt.title1": "About the", "abt.title2": "platform", "abt.sub": "Pinklish — English Academy: a platform for learning English from A0 to C2.",
      "abt.what": "What Pinklish is", "abt.whatText": "Pinklish is a web platform for learning English from zero to C2 with Russian and Kazakh translations. Lessons, a dictionary, flashcards, pronunciation, writing, listening, grammar, a translator school and Lily, an AI tutor, live in one place.",
      "abt.who": "Who it is for", "abt.whoText": "University students who learn English and train to become translators. Each student has her own login, password and assigned CEFR level; the teacher manages the group in a separate room.",
      "abt.sections": "Sections", "abt.method": "Methodology",
      "abt.m1": "CEFR levels: A0, A1, A2, B1, B2, C1, C2. Each level is made of topics with five lessons: theory, words, practice, listening, speaking.",
      "abt.m2": "Spaced repetition of words: 1, 3, 7, 14 and 30 days. Hard words come back more often.",
      "abt.m3": "Mistake review: every mistake is saved with the right answer and an explanation, and counts as fixed after two correct answers in a row.",
      "abt.m4": "A final level exam with an 80% pass mark unlocks the next level.",
      "abt.m5": "Real video lessons from the public YouTube channel “{a}”.", "abt.channel": "Open channel",
      "abt.tech": "Technology and honest limits",
      "abt.t1": "Data is stored in this browser (localStorage). This is a demo: accounts and progress don't sync between devices.",
      "abt.t2": "Online translation uses the free MyMemory service. Machine translation can be wrong.",
      "abt.t3": "Writing is checked with the open LanguageTool service.",
      "abt.t4": "Speech playback and recognition use the browser's Web Speech API. Available voices depend on the device.",
      "abt.t5": "Pronunciation scoring compares the recognised text with the model. It is not professional phonetic analysis.",
      "abt.t6": "Subscriptions are demos: no payment is taken.",
      "abt.inNumbers": "In numbers", "abt.nWords": "dictionary words", "abt.nTopics": "lesson topics", "abt.nVideos": "video lessons", "abt.nLevels": "CEFR levels",
      "abt.uni": "University", "abt.uniText": "A university student project.",
      "abt.founder": "Founder", "abt.group": "Group", "abt.teacher": "Teacher",
      "abt.credits": "Icons by Lucide, fonts Poppins and Manrope, PDF by jsPDF, videos by {a}. Translation by MyMemory, text checking by LanguageTool.",
      "abt.logoNote": "The university logo loads from assets/university-logo.png when the file is added.",
    },
  });

  const t = (k, v) => PK.esc(PK.t(k, v));

  PK.page("about", {
    render(el) {
      const me = PK.me(); const teacher = PK.teacher();
      const author = PK.VIDEO_AUTHOR || "YouTube";
      const channel = /^https:\/\//.test(PK.VIDEO_CHANNEL || "") ? PK.VIDEO_CHANNEL : "";
      const nav = (PK.NAV || []).map((g) => {
        const items = g.items.filter((id) => PK.PAGES[id] && !PK.PAGES[id].hidden && !(PK.PAGES[id].teacherOnly && me && me.role !== "teacher"));
        if (!items.length) return "";
        return `<div><div class="tiny muted mb8">${t(g.label)}</div><div class="chips">${items.map((id) => `<a class="chip" href="#/${id}">${PK.icon((PK.NAV_ICONS || {})[id] || "circle")}${t("nav." + id)}</a>`).join("")}</div></div>`;
      }).join("");
      const nums = [
        [(PK.words || []).length, PK.t("abt.nWords")], [(PK.topics || []).length, PK.t("abt.nTopics")],
        [(PK.videos || []).length, PK.t("abt.nVideos")], [PK.LEVEL_IDS.length, PK.t("abt.nLevels")],
      ];
      const li = (k, icon) => `<div class="row nowrap" style="align-items:flex-start;gap:10px">${PK.icon(icon)}<span class="small">${k}</span></div>`;

      el.innerHTML = `
        <div class="page-head"><div><h1>${t("abt.title1")} <span class="hl">${t("abt.title2")}</span></h1><p>${t("abt.sub")}</p></div></div>
        <div class="grid g2">
          <div class="card pad-lg"><div class="row nowrap mb16" style="gap:12px"><img src="assets/logo-mark.svg" alt="" style="width:40px;height:40px"/><div><h2>Pinklish</h2><div class="tiny muted">English Academy</div></div></div>
            <h3 class="mb8">${t("abt.what")}</h3><p class="soft-text">${t("abt.whatText")}</p>
            <h3 class="mb8 mt16">${t("abt.who")}</h3><p class="soft-text" style="margin:0">${t("abt.whoText")}</p></div>
          <div class="card pad-lg"><h3 class="mb16">${t("abt.inNumbers")}</h3>
            <div class="grid g2">${nums.map((n) => `<div class="stat"><div class="value">${PK.fmtNum(n[0])}</div><div class="label">${PK.esc(n[1])}</div></div>`).join("")}</div>
            <hr class="divider"/>
            <h3 class="mb8">${t("abt.method")}</h3>
            <div class="stack" style="gap:10px">
              ${li(t("abt.m1"), "layers")}${li(t("abt.m2"), "refresh-cw")}${li(t("abt.m3"), "target")}${li(t("abt.m4"), "file-check")}
              ${li(t("abt.m5", { a: author }) + (channel ? ` <a href="${PK.attr(channel)}" target="_blank" rel="noopener noreferrer">${t("abt.channel")} ${PK.icon("external-link", "")}</a>` : ""), "circle-play")}
            </div></div>
        </div>

        <div class="card mt16"><div class="card-head"><h3>${t("abt.sections")}</h3></div><div class="stack" style="gap:16px">${nav}</div></div>

        <div class="card mt16"><div class="card-head"><h3>${t("abt.tech")}</h3></div>
          <div class="grid g2" style="gap:12px">
            ${li(t("abt.t1"), "hard-drive")}${li(t("abt.t2"), "languages")}${li(t("abt.t3"), "pen-line")}${li(t("abt.t4"), "audio-lines")}${li(t("abt.t5"), "mic")}${li(t("abt.t6"), "gem")}
          </div></div>

        <div class="card pad-lg mt16">
          <div class="grid g3">
            <div class="row nowrap" style="gap:14px;align-items:flex-start">${PK.uniLogo()}<div><div class="tiny muted">${t("abt.uni")}</div><b>${PK.esc(PK.UNI.short)}</b><p class="small soft-text" style="margin:4px 0 0">${t("abt.uniText")}</p></div></div>
            <div><div class="tiny muted">${t("abt.founder")}</div><b>${PK.esc(PK.FOUNDER.name)}</b><p class="small soft-text" style="margin:4px 0 0">${t("abt.group")}: ${PK.esc(PK.FOUNDER.group)}</p></div>
            <div><div class="tiny muted">${t("abt.teacher")}</div><b>${PK.esc((teacher && teacher.name) || "—")}</b></div>
          </div>
          <hr class="divider"/>
          <p class="tiny muted" style="margin:0">${t("abt.credits", { a: author })}</p>
          <p class="tiny muted" style="margin:4px 0 0">${t("abt.logoNote")}</p>
        </div>`;
    },
  });
})();
