/* Home dashboard (student) / group overview (teacher). */
(function () {
  "use strict";
  PK.addStrings({
    ru: {
      "dash.hello": "Hello, beautiful! Let's learn English together!", "dash.continue": "Продолжить обучение", "dash.nextUp": "Следующий урок", "dash.overall": "весь курс",
      "dash.words": "Изучено слов", "dash.lessons": "Пройдено уроков", "dash.tasks": "Выполнено заданий", "dash.streak": "Дней подряд", "dash.vsWeek": "{n} за 7 дней",
      "dash.goal": "Цель на сегодня", "dash.goalOf": "из {b} мин", "dash.goalDone": "Цель выполнена", "dash.activity": "Активность за 14 дней",
      "dash.wod": "Слова дня", "dash.review": "Слова для повторения", "dash.reviewEmpty": "Пока нечего повторять. Сохраняйте слова из словаря — они появятся здесь по графику 1 · 3 · 7 · 14 · 30 дней.",
      "dash.reviewGo": "Повторить ({n})", "dash.recommended": "Рекомендованные уроки", "dash.exams": "Результаты экзаменов", "dash.noExams": "Экзаменов пока нет. Итоговый экзамен уровня открывается в разделе «Экзамены».",
      "dash.ach": "Последние достижения", "dash.noAch": "Первое достижение — после первого задания", "dash.diag": "Пройдите диагностический тест", "dash.diagText": "28 вопросов от A0 до C2 — платформа подскажет, с какого уровня начать.",
      "dash.diagBtn": "Пройти тест", "dash.allDone": "Все уроки уровня пройдены — время для экзамена", "dash.passed": "сдан", "dash.failed": "не сдан", "dash.level": "Уровень", "dash.plan": "Тариф",
      "dash.t.title": "Группа", "dash.t.sub": "Сводка по студентам и быстрые действия", "dash.t.students": "Студентов", "dash.t.active": "Активны сегодня", "dash.t.acc": "Средняя точность", "dash.t.exams": "Сдано экзаменов",
      "dash.t.open": "Открыть кабинет учителя", "dash.t.list": "Студенты группы", "dash.t.lastActive": "Последняя активность", "dash.t.never": "нет данных",
    },
    kk: {
      "dash.hello": "Hello, beautiful! Let's learn English together!", "dash.continue": "Оқуды жалғастыру", "dash.nextUp": "Келесі сабақ", "dash.overall": "бүкіл курс",
      "dash.words": "Үйренілген сөздер", "dash.lessons": "Өтілген сабақтар", "dash.tasks": "Орындалған тапсырмалар", "dash.streak": "Қатарынан күн", "dash.vsWeek": "7 күнде {n}",
      "dash.goal": "Бүгінгі мақсат", "dash.goalOf": "{b} минуттан", "dash.goalDone": "Мақсат орындалды", "dash.activity": "14 күндік белсенділік",
      "dash.wod": "Күн сөздері", "dash.review": "Қайталауға арналған сөздер", "dash.reviewEmpty": "Әзірге қайталайтын сөз жоқ. Сөздіктен сөздерді сақтаңыз — олар 1 · 3 · 7 · 14 · 30 күн кестесімен осында шығады.",
      "dash.reviewGo": "Қайталау ({n})", "dash.recommended": "Ұсынылған сабақтар", "dash.exams": "Емтихан нәтижелері", "dash.noExams": "Әзірге емтихан жоқ. Деңгейдің қорытынды емтиханы «Емтихандар» бөлімінде.",
      "dash.ach": "Соңғы жетістіктер", "dash.noAch": "Алғашқы жетістік — алғашқы тапсырмадан кейін", "dash.diag": "Диагностикалық тесттен өтіңіз", "dash.diagText": "A0-ден C2-ге дейін 28 сұрақ — платформа қай деңгейден бастау керегін айтады.",
      "dash.diagBtn": "Тестті бастау", "dash.allDone": "Деңгейдің барлық сабағы өтілді — емтихан уақыты", "dash.passed": "тапсырылды", "dash.failed": "тапсырылмады", "dash.level": "Деңгей", "dash.plan": "Тариф",
      "dash.t.title": "Топ", "dash.t.sub": "Студенттер бойынша қорытынды және жылдам әрекеттер", "dash.t.students": "Студенттер", "dash.t.active": "Бүгін белсенді", "dash.t.acc": "Орташа дәлдік", "dash.t.exams": "Тапсырылған емтихандар",
      "dash.t.open": "Мұғалім кабинетін ашу", "dash.t.list": "Топ студенттері", "dash.t.lastActive": "Соңғы белсенділік", "dash.t.never": "дерек жоқ",
    },
    en: {
      "dash.hello": "Hello, beautiful! Let's learn English together!", "dash.continue": "Continue learning", "dash.nextUp": "Next lesson", "dash.overall": "whole course",
      "dash.words": "Words learned", "dash.lessons": "Lessons done", "dash.tasks": "Tasks done", "dash.streak": "Day streak", "dash.vsWeek": "{n} in 7 days",
      "dash.goal": "Today's goal", "dash.goalOf": "of {b} min", "dash.goalDone": "Goal reached", "dash.activity": "Activity, last 14 days",
      "dash.wod": "Words of the day", "dash.review": "Words to review", "dash.reviewEmpty": "Nothing to review yet. Save words from the dictionary — they come back on a 1 · 3 · 7 · 14 · 30 day schedule.",
      "dash.reviewGo": "Review ({n})", "dash.recommended": "Recommended lessons", "dash.exams": "Exam results", "dash.noExams": "No exams yet. Level exams live in the Exams section.",
      "dash.ach": "Recent achievements", "dash.noAch": "Your first achievement comes after your first task", "dash.diag": "Take the placement test", "dash.diagText": "28 questions from A0 to C2 — the platform will suggest where to start.",
      "dash.diagBtn": "Start test", "dash.allDone": "All lessons of this level are done — time for the exam", "dash.passed": "passed", "dash.failed": "not passed", "dash.level": "Level", "dash.plan": "Plan",
      "dash.t.title": "Group", "dash.t.sub": "Student overview and quick actions", "dash.t.students": "Students", "dash.t.active": "Active today", "dash.t.acc": "Average accuracy", "dash.t.exams": "Exams passed",
      "dash.t.open": "Open teacher room", "dash.t.list": "Group students", "dash.t.lastActive": "Last active", "dash.t.never": "no data",
    },
  });

  function seededPick(arr, n, seed) {
    const a = arr.slice(); let s = seed;
    for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a.slice(0, n);
  }
  const kindName = (l) => (PK.lessonTitle ? PK.lessonTitle(l.kind) : l.kind);
  const lessonTitle = (l) => PK.L(l.topic.title) + " · " + kindName(l);
  const KIND_ICON = { theory: "book-open", words: "book-a", practice: "dumbbell", listening: "headphones", speaking: "messages-square" };

  function injectCss() {
    if (document.getElementById("pk-css-dash")) return;
    const css = document.createElement("style"); css.id = "pk-css-dash";
    css.textContent = ".dash-hero{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:stretch}.dash-row2{grid-template-columns:minmax(0,2fr) minmax(0,1fr)}@media (max-width:900px){.dash-hero,.dash-row2{grid-template-columns:1fr}.hide-sm{display:none}}";
    document.head.appendChild(css);
  }

  function teacherView(el, me) {
    const students = PK.users().filter((u) => u.role === "student");
    const today = PK.today();
    let active = 0, accSum = 0, accN = 0, exams = 0;
    const rows = students.map((s) => {
      const p = PK.progressOf(s.id);
      const days = Object.keys(p.days).sort();
      const last = days[days.length - 1];
      if (last === today) active++;
      const acc = PK.accuracy(p); if (acc) { accSum += acc; accN++; }
      exams += p.exams.filter((e) => e.passed).length;
      return { s, p, last, acc };
    });
    const g = me.group || "ШТҚ-222";
    el.innerHTML = `
      <div class="page-head"><div><h1>${PK.esc(PK.t("dash.t.title"))} <span class="hl">${PK.esc(g)}</span></h1><p>${PK.esc(PK.t("dash.t.sub"))} · ${PK.esc(PK.UNI.short)}</p></div>
        <div class="actions"><a class="btn btn-primary" href="#/teacher">${PK.icon("users-round")}${PK.esc(PK.t("dash.t.open"))}</a></div></div>
      <div class="grid g4">
        <div class="card stat"><div class="label">${PK.esc(PK.t("dash.t.students"))}</div><div class="value">${students.length}</div></div>
        <div class="card stat"><div class="label">${PK.esc(PK.t("dash.t.active"))}</div><div class="value">${active}</div></div>
        <div class="card stat"><div class="label">${PK.esc(PK.t("dash.t.acc"))}</div><div class="value">${accN ? Math.round(accSum / accN) : 0}%</div></div>
        <div class="card stat"><div class="label">${PK.esc(PK.t("dash.t.exams"))}</div><div class="value">${exams}</div></div>
      </div>
      <div class="card mt16"><div class="card-head"><h2>${PK.esc(PK.t("dash.t.list"))}</h2></div>
        <div class="list">${rows.map(({ s, p, last, acc }) => `
          <div class="list-row">${PK.avatar(s)}<div class="grow"><div style="font-weight:600">${PK.esc(s.name)}${s.founder ? ` <span class="badge pink">${PK.esc(PK.t("foot.founder"))}</span>` : ""}</div><div class="tiny muted">${PK.esc(PK.t("dash.t.lastActive"))}: ${last ? PK.esc(PK.fmtDate(last)) : PK.esc(PK.t("dash.t.never"))} · ${PK.fmtNum(p.xp)} XP</div></div>
          <div style="width:140px" class="hide-sm">${PK.bar(acc)}<div class="tiny muted mt8 num">${acc}%</div></div><span class="lvl">${PK.esc(s.level)}</span></div>`).join("")}
        </div></div>`;
  }

  PK.page("dashboard", {
    render(el) {
      injectCss();
      const me = PK.me();
      if (me.role === "teacher") return teacherView(el, me);
      const p = PK.P();
      const lvl = PK.level(me.level);
      const all = PK.lessonsAll ? PK.lessonsAll() : [];
      const mine = all.filter((l) => l.level === me.level);
      const next = mine.find((l) => !p.lessons[l.id]) || all.find((l) => !p.lessons[l.id] && PK.canLevel(l.level));
      const recommended = mine.filter((l) => !p.lessons[l.id]).slice(0, 4);
      const levelDone = mine.length ? Math.round((mine.filter((l) => p.lessons[l.id]).length / mine.length) * 100) : 0;
      const overall = PK.overallPct(p);
      const learned = PK.learnedCount(p);
      const lessonsDone = Object.keys(p.lessons).length;
      const tasks7 = Array.from({ length: 7 }, (_, i) => p.days[PK.dayKey(PK.addDays(-i))] || {}).reduce((s, d) => s + (d.tasks || 0), 0);
      const todayMin = PK.todayMinutes();
      const goal = p.goal || 15;
      const days14 = Array.from({ length: 14 }, (_, i) => PK.addDays(-(13 - i)));
      const labels = days14.map((d) => d.getDate() + "." + String(d.getMonth() + 1).padStart(2, "0"));
      const xpSeries = days14.map((d) => (p.days[PK.dayKey(d)] || {}).xp || 0);
      const seed = parseInt(PK.today().replace(/-/g, ""), 10) % 100000 + me.id.length;
      const pool = PK.wordsBy(me.level).length >= 3 ? PK.wordsBy(me.level) : (PK.words || []);
      const wod = seededPick(pool, 3, seed);
      const due = PK.srs.due();
      const dueWords = due.map((k) => PK.findWord(k)).filter(Boolean).slice(0, 5);
      const achs = PK.ACHIEVEMENTS.filter((a) => p.achievements[a.id]).sort((a, b) => (p.achievements[b.id] > p.achievements[a.id] ? 1 : -1)).slice(0, 3);
      const exams = p.exams.slice(-4).reverse();
      const plan = (PK.PLANS.find((x) => x.id === me.plan) || PK.PLANS[0]).name;

      el.innerHTML = `
      <div class="grid dash-hero">
        <div class="card pad-lg" style="display:flex;flex-direction:column;justify-content:space-between;gap:20px">
          <div class="row nowrap">${PK.avatar(me, "lg")}<div class="grow"><div class="small soft-text">${PK.esc(PK.t("dash.hello"))}</div><h1 style="margin-top:2px">${PK.esc(me.name.split(" ")[0])} · <span class="hl">${PK.esc(me.level)}</span> ${PK.esc(lvl.name)}</h1></div></div>
          <div class="row nowrap" style="gap:20px">
            ${PK.ring(overall, 112, overall + "%", PK.t("dash.overall"))}
            <div class="grow stack" style="gap:8px">
              <div class="row between small"><span class="soft-text">${PK.esc(PK.t("dash.level"))} ${PK.esc(me.level)}</span><span class="num" style="font-weight:600">${levelDone}%</span></div>
              ${PK.bar(levelDone)}
              ${next ? `<div class="small soft-text mt8">${PK.esc(PK.t("dash.nextUp"))}: <b style="color:var(--ink)">${PK.esc(lessonTitle(next))}</b></div>` : `<div class="small soft-text mt8">${PK.esc(PK.t("dash.allDone"))}</div>`}
            </div>
          </div>
          <div class="row"><a class="btn btn-primary btn-lg" href="${next ? "#/lesson/" + encodeURIComponent(next.id) : "#/exams"}">${PK.esc(PK.t("dash.continue"))}${PK.icon("arrow-right")}</a><a class="btn btn-ghost" href="#/levels">${PK.icon("layers")}${PK.esc(PK.t("nav.levels"))}</a></div>
        </div>
        <div class="idcard">
          <div class="top"><img src="assets/logo-mark.svg" alt=""/><span>Pinklish Academy · ${PK.esc(PK.t("nav.student"))}</span></div>
          <div><div class="name">${PK.esc(me.name)}</div><div class="tiny" style="opacity:.85">${PK.esc(me.group || "")} · ${PK.esc(PK.UNI.short)}</div></div>
          <div class="meta"><div><span>${PK.esc(PK.t("dash.level"))}</span><b>${PK.esc(me.level)}</b></div><div><span>XP</span><b>${PK.fmtNum(p.xp)}</b></div><div><span>${PK.esc(PK.t("dash.streak"))}</span><b>${p.streak || 0}</b></div><div><span>${PK.esc(PK.t("dash.plan"))}</span><b>${PK.esc(plan)}</b></div></div>
        </div>
      </div>

      ${!p.diagnostic ? `<div class="callout mt16">${PK.icon("compass")}<div class="grow"><b style="color:var(--ink)">${PK.esc(PK.t("dash.diag"))}</b><div>${PK.esc(PK.t("dash.diagText"))}</div></div><a class="btn btn-soft btn-sm" href="#/diagnostic">${PK.esc(PK.t("dash.diagBtn"))}</a></div>` : ""}

      <div class="grid g4 mt16">
        <div class="card stat"><div class="label">${PK.esc(PK.t("dash.words"))}</div><div class="value">${PK.fmtNum(learned)}</div><div class="delta">${PK.esc(PK.t("dict.saved"))}: ${p.myWords.length}</div></div>
        <div class="card stat"><div class="label">${PK.esc(PK.t("dash.lessons"))}</div><div class="value">${lessonsDone}</div><div class="delta">${PK.esc(PK.t("ui.of"))} ${all.length || "—"}</div></div>
        <div class="card stat"><div class="label">${PK.esc(PK.t("dash.tasks"))}</div><div class="value">${PK.fmtNum(p.tasks)}</div><div class="delta">${PK.esc(PK.t("dash.vsWeek", { n: tasks7 }))}</div></div>
        <div class="card stat"><div class="label">${PK.esc(PK.t("dash.streak"))}</div><div class="value">${p.streak || 0}</div><div class="delta">${PK.esc(PK.motivation())}</div></div>
      </div>

      <div class="grid dash-row2 mt16">
        <div class="card"><div class="card-head"><h2>${PK.esc(PK.t("dash.activity"))}</h2><span class="small muted num">${PK.fmtNum(xpSeries.reduce((a, b) => a + b, 0))} XP</span></div>${PK.lineChart(labels, [{ values: xpSeries, color: "var(--pink-700)" }], { h: 190 })}</div>
        <div class="card" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center">
          <h2>${PK.esc(PK.t("dash.goal"))}</h2>
          ${PK.ring(Math.min(100, (todayMin / goal) * 100), 132, todayMin + " " + PK.t("ui.minutes"), PK.t("dash.goalOf", { b: goal }), "var(--pink-500)")}
          <div class="chips" style="justify-content:center">${[10, 15, 30, 60].map((g) => `<button class="chip ${g === goal ? "on" : ""}" data-goal="${g}">${g} ${PK.esc(PK.t("ui.minutes"))}</button>`).join("")}</div>
          ${todayMin >= goal ? `<span class="badge ok">${PK.esc(PK.t("dash.goalDone"))}</span>` : ""}
        </div>
      </div>

      <div class="grid g3 mt16">
        <div class="card"><div class="card-head"><h2>${PK.esc(PK.t("dash.wod"))}</h2><a class="small" href="#/dictionary">${PK.esc(PK.t("nav.dictionary"))}</a></div>
          <div class="list">${wod.map((w) => `<div class="list-row"><div class="grow" style="cursor:pointer" data-word="${PK.attr(PK.wordKey(w))}"><div class="word-en">${PK.esc(w.en)}</div><div class="ipa">${PK.esc(w.ipa)} · ${PK.esc(PK.T({ ru: w.ru, kk: w.kk }))}</div></div>${PK.sayBtn(w.en)}</div>`).join("") || `<p class="muted small">—</p>`}</div></div>
        <div class="card"><div class="card-head"><h2>${PK.esc(PK.t("dash.review"))}</h2>${due.length ? `<span class="badge pink num">${due.length}</span>` : ""}</div>
          ${dueWords.length ? `<div class="list">${dueWords.map((w) => `<div class="list-row"><div class="grow"><b>${PK.esc(w.en)}</b><div class="tiny muted">${PK.esc(PK.T({ ru: w.ru, kk: w.kk }))}</div></div>${PK.sayBtn(w.en)}</div>`).join("")}</div><a class="btn btn-soft btn-block mt12" href="#/flashcards/due">${PK.esc(PK.t("dash.reviewGo", { n: due.length }))}</a>` : `<p class="small soft-text">${PK.esc(PK.t("dash.reviewEmpty"))}</p>`}
        </div>
        <div class="card"><div class="card-head"><h2>${PK.esc(PK.t("dash.recommended"))}</h2></div>
          <div class="list">${recommended.map((l) => `<a class="list-row" href="#/lesson/${encodeURIComponent(l.id)}" style="color:inherit;text-decoration:none"><span class="ic-box">${PK.icon(KIND_ICON[l.kind] || "book-open")}</span><div class="grow"><div style="font-weight:600">${PK.esc(PK.L(l.topic.title))}</div><div class="tiny muted">${PK.esc(kindName(l))}</div></div>${PK.icon("chevron-right", "muted")}</a>`).join("") || `<p class="small soft-text">${PK.esc(PK.t("dash.allDone"))}</p>`}</div>
        </div>
      </div>

      <div class="grid g2 mt16">
        <div class="card"><div class="card-head"><h2>${PK.esc(PK.t("dash.exams"))}</h2><a class="small" href="#/exams">${PK.esc(PK.t("nav.exams"))}</a></div>
          ${exams.length ? `<div class="list">${exams.map((e) => `<div class="list-row"><span class="lvl">${PK.esc(e.level)}</span><div class="grow"><div style="font-weight:600" class="num">${e.score}%</div><div class="tiny muted">${PK.esc(PK.fmtDate(e.date))}</div></div><span class="badge ${e.passed ? "ok" : "bad"}">${PK.esc(e.passed ? PK.t("dash.passed") : PK.t("dash.failed"))}</span></div>`).join("")}</div>` : `<p class="small soft-text">${PK.esc(PK.t("dash.noExams"))}</p>`}
        </div>
        <div class="card"><div class="card-head"><h2>${PK.esc(PK.t("dash.ach"))}</h2><a class="small" href="#/achievements">${PK.esc(PK.t("nav.achievements"))}</a></div>
          ${achs.length ? `<div class="list">${achs.map((a) => `<div class="list-row"><span class="medal got" style="width:40px;height:40px;margin:0">${PK.icon(a.icon)}</span><div class="grow"><div style="font-weight:600">${PK.esc(a.name)}</div><div class="tiny muted">${PK.esc(PK.T(a))}</div></div></div>`).join("")}</div>` : `<p class="small soft-text">${PK.esc(PK.t("dash.noAch"))}</p>`}
        </div>
      </div>`;

      el.querySelectorAll("[data-goal]").forEach((b) => (b.onclick = () => { p.goal = +b.dataset.goal; PK.save(); PK.router.render(); }));
      el.querySelectorAll("[data-word]").forEach((b) => (b.onclick = () => PK.wordModal(b.dataset.word)));
    },
  });
})();
