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

  PK.landingSections = [hero, finalCta];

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
