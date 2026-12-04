/* Pinklish — page "teacher" (teacher room): group stats, students table, student management. */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "tch.title1": "Кабинет", "tch.title2": "учителя", "tch.sub": "Группа, успеваемость студенток и управление аккаунтами.",
      "tch.group": "Группа", "tch.teacher": "Преподаватель", "tch.students": "Студенток", "tch.avgAcc": "Средняя точность", "tch.activeToday": "Активны сегодня", "tch.examsPassed": "Экзаменов сдано",
      "tch.add": "Добавить студента", "tch.csv": "Экспорт CSV", "tch.allGroups": "Все группы", "tch.search": "Поиск по имени или логину",
      "tch.name": "Имя", "tch.login": "Логин", "tch.password": "Пароль", "tch.level": "Уровень", "tch.plan": "Тариф", "tch.xp": "XP", "tch.acc": "Точность", "tch.last": "Активность",
      "tch.lessons": "Уроки", "tch.words": "Слова", "tch.diag": "Диагностика", "tch.actions": "Действия", "tch.showPw": "Показать пароли", "tch.hidePw": "Скрыть пароли",
      "tch.details": "Подробнее", "tch.edit": "Изменить", "tch.delete": "Удалить", "tch.empty": "Студенток не найдено.", "tch.never": "нет",
      "tch.skills": "Навыки", "tch.exams": "Экзамены", "tch.noExams": "Экзаменов нет", "tch.mistakes": "Ошибки", "tch.mistakesVal": "{a} открытых · {b} исправлено", "tch.last14": "Минуты за 14 дней",
      "tch.editTitle": "Студентка: {n}", "tch.newPw": "Новый пароль", "tch.newPwHint": "Оставьте пустым, чтобы не менять", "tch.gen": "Сгенерировать", "tch.saved": "Изменения сохранены",
      "tch.delTitle": "Удалить студентку", "tch.delText": "Аккаунт {n} и весь её прогресс будут удалены без возможности восстановления.", "tch.deleted": "Студентка удалена",
      "tch.addTitle": "Новая студентка", "tch.create": "Создать аккаунт", "tch.created": "Аккаунт создан", "tch.credTitle": "Данные для входа",
      "tch.credText": "Передайте студентке логин и пароль. Их также видно в таблице (это демо).", "tch.copyCred": "Копировать данные", "tch.errName": "Введите имя",
      "tch.errLogin": "Логин: 3–32 символа, латиница, цифры, точка, дефис или подчёркивание", "tch.errPw": "Пароль — минимум 6 символов", "tch.cert": "Сертификат", "tch.diagNone": "—",
      "tch.planFree": "Free", "tch.planPlus": "Plus", "tch.planPremium": "Premium",
    },
    kk: {
      "tch.title1": "Мұғалім", "tch.title2": "кабинеті", "tch.sub": "Топ, студенттердің үлгерімі және аккаунттарды басқару.",
      "tch.group": "Топ", "tch.teacher": "Оқытушы", "tch.students": "Студенттер", "tch.avgAcc": "Орташа дәлдік", "tch.activeToday": "Бүгін белсенді", "tch.examsPassed": "Тапсырылған емтихан",
      "tch.add": "Студент қосу", "tch.csv": "CSV экспорттау", "tch.allGroups": "Барлық топтар", "tch.search": "Аты немесе логин бойынша іздеу",
      "tch.name": "Аты", "tch.login": "Логин", "tch.password": "Құпиясөз", "tch.level": "Деңгей", "tch.plan": "Тариф", "tch.xp": "XP", "tch.acc": "Дәлдік", "tch.last": "Белсенділік",
      "tch.lessons": "Сабақтар", "tch.words": "Сөздер", "tch.diag": "Диагностика", "tch.actions": "Әрекеттер", "tch.showPw": "Құпиясөздерді көрсету", "tch.hidePw": "Құпиясөздерді жасыру",
      "tch.details": "Толығырақ", "tch.edit": "Өзгерту", "tch.delete": "Жою", "tch.empty": "Студент табылмады.", "tch.never": "жоқ",
      "tch.skills": "Дағдылар", "tch.exams": "Емтихандар", "tch.noExams": "Емтихан жоқ", "tch.mistakes": "Қателер", "tch.mistakesVal": "{a} ашық · {b} түзетілді", "tch.last14": "14 күндегі минуттар",
      "tch.editTitle": "Студент: {n}", "tch.newPw": "Жаңа құпиясөз", "tch.newPwHint": "Өзгертпеу үшін бос қалдырыңыз", "tch.gen": "Генерациялау", "tch.saved": "Өзгерістер сақталды",
      "tch.delTitle": "Студентті жою", "tch.delText": "{n} аккаунты және оның бүкіл прогресі қалпына келтіру мүмкіндігінсіз өшіріледі.", "tch.deleted": "Студент жойылды",
      "tch.addTitle": "Жаңа студент", "tch.create": "Аккаунт құру", "tch.created": "Аккаунт құрылды", "tch.credTitle": "Кіру деректері",
      "tch.credText": "Студентке логин мен құпиясөзді беріңіз. Олар кестеде де көрінеді (бұл демо).", "tch.copyCred": "Деректерді көшіру", "tch.errName": "Атын енгізіңіз",
      "tch.errLogin": "Логин: 3–32 таңба, латын әріптері, сандар, нүкте, сызықша немесе астыңғы сызық", "tch.errPw": "Құпиясөз — кемінде 6 таңба", "tch.cert": "Сертификат", "tch.diagNone": "—",
      "tch.planFree": "Free", "tch.planPlus": "Plus", "tch.planPremium": "Premium",
    },
    en: {
      "tch.title1": "Teacher", "tch.title2": "room", "tch.sub": "Your group, student performance and account management.",
      "tch.group": "Group", "tch.teacher": "Teacher", "tch.students": "Students", "tch.avgAcc": "Average accuracy", "tch.activeToday": "Active today", "tch.examsPassed": "Exams passed",
      "tch.add": "Add student", "tch.csv": "Export CSV", "tch.allGroups": "All groups", "tch.search": "Search by name or login",
      "tch.name": "Name", "tch.login": "Login", "tch.password": "Password", "tch.level": "Level", "tch.plan": "Plan", "tch.xp": "XP", "tch.acc": "Accuracy", "tch.last": "Last active",
      "tch.lessons": "Lessons", "tch.words": "Words", "tch.diag": "Placement", "tch.actions": "Actions", "tch.showPw": "Show passwords", "tch.hidePw": "Hide passwords",
      "tch.details": "Details", "tch.edit": "Edit", "tch.delete": "Delete", "tch.empty": "No students found.", "tch.never": "never",
      "tch.skills": "Skills", "tch.exams": "Exams", "tch.noExams": "No exams", "tch.mistakes": "Mistakes", "tch.mistakesVal": "{a} open · {b} fixed", "tch.last14": "Minutes, last 14 days",
      "tch.editTitle": "Student: {n}", "tch.newPw": "New password", "tch.newPwHint": "Leave empty to keep the current one", "tch.gen": "Generate", "tch.saved": "Changes saved",
      "tch.delTitle": "Delete student", "tch.delText": "The account {n} and all her progress will be deleted permanently.", "tch.deleted": "Student deleted",
      "tch.addTitle": "New student", "tch.create": "Create account", "tch.created": "Account created", "tch.credTitle": "Sign-in details",
      "tch.credText": "Give the student her login and password. They are also visible in the table (this is a demo).", "tch.copyCred": "Copy details", "tch.errName": "Enter a name",
      "tch.errLogin": "Login: 3–32 characters, Latin letters, digits, dot, hyphen or underscore", "tch.errPw": "Password: at least 6 characters", "tch.cert": "Certificate", "tch.diagNone": "—",
      "tch.planFree": "Free", "tch.planPlus": "Plus", "tch.planPremium": "Premium",
    },
  });

  const t = (k, v) => PK.esc(PK.t(k, v));
  const SKILLS = PK.SKILLS || ["reading", "writing", "speaking", "listening", "grammar", "vocabulary", "translation"];
  const SKILL_NAME = {
    ru: { reading: "Чтение", writing: "Письмо", speaking: "Говорение", listening: "Аудирование", grammar: "Грамматика", vocabulary: "Лексика", translation: "Перевод" },
    kk: { reading: "Оқылым", writing: "Жазылым", speaking: "Айтылым", listening: "Тыңдалым", grammar: "Грамматика", vocabulary: "Лексика", translation: "Аударма" },
    en: { reading: "Reading", writing: "Writing", speaking: "Speaking", listening: "Listening", grammar: "Grammar", vocabulary: "Vocabulary", translation: "Translation" },
  };
  const skillName = (s) => (SKILL_NAME[PK.lang] || SKILL_NAME.ru)[s] || s;
  const planName = (id) => (PK.PLANS.find((p) => p.id === id) || PK.PLANS[0]).name;

  function genPassword() {
    const a = "abcdefghjkmnpqrstuvwxyz23456789";
    let s = ""; const buf = new Uint32Array(8);
    try { crypto.getRandomValues(buf); } catch (e) { for (let i = 0; i < 8; i++) buf[i] = Math.floor(Math.random() * 1e9); }
    for (let i = 0; i < 8; i++) s += a[buf[i] % a.length];
    return s;
  }
  function copy(text) {
    const done = () => PK.toast(PK.t("ui.copied"), "copy");
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallback());
    else fallback();
    function fallback() { const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) {} ta.remove(); }
  }
  function download(name, text, type) {
    const blob = new Blob([text], { type }); const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function lastActive(p) {
    const keys = Object.keys(p.days || {}).filter((k) => { const d = p.days[k] || {}; return (d.min || 0) + (d.xp || 0) + (d.tasks || 0) > 0; }).sort();
    return keys.length ? keys[keys.length - 1] : null;
  }
  function rowData(u) {
    const p = PK.progressOf(u.id);
    const last = lastActive(p);
    return {
      u, p, xp: p.xp || 0, acc: PK.accuracy(p), last, lessons: Object.keys(p.lessons || {}).length, words: PK.learnedCount(p),
      diag: p.diagnostic && p.diagnostic.level ? p.diagnostic.level : "", passed: (p.exams || []).filter((e) => e.passed).length, today: last === PK.today(),
    };
  }
  const levelOpts = (sel) => PK.LEVEL_IDS.map((l) => `<option value="${l}" ${l === sel ? "selected" : ""}>${l} · ${PK.esc(PK.level(l).name)}</option>`).join("");
  const planOpts = (sel) => PK.PLANS.map((p) => `<option value="${p.id}" ${p.id === sel ? "selected" : ""}>${PK.esc(p.name)}</option>`).join("");

  PK.page("teacher", {
    teacherOnly: true,
    render(el) {
      const me = PK.me();
      let group = "", query = "", showPw = false;

      const students = () => PK.users().filter((u) => u.role === "student");
      function filtered() {
        const q = PK.norm(query);
        return students().filter((u) => (!group || (u.group || "") === group) && (!q || PK.norm(u.name).includes(q) || PK.norm(u.login).includes(q)));
      }

      function statsHTML(rows) {
        const n = rows.length;
        const withAns = rows.filter((r) => Object.values(r.p.stats || {}).some((s) => s.total > 0));
        const avg = withAns.length ? Math.round(withAns.reduce((s, r) => s + r.acc, 0) / withAns.length) : 0;
        const stat = (label, val) => `<div class="card"><div class="stat"><div class="label">${PK.esc(label)}</div><div class="value">${val}</div></div></div>`;
        return `<div class="grid g4">${stat(PK.t("tch.students"), n)}${stat(PK.t("tch.avgAcc"), withAns.length ? avg + "%" : "—")}${stat(PK.t("tch.activeToday"), rows.filter((r) => r.today).length)}${stat(PK.t("tch.examsPassed"), rows.reduce((s, r) => s + r.passed, 0))}</div>`;
      }

      function tableHTML(rows) {
        if (!rows.length) return `<div class="empty">${PK.icon("users-round")}<p>${t("tch.empty")}</p></div>`;
        return `<div class="table-wrap"><table class="table"><thead><tr>
          <th>${t("tch.name")}</th><th>${t("tch.login")}</th><th>${t("tch.password")}</th><th>${t("tch.level")}</th><th>${t("tch.plan")}</th><th>${t("tch.xp")}</th><th>${t("tch.acc")}</th>
          <th>${t("tch.last")}</th><th>${t("tch.lessons")}</th><th>${t("tch.words")}</th><th>${t("tch.diag")}</th><th>${t("tch.actions")}</th></tr></thead><tbody>
          ${rows.map((r) => `<tr>
            <td><div class="row nowrap" style="gap:10px">${PK.avatar(r.u)}<div><b style="white-space:nowrap">${PK.esc(r.u.name)}</b><div class="tiny muted">${PK.esc(r.u.group || "")}</div></div></div></td>
            <td class="mono">${PK.esc(r.u.login)}</td>
            <td class="mono">${showPw ? PK.esc(r.u.password) : "••••••"}</td>
            <td><span class="lvl">${PK.esc(r.u.level)}</span></td>
            <td><span class="badge ${r.u.plan === "premium" ? "lav" : r.u.plan === "plus" ? "pink" : ""}">${PK.esc(planName(r.u.plan))}</span></td>
            <td class="num">${PK.fmtNum(r.xp)}</td>
            <td class="num">${Object.values(r.p.stats || {}).some((s) => s.total > 0) ? r.acc + "%" : "—"}</td>
            <td class="num" style="white-space:nowrap">${r.last ? PK.esc(PK.fmtDate(r.last + "T12:00:00")) : `<span class="muted">${t("tch.never")}</span>`}</td>
            <td class="num">${r.lessons}</td><td class="num">${PK.fmtNum(r.words)}</td>
            <td>${r.diag ? `<span class="lvl">${PK.esc(r.diag)}</span>` : t("tch.diagNone")}</td>
            <td><div class="row nowrap" style="gap:4px">
              <button class="btn btn-ghost btn-sm btn-icon" data-details="${PK.attr(r.u.id)}" title="${PK.attr(PK.t("tch.details"))}" aria-label="${PK.attr(PK.t("tch.details"))}">${PK.icon("eye")}</button>
              <button class="btn btn-ghost btn-sm btn-icon" data-edit="${PK.attr(r.u.id)}" title="${PK.attr(PK.t("tch.edit"))}" aria-label="${PK.attr(PK.t("tch.edit"))}">${PK.icon("square-pen")}</button>
              <button class="btn btn-ghost btn-sm btn-icon btn-danger" data-del="${PK.attr(r.u.id)}" title="${PK.attr(PK.t("tch.delete"))}" aria-label="${PK.attr(PK.t("tch.delete"))}">${PK.icon("trash-2")}</button>
            </div></td></tr>`).join("")}
          </tbody></table></div>`;
      }

      function draw() {
        const allRows = filtered().map(rowData);
        el.querySelector("[data-stats]").innerHTML = statsHTML(allRows);
        el.querySelector("[data-table]").innerHTML = tableHTML(allRows);
        el.querySelector("[data-pwtoggle]").innerHTML = `${PK.icon(showPw ? "eye-off" : "eye")}${t(showPw ? "tch.hidePw" : "tch.showPw")}`;
        PK.icons(el);
      }
      function groupsChips() {
        const groups = Array.from(new Set(students().map((u) => u.group || "").filter(Boolean))).sort();
        if (group && !groups.includes(group)) group = "";
        return [`<button class="chip ${!group ? "on" : ""}" data-group="">${t("tch.allGroups")}</button>`].concat(groups.map((g) => `<button class="chip ${g === group ? "on" : ""}" data-group="${PK.attr(g)}">${PK.esc(g)}</button>`)).join("");
      }
      function refresh() { el.querySelector("[data-groups]").innerHTML = groupsChips(); draw(); }

      el.innerHTML = `
        <div class="page-head"><div><h1>${t("tch.title1")} <span class="hl">${t("tch.title2")}</span></h1><p>${t("tch.sub")}</p></div>
          <div class="actions"><button class="btn" data-csv>${PK.icon("download")}${t("tch.csv")}</button><button class="btn btn-primary" data-add>${PK.icon("plus")}${t("tch.add")}</button></div></div>
        <div class="card pad-lg mb16"><div class="row" style="gap:16px">${PK.uniLogo()}
          <div class="grow"><div class="tiny muted">${t("tch.group")}</div><h2>${PK.esc(me.group || PK.FOUNDER.group)}</h2><p class="small soft-text" style="margin:4px 0 0">${PK.esc(PK.UNI.short)}</p></div>
          <div class="row nowrap" style="gap:10px">${PK.avatar(me, "lg")}<div><div class="tiny muted">${t("tch.teacher")}</div><b>${PK.esc(me.name)}</b></div></div></div></div>
        <div data-stats></div>
        <div class="card mt16">
          <div class="row between mb16">
            <div class="chips" data-groups>${groupsChips()}</div>
            <div class="row" style="gap:8px"><div class="search" style="min-width:220px">${PK.icon("search")}<input class="input" type="search" data-q placeholder="${PK.attr(PK.t("tch.search"))}" aria-label="${PK.attr(PK.t("tch.search"))}"/></div>
              <button class="btn btn-ghost btn-sm" data-pwtoggle></button></div>
          </div>
          <div data-table></div>
        </div>`;
      draw();

      el.querySelector("[data-groups]").onclick = (e) => { const b = e.target.closest("[data-group]"); if (!b) return; group = b.dataset.group; el.querySelectorAll("[data-group]").forEach((x) => x.classList.toggle("on", x === b)); draw(); };
      el.querySelector("[data-q]").oninput = PK.debounce((e) => { query = e.target.value; draw(); }, 150);
      el.querySelector("[data-pwtoggle]").onclick = () => { showPw = !showPw; draw(); };
      el.querySelector("[data-table]").onclick = (e) => {
        const d = e.target.closest("[data-details]"), ed = e.target.closest("[data-edit]"), del = e.target.closest("[data-del]");
        if (d) details(d.dataset.details); else if (ed) edit(ed.dataset.edit); else if (del) remove(del.dataset.del);
      };
      el.querySelector("[data-add]").onclick = add;
      el.querySelector("[data-csv]").onclick = exportCSV;

      function details(id) {
        const u = PK.userById(id); if (!u) return;
        const r = rowData(u); const p = r.p;
        const days = []; for (let i = 13; i >= 0; i--) { const dt = PK.addDays(-i); days.push({ k: PK.dayKey(dt), l: dt.getDate() + "." + String(dt.getMonth() + 1).padStart(2, "0") }); }
        const chart = PK.lineChart(days.map((x) => x.l), [{ values: days.map((x) => (p.days[x.k] || {}).min || 0), color: "var(--pink-700)" }], { w: 640, h: 170 });
        const skills = SKILLS.map((s) => { const st = p.stats[s] || {}; return { s, pct: PK.skillPct(p, s), total: st.total || 0 }; }).sort((a, b) => b.pct - a.pct);
        const exams = (p.exams || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
        const open = (p.mistakes || []).filter((m) => !m.fixed).length, fixed = (p.mistakes || []).filter((m) => m.fixed).length;
        const body = `
          <div class="row" style="gap:14px">${PK.avatar(u, "lg")}<div class="grow"><b>${PK.esc(u.name)}</b><div class="small muted">${PK.esc(u.group || "")} · <span class="mono">${PK.esc(u.login)}</span></div></div>
            <span class="lvl">${PK.esc(u.level)}</span><span class="badge">${PK.esc(planName(u.plan))}</span></div>
          <div class="grid g4 mt16">
            <div class="card soft"><div class="stat"><div class="label">XP</div><div class="value" style="font-size:22px">${PK.fmtNum(r.xp)}</div></div></div>
            <div class="card soft"><div class="stat"><div class="label">${t("tch.acc")}</div><div class="value" style="font-size:22px">${r.acc}%</div></div></div>
            <div class="card soft"><div class="stat"><div class="label">${t("tch.words")}</div><div class="value" style="font-size:22px">${PK.fmtNum(r.words)}</div></div></div>
            <div class="card soft"><div class="stat"><div class="label">${t("tch.mistakes")}</div><div class="value" style="font-size:22px">${open + fixed}</div><div class="delta">${t("tch.mistakesVal", { a: open, b: fixed })}</div></div></div>
          </div>
          <h3 class="mt24 mb8">${t("tch.last14")}</h3>${chart}
          <div class="grid g2 mt16">
            <div><h3 class="mb8">${t("tch.skills")}</h3><div class="stack" style="gap:8px">${skills.map((x) => `<div><div class="row between small"><span>${PK.esc(skillName(x.s))}</span><span class="num muted">${x.total ? x.pct + "%" : "—"}</span></div>${PK.bar(x.total ? x.pct : 0, "thin")}</div>`).join("")}</div></div>
            <div><h3 class="mb8">${t("tch.exams")}</h3>${exams.length ? `<div class="stack" style="gap:8px">${exams.map((e) => `<div class="row between small"><span class="row" style="gap:8px"><span class="lvl">${PK.esc(e.level)}</span><span class="num muted">${PK.esc(PK.fmtDate(e.date))}</span></span><span class="row" style="gap:8px"><b class="num" style="color:${e.passed ? "var(--ok)" : "var(--bad)"}">${Math.round(e.score || 0)}%</b>${e.passed ? `<button class="btn btn-ghost btn-sm" data-cert="${PK.attr(e.level)}">${PK.icon("award")}${t("tch.cert")}</button>` : ""}</span></div>`).join("")}</div>` : `<p class="small muted">${t("tch.noExams")}</p>`}</div>
          </div>`;
        PK.modal({ title: PK.t("tch.details"), body, wide: true, onOpen(m, close) {
          m.querySelectorAll("[data-cert]").forEach((b) => (b.onclick = () => { close(); PK.go("certificate/" + b.dataset.cert + "/" + u.id); }));
        } });
      }

      function edit(id) {
        const u = PK.userById(id); if (!u) return;
        const body = `<form class="stack" data-ef onsubmit="return false">
          <div class="field"><label>${t("tch.name")}</label><input class="input" name="nm" maxlength="60" value="${PK.attr(u.name)}"/></div>
          <div class="grid g2">
            <div class="field"><label>${t("tch.level")}</label><select class="select" name="level">${levelOpts(u.level)}</select></div>
            <div class="field"><label>${t("tch.plan")}</label><select class="select" name="plan">${planOpts(u.plan)}</select></div>
          </div>
          <div class="grid g2">
            <div class="field"><label>${t("tch.group")}</label><input class="input" name="group" maxlength="32" value="${PK.attr(u.group || "")}"/></div>
            <div class="field"><label>${t("tch.login")}</label><input class="input mono" value="${PK.attr(u.login)}" readonly style="background:var(--surface-2)"/></div>
          </div>
          <div class="field"><label>${t("tch.newPw")} <span class="muted" style="font-weight:500">· ${t("tch.password")}: <span class="mono">${PK.esc(u.password)}</span></span></label>
            <div class="row nowrap"><input class="input mono" name="pw" autocomplete="off" placeholder="${PK.attr(PK.t("tch.newPwHint"))}"/><button type="button" class="btn" data-gen>${PK.icon("refresh-cw")}${t("tch.gen")}</button></div></div>
          <p class="small" data-err style="margin:0;color:var(--bad)" aria-live="polite"></p></form>`;
        PK.modal({
          title: PK.t("tch.editTitle", { n: u.name }), body,
          onOpen(m) { m.querySelector("[data-gen]").onclick = () => { m.querySelector("[name=pw]").value = genPassword(); }; },
          actions: [{ label: PK.t("ui.cancel") }, { label: PK.t("ui.save"), primary: true, icon: "check", onClick(close, ov) {
            const f = ov.querySelector("[data-ef]"); const err = f.querySelector("[data-err]");
            const name = f.elements["nm"].value.trim(); const pw = f.elements["pw"].value.trim();
            if (!name) { err.textContent = PK.t("tch.errName"); return false; }
            if (pw && pw.length < 6) { err.textContent = PK.t("tch.errPw"); return false; }
            const patch = { name, level: f.elements["level"].value, plan: f.elements["plan"].value, group: f.elements["group"].value.trim() || "ШТҚ-222" };
            if (pw) patch.password = pw;
            PK.updateUser(u.id, patch);
            PK.toast(PK.t("tch.saved"), "check");
            refresh();
            return true;
          } }],
        });
      }

      async function remove(id) {
        const u = PK.userById(id); if (!u) return;
        const ok = await PK.confirm(PK.t("tch.delTitle"), PK.t("tch.delText", { n: u.name + " (" + u.login + ")" }));
        if (!ok) return;
        PK.deleteUser(id);
        PK.toast(PK.t("tch.deleted"), "trash-2");
        refresh();
      }

      function add() {
        const body = `<form class="stack" data-af onsubmit="return false" autocomplete="off">
          <div class="field"><label>${t("tch.name")}</label><input class="input" name="nm" maxlength="60" placeholder="Әйгерім Сапарова"/></div>
          <div class="grid g2">
            <div class="field"><label>${t("tch.login")}</label><input class="input mono" name="login" maxlength="32" autocapitalize="off" spellcheck="false"/></div>
            <div class="field"><label>${t("tch.password")}</label><div class="row nowrap"><input class="input mono" name="pw" value="${genPassword()}"/><button type="button" class="btn btn-icon" data-gen title="${PK.attr(PK.t("tch.gen"))}" aria-label="${PK.attr(PK.t("tch.gen"))}">${PK.icon("refresh-cw")}</button></div></div>
          </div>
          <div class="grid g2">
            <div class="field"><label>${t("tch.level")}</label><select class="select" name="level">${levelOpts("A0")}</select></div>
            <div class="field"><label>${t("tch.plan")}</label><select class="select" name="plan">${planOpts("free")}</select></div>
          </div>
          <div class="field"><label>${t("tch.group")}</label><input class="input" name="group" maxlength="32" value="${PK.attr(group || me.group || "ШТҚ-222")}"/></div>
          <p class="small" data-err style="margin:0;color:var(--bad)" aria-live="polite"></p></form>`;
        PK.modal({
          title: PK.t("tch.addTitle"), body,
          onOpen(m) { m.querySelector("[data-gen]").onclick = () => { m.querySelector("[name=pw]").value = genPassword(); }; setTimeout(() => m.querySelector("[name=nm]").focus(), 30); },
          actions: [{ label: PK.t("ui.cancel") }, { label: PK.t("tch.create"), primary: true, icon: "plus", onClick(close, ov) {
            const f = ov.querySelector("[data-af]"); const err = f.querySelector("[data-err]");
            const name = f.elements["nm"].value.trim().replace(/\s+/g, " "); const login = f.elements["login"].value.trim(); const pw = f.elements["pw"].value.trim();
            if (!name) { err.textContent = PK.t("tch.errName"); return false; }
            if (!/^[A-Za-z0-9._-]{3,32}$/.test(login)) { err.textContent = PK.t("tch.errLogin"); return false; }
            if (pw.length < 6) { err.textContent = PK.t("tch.errPw"); return false; }
            let u;
            try { u = PK.createUser({ name, login, password: pw, role: "student", level: f.elements["level"].value, plan: f.elements["plan"].value, group: f.elements["group"].value.trim() || "ШТҚ-222" }); }
            catch (ex) { err.textContent = ex.message; return false; }
            refresh();
            PK.toast(PK.t("tch.created"), "check");
            setTimeout(() => showCreds(u), 0);
            return true;
          } }],
        });
      }

      function showCreds(u) {
        const text = `Pinklish Academy\n${PK.t("tch.name")}: ${u.name}\n${PK.t("tch.login")}: ${u.login}\n${PK.t("tch.password")}: ${u.password}\n${PK.t("tch.level")}: ${u.level}`;
        PK.modal({
          title: PK.t("tch.credTitle"),
          body: `<p class="small soft-text">${t("tch.credText")}</p><div class="card soft mono" style="white-space:pre-wrap">${PK.esc(text)}</div>`,
          actions: [{ label: PK.t("ui.close") }, { label: PK.t("tch.copyCred"), primary: true, icon: "copy", onClick() { copy(text); return false; } }],
        });
      }

      function exportCSV() {
        const rows = filtered().map(rowData);
        const head = [PK.t("tch.name"), PK.t("tch.login"), PK.t("tch.password"), PK.t("tch.group"), PK.t("tch.level"), PK.t("tch.plan"), "XP", PK.t("tch.acc") + " %", PK.t("tch.last"), PK.t("tch.lessons"), PK.t("tch.words"), PK.t("tch.diag"), PK.t("tch.examsPassed")];
        const cell = (v) => { let s = String(v == null ? "" : v); if (/^[=+\-@]/.test(s)) s = "'" + s; return /[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
        const lines = [head].concat(rows.map((r) => [r.u.name, r.u.login, r.u.password, r.u.group || "", r.u.level, planName(r.u.plan), r.xp, r.acc, r.last || "", r.lessons, r.words, r.diag, r.passed]));
        download(`pinklish-students-${PK.today()}.csv`, "﻿" + lines.map((l) => l.map(cell).join(",")).join("\r\n"), "text/csv;charset=utf-8");
      }
    },
  });
})();
