/* Pinklish — page "progress": overall progress, 30-day chart, skills, levels, activity calendar, exams, daily goal. */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "prg.title1": "Мой", "prg.title2": "прогресс", "prg.sub": "Всё, чего вы добились: уроки, слова, навыки и экзамены.",
      "prg.overall": "Курс пройден", "prg.words": "Слов изучено", "prg.lessons": "Уроков", "prg.tasks": "Заданий", "prg.accuracy": "Точность", "prg.time": "Время в учёбе",
      "prg.chart": "Последние 30 дней", "prg.xp": "XP", "prg.min": "Минуты", "prg.chartTotal": "За 30 дней: {n}",
      "prg.skills": "Навыки", "prg.skillsSub": "По точности ответов", "prg.noAnswers": "нет ответов", "prg.answers": "ответов",
      "prg.strong": "Сильные стороны", "prg.weak": "Над чем поработать", "prg.needData": "Выполните задания хотя бы по двум навыкам, чтобы увидеть сравнение.",
      "prg.goal": "Цель на день", "prg.goalToday": "Сегодня {a} из {b} мин", "prg.goalDone": "Цель на сегодня выполнена", "prg.goalSaved": "Цель сохранена",
      "prg.levels": "Прогресс по уровням", "prg.lessonsDone": "уроков пройдено", "prg.examPassed": "экзамен сдан",
      "prg.heat": "Календарь активности", "prg.heatSub": "Последние 20 недель", "prg.less": "Меньше", "prg.more": "Больше", "prg.activeDays": "Активных дней: {n}",
      "prg.exams": "Результаты экзаменов", "prg.noExams": "Экзаменов пока не было.", "prg.toExams": "К экзаменам", "prg.passed": "Сдан", "prg.failed": "Не сдан", "prg.cert": "Сертификат",
      "prg.status": "Статус", "prg.hours": "ч", "prg.streak": "Серия: {n} дн.",
      "prg.sk.reading": "Чтение", "prg.sk.writing": "Письмо", "prg.sk.speaking": "Говорение", "prg.sk.listening": "Аудирование", "prg.sk.grammar": "Грамматика", "prg.sk.vocabulary": "Лексика", "prg.sk.translation": "Перевод",
    },
    kk: {
      "prg.title1": "Менің", "prg.title2": "прогресім", "prg.sub": "Барлық жетістігіңіз: сабақтар, сөздер, дағдылар және емтихандар.",
      "prg.overall": "Курс өтілді", "prg.words": "Үйренілген сөз", "prg.lessons": "Сабақ", "prg.tasks": "Тапсырма", "prg.accuracy": "Дәлдік", "prg.time": "Оқу уақыты",
      "prg.chart": "Соңғы 30 күн", "prg.xp": "XP", "prg.min": "Минут", "prg.chartTotal": "30 күнде: {n}",
      "prg.skills": "Дағдылар", "prg.skillsSub": "Жауап дәлдігі бойынша", "prg.noAnswers": "жауап жоқ", "prg.answers": "жауап",
      "prg.strong": "Күшті жақтары", "prg.weak": "Жетілдіру керек", "prg.needData": "Салыстыруды көру үшін кемінде екі дағды бойынша тапсырма орындаңыз.",
      "prg.goal": "Күндік мақсат", "prg.goalToday": "Бүгін {b} минуттың {a} минуты", "prg.goalDone": "Бүгінгі мақсат орындалды", "prg.goalSaved": "Мақсат сақталды",
      "prg.levels": "Деңгейлер бойынша прогресс", "prg.lessonsDone": "сабақ өтілді", "prg.examPassed": "емтихан тапсырылды",
      "prg.heat": "Белсенділік күнтізбесі", "prg.heatSub": "Соңғы 20 апта", "prg.less": "Аз", "prg.more": "Көп", "prg.activeDays": "Белсенді күндер: {n}",
      "prg.exams": "Емтихан нәтижелері", "prg.noExams": "Әзірге емтихан болған жоқ.", "prg.toExams": "Емтихандарға", "prg.passed": "Тапсырылды", "prg.failed": "Тапсырылмады", "prg.cert": "Сертификат",
      "prg.status": "Мәртебе", "prg.hours": "сағ", "prg.streak": "Қатарынан: {n} күн",
      "prg.sk.reading": "Оқылым", "prg.sk.writing": "Жазылым", "prg.sk.speaking": "Айтылым", "prg.sk.listening": "Тыңдалым", "prg.sk.grammar": "Грамматика", "prg.sk.vocabulary": "Лексика", "prg.sk.translation": "Аударма",
    },
    en: {
      "prg.title1": "My", "prg.title2": "progress", "prg.sub": "Everything you have achieved: lessons, words, skills and exams.",
      "prg.overall": "Course completed", "prg.words": "Words learned", "prg.lessons": "Lessons", "prg.tasks": "Tasks", "prg.accuracy": "Accuracy", "prg.time": "Study time",
      "prg.chart": "Last 30 days", "prg.xp": "XP", "prg.min": "Minutes", "prg.chartTotal": "30-day total: {n}",
      "prg.skills": "Skills", "prg.skillsSub": "By answer accuracy", "prg.noAnswers": "no answers", "prg.answers": "answers",
      "prg.strong": "Strengths", "prg.weak": "To work on", "prg.needData": "Practise at least two skills to see a comparison.",
      "prg.goal": "Daily goal", "prg.goalToday": "Today {a} of {b} min", "prg.goalDone": "Today's goal is done", "prg.goalSaved": "Goal saved",
      "prg.levels": "Progress by level", "prg.lessonsDone": "lessons done", "prg.examPassed": "exam passed",
      "prg.heat": "Activity calendar", "prg.heatSub": "Last 20 weeks", "prg.less": "Less", "prg.more": "More", "prg.activeDays": "Active days: {n}",
      "prg.exams": "Exam results", "prg.noExams": "No exams yet.", "prg.toExams": "Go to exams", "prg.passed": "Passed", "prg.failed": "Not passed", "prg.cert": "Certificate",
      "prg.status": "Status", "prg.hours": "h", "prg.streak": "Streak: {n} days",
      "prg.sk.reading": "Reading", "prg.sk.writing": "Writing", "prg.sk.speaking": "Speaking", "prg.sk.listening": "Listening", "prg.sk.grammar": "Grammar", "prg.sk.vocabulary": "Vocabulary", "prg.sk.translation": "Translation",
    },
  });

  const t = (k, v) => PK.esc(PK.t(k, v));
  const SKILLS = PK.SKILLS || ["reading", "writing", "speaking", "listening", "grammar", "vocabulary", "translation"];
  const GOALS = [10, 15, 30, 60];

  function lessonLevel(l) {
    if (!l) return null;
    if (typeof l === "string") return l.slice(0, 2);
    return l.level || (l.topic && l.topic.level) || String(l.id || "").slice(0, 2);
  }
  function lessonTotals() {
    const tot = {};
    PK.LEVEL_IDS.forEach((id) => (tot[id] = 0));
    let all = null;
    try { all = typeof PK.lessonsAll === "function" ? PK.lessonsAll() : null; } catch (e) { all = null; }
    if (Array.isArray(all) && all.length) all.forEach((l) => { const lv = lessonLevel(l); if (lv in tot) tot[lv]++; });
    else (PK.topics || []).forEach((tp) => { if (tp && tp.level in tot) tot[tp.level] += 5; });
    return tot;
  }
  function fmtTime(min) {
    const h = Math.floor(min / 60), m = min % 60;
    return h ? `${h} ${PK.t("prg.hours")} ${m} ${PK.t("ui.minutes")}` : `${m} ${PK.t("ui.minutes")}`;
  }
  function last30() {
    const out = [];
    for (let i = 29; i >= 0; i--) { const d = PK.addDays(-i); out.push({ key: PK.dayKey(d), label: d.getDate() + "." + String(d.getMonth() + 1).padStart(2, "0") }); }
    return out;
  }

  function chartHTML(p, mode) {
    const days = last30();
    const vals = days.map((d) => { const r = p.days[d.key] || {}; return Math.round(mode === "xp" ? r.xp || 0 : r.min || 0); });
    const total = vals.reduce((a, b) => a + b, 0);
    return `${PK.lineChart(days.map((d) => d.label), [{ values: vals, color: "var(--pink-700)" }], { w: 720, h: 220 })}
      <p class="small muted mt8 num">${t("prg.chartTotal", { n: PK.fmtNum(total) + " " + (mode === "xp" ? "XP" : PK.t("ui.minutes")) })}</p>`;
  }

  function goalHTML(p) {
    const goal = p.goal || 15; const today = PK.todayMinutes();
    const pct = Math.round((today / goal) * 100);
    return `<div class="row nowrap" style="gap:16px">${PK.ring(Math.min(100, pct), 96, Math.min(100, pct) + "%")}
      <div class="grow"><div class="small soft-text num">${t("prg.goalToday", { a: today, b: goal })}</div>
      ${today >= goal ? `<div class="small mt8" style="color:var(--ok);font-weight:600">${t("prg.goalDone")}</div>` : ""}
      <div class="chips mt12" role="group" aria-label="${PK.attr(PK.t("prg.goal"))}">${GOALS.map((g) => `<button class="chip ${g === goal ? "on" : ""}" data-goal="${g}">${g} ${t("ui.minutes")}</button>`).join("")}</div></div></div>`;
  }

  function heatHTML(p) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const dow = (today.getDay() + 6) % 7; // Monday = 0
    const start = PK.addDays(-(19 * 7 + dow), today);
    let cells = ""; let active = 0;
    for (let i = 0; i < 20 * 7; i++) {
      const d = PK.addDays(i, start);
      if (d > today) { cells += `<i style="visibility:hidden"></i>`; continue; }
      const k = PK.dayKey(d); const r = p.days[k] || {}; const min = r.min || 0; const any = min > 0 || (r.xp || 0) > 0 || (r.tasks || 0) > 0;
      if (any) active++;
      const lv = !any ? "" : min < 10 ? "l1" : min < 20 ? "l2" : min < 40 ? "l3" : "l4";
      cells += `<i class="${lv}" title="${PK.attr(PK.fmtDate(d.toISOString()) + " · " + min + " " + PK.t("ui.minutes") + " · " + (r.xp || 0) + " XP")}"></i>`;
    }
    return `<div class="heat" role="img" aria-label="${PK.attr(PK.t("prg.heat"))}">${cells}</div>
      <div class="row between mt12 tiny muted"><span class="num">${t("prg.activeDays", { n: active })}</span>
      <span class="row" style="gap:4px">${t("prg.less")} <span class="heat" style="grid-template-rows:12px;display:inline-grid"><i></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i></span> ${t("prg.more")}</span></div>`;
  }

  PK.page("progress", {
    render(el) {
      const p = PK.P();
      let mode = "xp";
      const overall = PK.overallPct(p);
      const learned = PK.learnedCount(p);
      const lessonsDone = Object.keys(p.lessons || {}).length;
      const acc = PK.accuracy(p);
      const minutes = PK.totalMinutes(p);

      // skills ranked
      const sk = SKILLS.map((s) => { const st = p.stats[s] || { ok: 0, total: 0 }; return { s, pct: PK.skillPct(p, s), total: st.total || 0, xp: (p.skillXp || {})[s] || 0 }; });
      const ranked = sk.slice().sort((a, b) => (b.total ? 1 : 0) - (a.total ? 1 : 0) || b.pct - a.pct || b.xp - a.xp);
      const withData = ranked.filter((x) => x.total > 0);
      const skillsList = ranked.map((x, i) => `<div class="list-row" style="min-height:0;padding:10px 0">
        <span class="tiny muted num" style="width:16px">${i + 1}</span>
        <div class="grow"><div class="row between small"><b>${t("prg.sk." + x.s)}</b><span class="num soft-text">${x.total ? x.pct + "%" : t("prg.noAnswers")} · ${PK.fmtNum(x.xp)} XP</span></div>
        <div class="mt8">${PK.bar(x.total ? x.pct : 0, "thin")}</div></div></div>`).join("");

      let sw = `<p class="small muted">${t("prg.needData")}</p>`;
      if (withData.length >= 2) {
        const k = Math.min(2, Math.floor(withData.length / 2));
        const top = withData.slice(0, k), bottom = withData.slice(-k).reverse();
        const item = (x, ok) => `<div class="row nowrap small" style="gap:8px">${PK.icon(ok ? "trending-up" : "target")}<span class="grow">${t("prg.sk." + x.s)}</span><b class="num">${x.pct}%</b></div>`;
        sw = `<div class="grid g2" style="gap:16px"><div class="stack" style="gap:8px"><div class="tiny muted">${t("prg.strong")}</div>${top.map((x) => item(x, true)).join("")}</div>
          <div class="stack" style="gap:8px"><div class="tiny muted">${t("prg.weak")}</div>${bottom.length ? bottom.map((x) => item(x, false)).join("") : "<span class='small muted'>—</span>"}</div></div>`;
      }

      // levels
      const totals = lessonTotals();
      const levelsHTML = PK.LEVEL_IDS.map((lid) => {
        const done = Object.keys(p.lessons || {}).filter((k) => k.indexOf(lid) === 0).length;
        const tot = totals[lid] || 0;
        const passed = p.exams.some((e) => e.level === lid && e.passed);
        const pct = tot ? Math.round((done / tot) * 100) : passed ? 100 : 0;
        return `<div class="row nowrap" style="gap:12px"><span class="lvl">${lid}</span><div class="grow">${PK.bar(pct, "thin")}</div>
          <span class="tiny soft-text num" style="min-width:120px;text-align:right">${done}${tot ? " / " + tot : ""} ${t("prg.lessonsDone")}${passed ? " · " + PK.icon("circle-check", "") : ""}</span></div>`;
      }).join("");

      // exams table
      const exams = (p.exams || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
      const examsHTML = exams.length ? `<div class="table-wrap"><table class="table"><thead><tr><th>${t("ui.level")}</th><th>${t("ui.score")}</th><th>${t("ui.date")}</th><th>${t("prg.status")}</th><th></th></tr></thead><tbody>
        ${exams.map((e) => `<tr><td><span class="lvl">${PK.esc(e.level)}</span></td><td class="num"><b>${Math.round(e.score || 0)}%</b></td><td class="num">${PK.esc(PK.fmtDate(e.date))}</td>
          <td>${e.passed ? `<span class="badge ok">${t("prg.passed")}</span>` : `<span class="badge bad">${t("prg.failed")}</span>`}</td>
          <td>${e.passed ? `<a class="btn btn-ghost btn-sm" href="#/certificate/${encodeURIComponent(e.level)}">${PK.icon("award")}${t("prg.cert")}</a>` : ""}</td></tr>`).join("")}
        </tbody></table></div>` : `<div class="row between"><p class="small muted" style="margin:0">${t("prg.noExams")}</p><a class="btn btn-sm" href="#/exams">${t("prg.toExams")}${PK.icon("arrow-right")}</a></div>`;

      const stat = (label, value) => `<div class="stat"><div class="label">${PK.esc(label)}</div><div class="value" style="font-size:22px">${value}</div></div>`;

      el.innerHTML = `
        <div class="page-head"><div><h1>${t("prg.title1")} <span class="hl">${t("prg.title2")}</span></h1><p>${t("prg.sub")}</p></div>
          <div class="actions"><span class="badge pink">${PK.icon("flame")}${t("prg.streak", { n: p.streak || 0 })}</span></div></div>

        <div class="card pad-lg">
          <div class="row" style="gap:24px;align-items:center">
            <div class="row nowrap" style="gap:16px">${PK.ring(overall, 112)}<div><div class="small soft-text">${t("prg.overall")}</div><div class="tiny muted mt8 num">${PK.fmtNum(p.xp)} XP</div></div></div>
            <div class="grow grid gauto-sm" style="gap:16px;min-width:min(100%,280px)">
              ${stat(PK.t("prg.words"), PK.fmtNum(learned))}${stat(PK.t("prg.lessons"), PK.fmtNum(lessonsDone))}${stat(PK.t("prg.tasks"), PK.fmtNum(p.tasks))}
              ${stat(PK.t("prg.accuracy"), acc + "%")}${stat(PK.t("prg.time"), PK.esc(fmtTime(minutes)))}
            </div>
          </div>
        </div>

        <div class="card pad-lg mt16">
          <div class="card-head"><h2>${t("prg.chart")}</h2>
            <div class="chips" role="group"><button class="chip on" data-mode="xp">${t("prg.xp")}</button><button class="chip" data-mode="min">${t("prg.min")}</button></div></div>
          <div data-chart>${chartHTML(p, mode)}</div>
        </div>

        <div class="grid g2 mt16">
          <div class="card"><div class="card-head"><h3>${t("prg.skills")}</h3><span class="tiny muted">${t("prg.skillsSub")}</span></div><div class="list">${skillsList}</div></div>
          <div class="stack" style="gap:16px">
            <div class="card"><div class="card-head"><h3>${t("prg.goal")}</h3></div><div data-goalbox>${goalHTML(p)}</div></div>
            <div class="card"><div class="card-head"><h3>${t("prg.strong")} · ${t("prg.weak").toLowerCase()}</h3></div>${sw}</div>
          </div>
        </div>

        <div class="grid g2 mt16">
          <div class="card"><div class="card-head"><h3>${t("prg.levels")}</h3></div><div class="stack">${levelsHTML}</div></div>
          <div class="card"><div class="card-head"><h3>${t("prg.heat")}</h3><span class="tiny muted">${t("prg.heatSub")}</span></div>${heatHTML(p)}</div>
        </div>

        <div class="card mt16"><div class="card-head"><h3>${t("prg.exams")}</h3></div>${examsHTML}</div>`;

      el.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => {
        mode = b.dataset.mode;
        el.querySelectorAll("[data-mode]").forEach((x) => x.classList.toggle("on", x === b));
        el.querySelector("[data-chart]").innerHTML = chartHTML(PK.P(), mode);
      }));
      const goalBox = el.querySelector("[data-goalbox]");
      goalBox.addEventListener("click", (e) => {
        const b = e.target.closest("[data-goal]"); if (!b) return;
        const pp = PK.P(); pp.goal = +b.dataset.goal; PK.save();
        goalBox.innerHTML = goalHTML(pp); PK.icons(goalBox);
        PK.toast(PK.t("prg.goalSaved"), "target");
      });
    },
  });
})();
