/* Pinklish — публичный лендинг. Показывается, пока нет сессии.
   Секции живут в PK.landingSections: каждая — функция, возвращающая HTML. */
(function () {
  "use strict";
  PK.addStrings({
    ru: {
      "land.nav.how": "Как это работает", "land.nav.sections": "Разделы", "land.nav.plans": "Цены", "land.nav.faq": "Вопросы",
      "land.title": "Английский с нуля до C2",
      "land.badge": "CEFR A0–C2 · объяснения на русском и казахском",
      "land.h1": "Английский с нуля до C2 — с объяснением на родном языке",
      "land.lead": "Pinklish собирает уровень, словарь и расписание повторений в один кабинет: слова с переводом на русский и казахский, темы по пять уроков, экзамены CEFR и план на каждый день.",
      "land.sections.eyebrow": "Разделы платформы", "land.sections.h": "Всё обучение в одном кабинете",
      "land.sections.p": "Двадцать пять разделов: от первого слова и произношения до экзаменов CEFR, Школы переводчиков и работы над ошибками.",
      "land.sections.locked": "Доступно после входа",
      "land.dash.eyebrow": "Личный кабинет", "land.dash.h": "Платформа сама ведёт вас по плану",
      "land.dash.p": "Кабинет помнит ваш уровень, слова на повторении и слабые темы и каждый день предлагает короткий план вместо расплывчатого «позанимайся английским».",
      "land.dash.demo": "Так выглядит кабинет студента — демонстрация интерфейса",
      "land.dash.hello": "Добрый день, Аружан", "land.dash.level": "Уровень", "land.dash.learned": "Выучено слов",
      "land.dash.streak": "Дней подряд", "land.dash.accuracy": "Точность ответов", "land.dash.plan": "План на сегодня",
      "land.dash.weak": "Над чем поработать", "land.dash.activity": "Активность за 13 недель", "land.dash.tasks": "{a} из {b} задач",
      "land.dash.p1": "Слова уровня B1", "land.dash.p2": "Грамматика: Present Perfect", "land.dash.p3": "Аудирование: интервью", "land.dash.p4": "Чтение: короткий рассказ",
      "land.dash.w1": "Present Perfect", "land.dash.w2": "Предлоги места", "land.dash.w3": "Фразовые глаголы",
      "land.count.eyebrow": "Содержание", "land.count.h": "Материал, который уже внутри",
      "land.count.p": "Ничего не нужно докупать: весь учебный материал собран в платформе и обновляется вместе с ней.",
      "land.count.words": "слов с переводом на русский и казахский", "land.count.lessons": "уроков в {n} темах",
      "land.count.videos": "видеоуроков с разбором", "land.count.rules": "правил грамматики и времён", "land.count.exams": "экзаменов по уровням CEFR",
      "land.how.eyebrow": "Как это работает", "land.how.h": "Пять шагов от первого входа до сертификата",
      "land.how.s1": "Диагностика", "land.how.s1p": "28 вопросов от A0 до C2 показывают, с какого уровня начинать.",
      "land.how.s2": "Ваш уровень", "land.how.s2p": "Платформа открывает темы вашего уровня и держит остальные про запас.",
      "land.how.s3": "Уроки", "land.how.s3p": "Теория, слова, практика, чтение с аудированием и разговорная часть — пять уроков в теме.",
      "land.how.s4": "Повторение", "land.how.s4p": "Сохранённые слова возвращаются по графику 1 · 3 · 7 · 14 · 30 дней, пока не осядут в памяти.",
      "land.how.s5": "Экзамен", "land.how.s5p": "Экзамен уровня открывает следующий уровень и сертификат с вашим именем.",
      "land.cta": "Начать бесплатно", "land.cta2": "Посмотреть разделы",
      "land.heroNote": "Учебный проект · Жетісу университеті, Талдықорған",
      "land.final.h": "Откройте кабинет и начните с диагностики",
      "land.final.p": "Тест на 28 вопросов определит уровень от A0 до C2, а платформа соберёт первый план занятий.",
    },
    kk: {
      "land.nav.how": "Қалай жұмыс істейді", "land.nav.sections": "Бөлімдер", "land.nav.plans": "Бағалар", "land.nav.faq": "Сұрақтар",
      "land.title": "Нөлден C2-ге дейінгі ағылшын тілі",
      "land.badge": "CEFR A0–C2 · орысша және қазақша түсіндірме",
      "land.h1": "Нөлден C2-ге дейінгі ағылшын тілі — ана тіліңдегі түсіндірмемен",
      "land.lead": "Pinklish деңгейді, сөздікті және қайталау кестесін бір кабинетке жинайды: орысша және қазақша аудармасы бар сөздер, бес сабақтан тұратын тақырыптар, CEFR емтихандары және күн сайынғы жоспар.",
      "land.sections.eyebrow": "Платформа бөлімдері", "land.sections.h": "Барлық оқу бір кабинетте",
      "land.sections.p": "Жиырма бес бөлім: алғашқы сөз бен айтылымнан бастап CEFR емтихандарына, Аудармашылар мектебіне және қателермен жұмысқа дейін.",
      "land.sections.locked": "Кіргеннен кейін қолжетімді",
      "land.dash.eyebrow": "Жеке кабинет", "land.dash.h": "Платформа сізді жоспар бойынша жетелейді",
      "land.dash.p": "Кабинет деңгейіңізді, қайталауға тұрған сөздерді және әлсіз тақырыптарды есте сақтайды да, күн сайын нақты қысқа жоспар ұсынады.",
      "land.dash.demo": "Студент кабинеті осылай көрінеді — интерфейс демонстрациясы",
      "land.dash.hello": "Қайырлы күн, Аружан", "land.dash.level": "Деңгей", "land.dash.learned": "Үйренілген сөз",
      "land.dash.streak": "Қатарынан күн", "land.dash.accuracy": "Жауап дәлдігі", "land.dash.plan": "Бүгінгі жоспар",
      "land.dash.weak": "Нені пысықтау керек", "land.dash.activity": "13 апталық белсенділік", "land.dash.tasks": "{b} тапсырманың {a}-і",
      "land.dash.p1": "B1 деңгейінің сөздері", "land.dash.p2": "Грамматика: Present Perfect", "land.dash.p3": "Тыңдалым: сұхбат", "land.dash.p4": "Оқылым: қысқа әңгіме",
      "land.dash.w1": "Present Perfect", "land.dash.w2": "Орын предлогтары", "land.dash.w3": "Фразалық етістіктер",
      "land.count.eyebrow": "Мазмұны", "land.count.h": "Платформада дайын тұрған материал",
      "land.count.p": "Қосымша ештеңе сатып алудың қажеті жоқ: барлық оқу материалы платформаның ішінде және онымен бірге жаңарады.",
      "land.count.words": "орысша және қазақша аудармасы бар сөз", "land.count.lessons": "{n} тақырыптағы сабақ",
      "land.count.videos": "талдауы бар бейнесабақ", "land.count.rules": "грамматика ережесі мен шақ", "land.count.exams": "CEFR деңгейі бойынша емтихан",
      "land.how.eyebrow": "Қалай жұмыс істейді", "land.how.h": "Алғашқы кіруден сертификатқа дейін бес қадам",
      "land.how.s1": "Диагностика", "land.how.s1p": "A0-ден C2-ге дейінгі 28 сұрақ қай деңгейден бастау керегін көрсетеді.",
      "land.how.s2": "Сіздің деңгейіңіз", "land.how.s2p": "Платформа деңгейіңіздің тақырыптарын ашып, қалғанын кезекте ұстайды.",
      "land.how.s3": "Сабақтар", "land.how.s3p": "Теория, сөздер, жаттығу, тыңдалыммен оқу және сөйлеу бөлігі — тақырыпта бес сабақ.",
      "land.how.s4": "Қайталау", "land.how.s4p": "Сақталған сөздер 1 · 3 · 7 · 14 · 30 күн кестесімен есте қалғанша оралып отырады.",
      "land.how.s5": "Емтихан", "land.how.s5p": "Деңгей емтиханы келесі деңгейді және атыңыз жазылған сертификатты ашады.",
      "land.cta": "Тегін бастау", "land.cta2": "Бөлімдерді қарау",
      "land.heroNote": "Оқу жобасы · Жетісу университеті, Талдықорған",
      "land.final.h": "Кабинетті ашып, диагностикадан бастаңыз",
      "land.final.p": "28 сұрақтан тұратын тест A0-ден C2-ге дейінгі деңгейді анықтайды, платформа алғашқы сабақ жоспарын құрады.",
    },
    en: {
      "land.nav.how": "How it works", "land.nav.sections": "Sections", "land.nav.plans": "Pricing", "land.nav.faq": "FAQ",
      "land.title": "English from zero to C2",
      "land.badge": "CEFR A0–C2 · explained in Russian and Kazakh",
      "land.h1": "English from zero to C2 — explained in your own language",
      "land.lead": "Pinklish keeps your level, your vocabulary and your review schedule in one place: words translated into Russian and Kazakh, topics of five lessons each, CEFR exams and a plan for every day.",
      "land.sections.eyebrow": "Platform sections", "land.sections.h": "The whole course in one place",
      "land.sections.p": "Twenty-five sections: from your first word and your pronunciation to CEFR exams, the translators' school and your own mistake log.",
      "land.sections.locked": "Available after you sign in",
      "land.dash.eyebrow": "Your account", "land.dash.h": "The platform walks you through the plan",
      "land.dash.p": "Your account remembers your level, the words due for review and your weakest topics, and offers a short plan every day instead of a vague \u00abstudy some English\u00bb.",
      "land.dash.demo": "This is the student account — an interface demonstration",
      "land.dash.hello": "Good afternoon, Aruzhan", "land.dash.level": "Level", "land.dash.learned": "Words learned",
      "land.dash.streak": "Day streak", "land.dash.accuracy": "Answer accuracy", "land.dash.plan": "Today's plan",
      "land.dash.weak": "Work on this", "land.dash.activity": "Activity over 13 weeks", "land.dash.tasks": "{a} of {b} tasks",
      "land.dash.p1": "B1 vocabulary", "land.dash.p2": "Grammar: Present Perfect", "land.dash.p3": "Listening: an interview", "land.dash.p4": "Reading: a short story",
      "land.dash.w1": "Present Perfect", "land.dash.w2": "Prepositions of place", "land.dash.w3": "Phrasal verbs",
      "land.count.eyebrow": "Content", "land.count.h": "What is already inside",
      "land.count.p": "Nothing to buy on top: every piece of study material lives in the platform and grows with it.",
      "land.count.words": "words translated into Russian and Kazakh", "land.count.lessons": "lessons across {n} topics",
      "land.count.videos": "video lessons with a walkthrough", "land.count.rules": "grammar rules and tenses", "land.count.exams": "exams across the CEFR levels",
      "land.how.eyebrow": "How it works", "land.how.h": "Five steps from the first sign-in to a certificate",
      "land.how.s1": "Diagnostic", "land.how.s1p": "28 questions from A0 to C2 show which level to start from.",
      "land.how.s2": "Your level", "land.how.s2p": "The platform opens the topics of your level and keeps the rest in reserve.",
      "land.how.s3": "Lessons", "land.how.s3p": "Theory, words, practice, reading with listening and a speaking part — five lessons per topic.",
      "land.how.s4": "Review", "land.how.s4p": "Saved words come back on a 1 \u00b7 3 \u00b7 7 \u00b7 14 \u00b7 30 day schedule until they stick.",
      "land.how.s5": "Exam", "land.how.s5p": "A level exam unlocks the next level and a certificate with your name on it.",
      "land.cta": "Start for free", "land.cta2": "See the sections",
      "land.heroNote": "A student project · Zhetysu University, Taldykorgan",
      "land.final.h": "Open your account and start with the diagnostic",
      "land.final.p": "A 28-question test places you between A0 and C2, and the platform builds your first study plan.",
    },
  });

  const esc = PK.esc;
  const t = (k) => PK.t(k);

  /* Число с анимацией счёта. */
  const num = (value, cls) => `<span class="${cls || ""}" data-ticker="${Number(value) || 0}">${PK.fmtNum(value)}</span>`;

  function hero() {
    return `
    <section class="lp-hero">
      <div class="fx-grid" aria-hidden="true"></div>
      <div class="lp-wrap lp-hero-in">
        <span class="badge pink lp-badge" data-reveal>${esc(t("land.badge"))}</span>
        <h1 data-reveal style="--d:60ms">${esc(t("land.h1")).replace("C2", '<span class="hl">C2</span>')}</h1>
        <p class="lp-lead" data-reveal style="--d:120ms">${esc(t("land.lead"))}</p>
        <div class="lp-cta" data-reveal style="--d:180ms">
          <a class="btn btn-primary btn-lg" href="#/login">${esc(t("land.cta"))}${PK.icon("arrow-right")}</a>
          <a class="btn btn-lg" href="#sections">${esc(t("land.cta2"))}</a>
        </div>
        <p class="lp-note tiny muted" data-reveal style="--d:240ms">${esc(t("land.heroNote"))}</p>
      </div>
    </section>`;
  }

  function finalCta() {
    return `
    <section class="lp-final">
      <div class="lp-wrap">
        <div class="card pad-lg lp-final-card fx-spot" data-reveal>
          <div>
            <h2>${esc(t("land.final.h"))}</h2>
            <p class="soft-text mt8" style="margin:0">${esc(t("land.final.p"))}</p>
          </div>
          <a class="btn btn-primary btn-lg" href="#/login">${esc(t("land.cta"))}${PK.icon("arrow-right")}</a>
        </div>
      </div>
    </section>`;
  }


  /* Русские формы числительных: 1 задание, 2 задания, 5 заданий. */
  const plural = (n, one, few, many) => {
    const a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return many;
    if (b > 1 && b < 5) return few;
    if (b === 1) return one;
    return many;
  };
  const attempted = (n) => {
    if (PK.lang === "kk") return n + " тапсырма орындалды";
    if (PK.lang === "en") return n + (n === 1 ? " question" : " questions") + " attempted";
    return n + " " + plural(n, "задание", "задания", "заданий") + " пройдено";
  };

  /* Детерминированный псевдослучайный ряд: вид демо не меняется между рендерами. */
  function series(seed, n, max) {
    const out = [];
    let x = seed;
    for (let i = 0; i < n; i++) { x = (x * 1103515245 + 12345) % 2147483648; out.push(Math.floor((x / 2147483648) * (max + 1))); }
    return out;
  }

  const head = (icon, eyebrow, h, p) => `
    <div class="lp-head" data-reveal>
      <span class="lp-eyebrow">${PK.icon(icon)}${esc(t(eyebrow))}</span>
      <h2>${esc(t(h))}</h2>
      ${p ? `<p>${esc(t(p))}</p>` : ""}
    </div>`;

  /* ---------- карта платформы ---------- */
  function sectionsMap() {
    const groups = (PK.NAV || []).map((g, gi) => {
      const items = g.items.filter((id) => PK.PAGES[id] && !PK.PAGES[id].hidden && !PK.PAGES[id].teacherOnly);
      if (!items.length) return "";
      return `
      <div class="card lp-group fx-spot" data-reveal style="--d:${gi * 50}ms">
        <h3>${esc(t(g.label))}</h3>
        <ul>${items.map((id) => `<li>${PK.icon(PK.NAV_ICONS[id] || "circle")}<span>${esc(t("nav." + id))}</span></li>`).join("")}</ul>
      </div>`;
    }).join("");
    return `
    <section id="sections">
      <div class="lp-wrap">
        ${head("layout-grid", "land.sections.eyebrow", "land.sections.h", "land.sections.p")}
        <div class="lp-groups">${groups}</div>
        <p class="tiny muted mt16 row nowrap" data-reveal style="gap:6px">${PK.icon("lock")}<span>${esc(t("land.sections.locked"))}</span></p>
      </div>
    </section>`;
  }

  /* ---------- демо кабинета ---------- */
  function demoDash() {
    const plan = [["land.dash.p1", 20, 20], ["land.dash.p2", 6, 10], ["land.dash.p3", 0, 1], ["land.dash.p4", 0, 1]];
    const weak = [["land.dash.w1", 54, 38], ["land.dash.w2", 61, 24], ["land.dash.w3", 67, 51]];
    const heat = series(7, 91, 4).map((v, i) => `<i class="l${i > 86 ? 0 : v}"></i>`).join("");
    const done = plan.filter((p) => p[1] >= p[2]).length;
    return `
    <section id="dash">
      <div class="lp-wrap">
        ${head("gauge", "land.dash.eyebrow", "land.dash.h", "land.dash.p")}
        <div class="card pad-lg lp-dash fx-beam" data-reveal>
          <div class="lp-dash-top">
            <div><div class="lp-dash-hello">${esc(t("land.dash.hello"))}</div><div class="tiny muted">${esc(t("land.dash.tasks")).replace("{a}", done).replace("{b}", plan.length)}</div></div>
            <span class="lvl">B1</span>
          </div>
          <div class="lp-dash-grid">
            <div class="lp-stat"><span class="label">${esc(t("land.dash.learned"))}</span><b class="value num" data-ticker="1240">1 240</b></div>
            <div class="lp-stat"><span class="label">${esc(t("land.dash.streak"))}</span><b class="value num" data-ticker="18">18</b></div>
            <div class="lp-stat"><span class="label">${esc(t("land.dash.accuracy"))}</span><b class="value num"><span data-ticker="86">86</span>%</b></div>
          </div>
          <div class="lp-dash-cols">
            <div>
              <h4 class="lp-dash-h">${esc(t("land.dash.plan"))}</h4>
              <ul class="lp-plan">${plan.map(([k, a, b]) => `
                <li class="${a >= b ? "done" : ""}"><span class="grow">${esc(t(k))}</span><span class="tiny muted num">${a}/${b}</span>${a >= b ? PK.icon("circle-check") : `<span class="bar thin" style="width:92px"><i style="width:${Math.round((a / b) * 100)}%"></i></span>`}</li>`).join("")}
              </ul>
            </div>
            <div>
              <h4 class="lp-dash-h">${esc(t("land.dash.weak"))}</h4>
              <ul class="lp-weak">${weak.map(([k, pct, n]) => `
                <li><div class="grow"><div>${esc(t(k))}</div><div class="tiny muted">${esc(attempted(n))}</div></div><b class="num">${pct}%</b></li>`).join("")}
              </ul>
            </div>
          </div>
          <div>
            <h4 class="lp-dash-h">${esc(t("land.dash.activity"))}</h4>
            <div class="heat" aria-hidden="true">${heat}</div>
          </div>
        </div>
        <p class="tiny muted center mt12" data-reveal>${esc(t("land.dash.demo"))}</p>
      </div>
    </section>`;
  }

  /* ---------- счётчики по реальному содержанию ---------- */
  function counters() {
    const topics = (PK.topics || []).length;
    const cells = [
      [(PK.words || []).length, t("land.count.words")],
      [topics * 5, t("land.count.lessons").replace("{n}", topics)],
      [(PK.videos || []).length, t("land.count.videos")],
      [(PK.grammar || []).length + (PK.tenses || []).length, t("land.count.rules")],
      [Object.keys(PK.examBank || {}).length, t("land.count.exams")],
    ].filter((c) => c[0] > 0);
    return `
    <section id="content">
      <div class="lp-wrap">
        ${head("library", "land.count.eyebrow", "land.count.h", "land.count.p")}
        <div class="lp-counts">${cells.map(([v, label], i) => `
          <div class="lp-count" data-reveal style="--d:${i * 60}ms"><b class="num">${num(v)}</b><span>${esc(label)}</span></div>`).join("")}
        </div>
      </div>
    </section>`;
  }

  /* ---------- пять шагов ---------- */
  function steps() {
    const list = [["land.how.s1", "land.how.s1p", "compass"], ["land.how.s2", "land.how.s2p", "layers"], ["land.how.s3", "land.how.s3p", "book-open-check"], ["land.how.s4", "land.how.s4p", "repeat"], ["land.how.s5", "land.how.s5p", "file-check"]];
    return `
    <section id="how">
      <div class="lp-wrap">
        ${head("route", "land.how.eyebrow", "land.how.h")}
        <ol class="lp-steps">${list.map(([h, p, ic], i) => `
          <li class="card lp-step fx-spot" data-reveal style="--d:${i * 60}ms">
            <span class="lp-step-n num">${i + 1}</span>
            <h3>${PK.icon(ic)}${esc(t(h))}</h3>
            <p>${esc(t(p))}</p>
          </li>`).join("")}
        </ol>
      </div>
    </section>`;
  }

  PK.landingSections = [hero, sectionsMap, demoDash, counters, steps, finalCta];

  PK.renderLanding = () => {
    document.title = PK.t("land.title") + " · Pinklish";
    const root = document.getElementById("root");
    root.innerHTML = `<div class="lp">${PK.publicNavHTML()}<main>${PK.landingSections.map((f) => {
      try { return f(); } catch (err) { console.error("landing section", err); return ""; }
    }).join("")}</main>${PK.publicFootHTML()}</div>`;
    PK.icons(root);
    PK.fx.mount(root);
    PK.wirePublic(root, PK.renderLanding);
    PK.$$('.lp a[href^="#"]:not([href^="#/"])', root).forEach((a) => (a.onclick = (e) => {
      const target = document.getElementById(a.getAttribute("href").slice(1));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: PK.fx.reduced() ? "auto" : "smooth", block: "start" });
    }));
    window.scrollTo(0, 0);
  };
})();
