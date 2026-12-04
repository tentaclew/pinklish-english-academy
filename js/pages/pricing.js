/* Pinklish — page "pricing": demo subscription plans, demo checkout, billing history, FAQ. */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "prc.title1": "Выберите", "prc.title2": "подписку", "prc.sub": "Демо-тарифы учебного проекта. Оплата не производится.",
      "prc.month": "₸ / мес", "prc.free": "бесплатно", "prc.current": "Текущий тариф", "prc.connect": "Подключить", "prc.switchFree": "Перейти на Free", "prc.popular": "Чаще выбирают",
      "prc.f.free": ["Уровни A0–A1", "Большой словарь", "Карточки и интервальное повторение", "15 сообщений Lily в день"],
      "prc.f.plus": ["Все уровни A0–C2", "Lily без лимита сообщений", "Экзамены и сертификаты", "Школа переводчиков"],
      "prc.f.premium": ["Всё из Plus", "Персональные планы от преподавателя", "Расширенная аналитика", "Приоритетная проверка письма"],
      "prc.checkout": "Подключение тарифа {p}", "prc.summary": "Тариф", "prc.price": "Стоимость", "prc.period": "Период", "prc.periodVal": "1 месяц",
      "prc.demoNote": "Это демонстрация: оплата не производится. Данные карты не нужны и не запрашиваются.",
      "prc.activate": "Активировать демо-подписку", "prc.activated": "Тариф {p} активирован (демо)", "prc.freeDone": "Вы перешли на тариф Free",
      "prc.history": "История платежей", "prc.historySub": "Демо-записи, деньги не списывались", "prc.noHistory": "Записей пока нет.", "prc.status": "Статус", "prc.statusDemo": "Демо",
      "prc.amount": "Сумма", "prc.plan": "Тариф",
      "prc.teacherNote": "Вы — преподаватель: у вас открыт полный доступ. Тарифы студенткам можно назначать в кабинете учителя.", "prc.toTeacher": "Кабинет учителя",
      "prc.faq": "Частые вопросы",
      "prc.q1": "Списываются ли деньги?", "prc.a1": "Нет. Это учебный проект, все подписки демонстрационные. Платёжные данные не запрашиваются и не хранятся.",
      "prc.q2": "Что будет с прогрессом при смене тарифа?", "prc.a2": "Прогресс сохраняется полностью. Тариф влияет только на доступ к разделам.",
      "prc.q3": "Кто назначает уровень?", "prc.a3": "Уровень назначает преподаватель. Следующий уровень также открывается после сдачи экзамена текущего уровня от 80%.",
      "prc.q4": "Можно ли вернуться на Free?", "prc.a4": "Да, в любой момент — кнопкой «Перейти на Free» на карточке тарифа.",
    },
    kk: {
      "prc.title1": "Жазылымды", "prc.title2": "таңдаңыз", "prc.sub": "Оқу жобасының демо-тарифтері. Төлем жасалмайды.",
      "prc.month": "₸ / ай", "prc.free": "тегін", "prc.current": "Ағымдағы тариф", "prc.connect": "Қосу", "prc.switchFree": "Free-ге ауысу", "prc.popular": "Жиі таңдалады",
      "prc.f.free": ["A0–A1 деңгейлері", "Үлкен сөздік", "Карточкалар және аралықпен қайталау", "Lily-ге күніне 15 хабарлама"],
      "prc.f.plus": ["Барлық A0–C2 деңгейлері", "Lily шектеусіз", "Емтихандар мен сертификаттар", "Аудармашылар мектебі"],
      "prc.f.premium": ["Plus-тағы барлығы", "Оқытушыдан жеке жоспарлар", "Кеңейтілген талдау", "Жазуды басым тексеру"],
      "prc.checkout": "{p} тарифін қосу", "prc.summary": "Тариф", "prc.price": "Құны", "prc.period": "Кезең", "prc.periodVal": "1 ай",
      "prc.demoNote": "Бұл демонстрация: төлем жасалмайды. Карта деректері қажет емес және сұралмайды.",
      "prc.activate": "Демо-жазылымды белсендіру", "prc.activated": "{p} тарифі белсендірілді (демо)", "prc.freeDone": "Сіз Free тарифіне ауыстыңыз",
      "prc.history": "Төлемдер тарихы", "prc.historySub": "Демо-жазбалар, ақша есептен шығарылған жоқ", "prc.noHistory": "Әзірге жазба жоқ.", "prc.status": "Мәртебе", "prc.statusDemo": "Демо",
      "prc.amount": "Сома", "prc.plan": "Тариф",
      "prc.teacherNote": "Сіз оқытушысыз: сізге толық қолжетімділік ашық. Студенттерге тарифті мұғалім кабинетінде тағайындауға болады.", "prc.toTeacher": "Мұғалім кабинеті",
      "prc.faq": "Жиі қойылатын сұрақтар",
      "prc.q1": "Ақша есептен шығарыла ма?", "prc.a1": "Жоқ. Бұл оқу жобасы, барлық жазылым демонстрациялық. Төлем деректері сұралмайды және сақталмайды.",
      "prc.q2": "Тарифті ауыстырғанда прогресс не болады?", "prc.a2": "Прогресс толық сақталады. Тариф тек бөлімдерге қолжетімділікке әсер етеді.",
      "prc.q3": "Деңгейді кім тағайындайды?", "prc.a3": "Деңгейді оқытушы тағайындайды. Келесі деңгей ағымдағы деңгей емтиханын 80%-дан жоғары тапсырғанда да ашылады.",
      "prc.q4": "Free-ге қайта оралуға бола ма?", "prc.a4": "Иә, кез келген уақытта — тариф карточкасындағы «Free-ге ауысу» батырмасымен.",
    },
    en: {
      "prc.title1": "Choose a", "prc.title2": "plan", "prc.sub": "Demo plans of a student project. No payment is taken.",
      "prc.month": "₸ / month", "prc.free": "free", "prc.current": "Current plan", "prc.connect": "Choose plan", "prc.switchFree": "Switch to Free", "prc.popular": "Most chosen",
      "prc.f.free": ["Levels A0–A1", "Big dictionary", "Flashcards and spaced repetition", "15 messages to Lily a day"],
      "prc.f.plus": ["All levels A0–C2", "Unlimited Lily", "Exams and certificates", "Translator school"],
      "prc.f.premium": ["Everything in Plus", "Personal plans from the teacher", "Advanced analytics", "Priority writing review"],
      "prc.checkout": "Activate {p}", "prc.summary": "Plan", "prc.price": "Price", "prc.period": "Period", "prc.periodVal": "1 month",
      "prc.demoNote": "This is a demo: no payment is made. Card details are not needed and never requested.",
      "prc.activate": "Activate demo subscription", "prc.activated": "{p} activated (demo)", "prc.freeDone": "You switched to Free",
      "prc.history": "Billing history", "prc.historySub": "Demo entries, no money was charged", "prc.noHistory": "No entries yet.", "prc.status": "Status", "prc.statusDemo": "Demo",
      "prc.amount": "Amount", "prc.plan": "Plan",
      "prc.teacherNote": "You are the teacher, so you have full access. You can assign plans to students in the teacher room.", "prc.toTeacher": "Teacher room",
      "prc.faq": "Questions",
      "prc.q1": "Is any money charged?", "prc.a1": "No. This is a student project and every subscription is a demo. Payment details are never requested or stored.",
      "prc.q2": "What happens to my progress if I change plans?", "prc.a2": "Your progress is kept in full. The plan only affects access to sections.",
      "prc.q3": "Who sets my level?", "prc.a3": "Your teacher assigns the level. The next level also unlocks when you pass the current level exam with 80% or more.",
      "prc.q4": "Can I go back to Free?", "prc.a4": "Yes, at any time — use “Switch to Free” on the plan card.",
    },
  });

  const t = (k, v) => PK.esc(PK.t(k, v));
  /** feature lists are arrays — read them straight from the dictionary */
  const feats = (id) => { const l = PK.I18N[PK.lang] && PK.I18N[PK.lang]["prc.f." + id]; return Array.isArray(l) ? l : PK.I18N.ru["prc.f." + id] || []; };
  const price = (n) => (n ? PK.fmtNum(n) : "0");

  PK.page("pricing", {
    render(el) {
      function draw() {
        const me = PK.me(); const isT = me.role === "teacher";
        const cur = isT ? "premium" : me.plan || "free";
        const bill = PK.store.get("billing_" + me.id, []);
        const cards = PK.PLANS.map((pl) => {
          const on = pl.id === cur;
          let btn;
          if (isT) btn = "";
          else if (on) btn = `<button class="btn btn-block" disabled>${PK.icon("check")}${t("prc.current")}</button>`;
          else if (pl.id === "free") btn = `<button class="btn btn-block" data-free>${t("prc.switchFree")}</button>`;
          else btn = `<button class="btn btn-primary btn-block" data-buy="${pl.id}">${t("prc.connect")}</button>`;
          return `<div class="card pad-lg plan ${on ? "featured" : ""}">
            <div class="row between"><h2>${PK.esc(pl.name)}</h2>${on ? `<span class="badge pink">${t("prc.current")}</span>` : pl.id === "plus" ? `<span class="badge">${t("prc.popular")}</span>` : ""}</div>
            <div><span class="price">${price(pl.price)}</span> <span class="small muted">${pl.price ? t("prc.month") : t("prc.free")}</span></div>
            <ul>${feats(pl.id).map((f) => `<li>${PK.icon("check")}<span>${PK.esc(f)}</span></li>`).join("")}</ul>
            <div style="margin-top:auto">${btn}</div>
          </div>`;
        }).join("");
        const hist = bill.length ? `<div class="table-wrap"><table class="table"><thead><tr><th>${t("ui.date")}</th><th>${t("prc.plan")}</th><th>${t("prc.amount")}</th><th>${t("prc.status")}</th></tr></thead><tbody>
          ${bill.map((b) => `<tr><td class="num">${PK.esc(PK.fmtDate(b.date))}</td><td>${PK.esc(b.name)}</td><td class="num">${price(b.amount)} ₸</td><td><span class="badge">${t("prc.statusDemo")}</span></td></tr>`).join("")}
          </tbody></table></div>` : `<p class="small muted" style="margin:0">${t("prc.noHistory")}</p>`;
        const faq = [1, 2, 3, 4].map((i) => `<details class="list-row" style="display:block"><summary style="cursor:pointer;font-weight:600">${t("prc.q" + i)}</summary><p class="small soft-text mt8" style="margin-bottom:0">${t("prc.a" + i)}</p></details>`).join("");

        el.innerHTML = `
          <div class="page-head"><div><h1>${t("prc.title1")} <span class="hl">${t("prc.title2")}</span></h1><p>${t("prc.sub")}</p></div></div>
          ${isT ? `<div class="callout mb16">${PK.icon("info")}<div class="grow">${t("prc.teacherNote")} <a href="#/teacher">${t("prc.toTeacher")}</a></div></div>` : ""}
          <div class="grid g3">${cards}</div>
          <div class="callout mt16">${PK.icon("info")}<div>${t("prc.demoNote")}</div></div>
          <div class="grid g2 mt16">
            <div class="card"><div class="card-head"><h3>${t("prc.history")}</h3><span class="tiny muted">${t("prc.historySub")}</span></div>${hist}</div>
            <div class="card"><div class="card-head"><h3>${t("prc.faq")}</h3></div><div class="list">${faq}</div></div>
          </div>`;
        PK.icons(el);
        el.querySelectorAll("[data-buy]").forEach((b) => (b.onclick = () => checkout(b.dataset.buy)));
        const fr = el.querySelector("[data-free]");
        if (fr) fr.onclick = () => { PK.updateUser(me.id, { plan: "free" }); PK.toast(PK.t("prc.freeDone"), "check"); draw(); };
      }

      function checkout(id) {
        const pl = PK.PLANS.find((x) => x.id === id); if (!pl) return;
        const me = PK.me();
        PK.modal({
          title: PK.t("prc.checkout", { p: pl.name }),
          body: `<div class="list">
              <div class="list-row" style="min-height:0"><span class="grow soft-text">${t("prc.summary")}</span><b>${PK.esc(pl.name)}</b></div>
              <div class="list-row" style="min-height:0"><span class="grow soft-text">${t("prc.period")}</span><b>${t("prc.periodVal")}</b></div>
              <div class="list-row" style="min-height:0"><span class="grow soft-text">${t("prc.price")}</span><b class="num">${price(pl.price)} ${t("prc.month")}</b></div>
            </div>
            <ul class="small soft-text mt12" style="padding-left:18px">${feats(pl.id).map((f) => `<li>${PK.esc(f)}</li>`).join("")}</ul>
            <div class="callout warn mt16">${PK.icon("info")}<div>${t("prc.demoNote")}</div></div>`,
          actions: [{ label: PK.t("ui.cancel") }, { label: PK.t("prc.activate"), primary: true, icon: "gem", onClick() {
            PK.updateUser(me.id, { plan: pl.id });
            const bill = PK.store.get("billing_" + me.id, []);
            bill.unshift({ id: PK.uid(), plan: pl.id, name: pl.name, amount: pl.price, date: new Date().toISOString(), status: "demo" });
            PK.store.set("billing_" + me.id, bill.slice(0, 50));
            PK.toast(PK.t("prc.activated", { p: pl.name }), "gem");
            PK.confetti();
            draw();
          } }],
        });
      }

      draw();
    },
  });
})();
