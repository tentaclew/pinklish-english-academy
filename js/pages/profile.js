/* Pinklish — page "profile" (personal account). */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "prof.title1": "Личный", "prof.title2": "кабинет", "prof.sub": "Ваши данные, настройки и учебный прогресс.",
      "prof.color": "Цвет аватара", "prof.name": "Имя и фамилия", "prof.login": "Логин", "prof.loginRO": "Логин выдаёт преподаватель", "prof.group": "Группа",
      "prof.level": "Назначенный уровень", "prof.levelRO": "Уровень меняет преподаватель или экзамен", "prof.role": "Роль", "prof.teacher": "Преподаватель", "prof.student": "Студентка",
      "prof.plan": "Подписка", "prof.planLink": "Тарифы", "prof.saved": "Сохранено", "prof.nameEmpty": "Введите имя",
      "prof.pw": "Смена пароля", "prof.pwCur": "Текущий пароль", "prof.pwNew": "Новый пароль", "prof.pwRep": "Повторите новый пароль", "prof.pwSave": "Сменить пароль",
      "prof.pwWrong": "Текущий пароль неверный", "prof.pwShort": "Новый пароль — минимум 6 символов", "prof.pwMismatch": "Пароли не совпадают", "prof.pwDone": "Пароль изменён",
      "prof.settings": "Настройки", "prof.lang": "Язык интерфейса", "prof.speech": "Озвучка", "prof.accent": "Акцент", "prof.us": "Американский", "prof.uk": "Британский", "prof.rate": "Скорость речи", "prof.test": "Проверить",
      "prof.goal": "Цель на день", "prof.diag": "Диагностика", "prof.diagNone": "Вы ещё не проходили диагностический тест.", "prof.diagGo": "Пройти тест", "prof.diagRes": "Рекомендованный уровень {l} · {s}% · {d}",
      "prof.data": "Мои данные", "prof.dataSub": "Данные хранятся только в этом браузере.", "prof.export": "Экспорт прогресса (JSON)", "prof.reset": "Сбросить прогресс",
      "prof.resetTitle": "Сбросить прогресс", "prof.resetText": "Будут удалены XP, слова, уроки, экзамены и ошибки этого аккаунта. Отменить действие нельзя.", "prof.resetDone": "Прогресс сброшен",
      "prof.loginTaken": "Такой логин уже занят", "prof.loginShort": "Логин — минимум 3 символа",
    },
    kk: {
      "prof.title1": "Жеке", "prof.title2": "кабинет", "prof.sub": "Деректеріңіз, баптаулар және оқу прогресі.",
      "prof.color": "Аватар түсі", "prof.name": "Аты-жөні", "prof.login": "Логин", "prof.loginRO": "Логинді оқытушы береді", "prof.group": "Топ",
      "prof.level": "Тағайындалған деңгей", "prof.levelRO": "Деңгейді оқытушы немесе емтихан өзгертеді", "prof.role": "Рөлі", "prof.teacher": "Оқытушы", "prof.student": "Студент",
      "prof.plan": "Жазылым", "prof.planLink": "Тарифтер", "prof.saved": "Сақталды", "prof.nameEmpty": "Атыңызды енгізіңіз",
      "prof.pw": "Құпиясөзді ауыстыру", "prof.pwCur": "Ағымдағы құпиясөз", "prof.pwNew": "Жаңа құпиясөз", "prof.pwRep": "Жаңа құпиясөзді қайталаңыз", "prof.pwSave": "Құпиясөзді ауыстыру",
      "prof.pwWrong": "Ағымдағы құпиясөз қате", "prof.pwShort": "Жаңа құпиясөз — кемінде 6 таңба", "prof.pwMismatch": "Құпиясөздер сәйкес емес", "prof.pwDone": "Құпиясөз өзгертілді",
      "prof.settings": "Баптаулар", "prof.lang": "Интерфейс тілі", "prof.speech": "Дыбыстау", "prof.accent": "Акцент", "prof.us": "Америкалық", "prof.uk": "Британдық", "prof.rate": "Сөйлеу жылдамдығы", "prof.test": "Тексеру",
      "prof.goal": "Күндік мақсат", "prof.diag": "Диагностика", "prof.diagNone": "Сіз әлі диагностикалық тест тапсырған жоқсыз.", "prof.diagGo": "Тест тапсыру", "prof.diagRes": "Ұсынылған деңгей {l} · {s}% · {d}",
      "prof.data": "Менің деректерім", "prof.dataSub": "Деректер тек осы браузерде сақталады.", "prof.export": "Прогресті экспорттау (JSON)", "prof.reset": "Прогресті тазалау",
      "prof.resetTitle": "Прогресті тазалау", "prof.resetText": "Осы аккаунттың XP, сөздері, сабақтары, емтихандары мен қателері өшіріледі. Бұл әрекетті қайтару мүмкін емес.", "prof.resetDone": "Прогресс тазаланды",
      "prof.loginTaken": "Бұл логин бос емес", "prof.loginShort": "Логин — кемінде 3 таңба",
    },
    en: {
      "prof.title1": "My", "prof.title2": "account", "prof.sub": "Your details, settings and learning progress.",
      "prof.color": "Avatar colour", "prof.name": "Full name", "prof.login": "Login", "prof.loginRO": "Your login is issued by the teacher", "prof.group": "Group",
      "prof.level": "Assigned level", "prof.levelRO": "Changed by the teacher or by an exam", "prof.role": "Role", "prof.teacher": "Teacher", "prof.student": "Student",
      "prof.plan": "Subscription", "prof.planLink": "Plans", "prof.saved": "Saved", "prof.nameEmpty": "Enter your name",
      "prof.pw": "Change password", "prof.pwCur": "Current password", "prof.pwNew": "New password", "prof.pwRep": "Repeat new password", "prof.pwSave": "Change password",
      "prof.pwWrong": "Current password is wrong", "prof.pwShort": "New password: at least 6 characters", "prof.pwMismatch": "Passwords don't match", "prof.pwDone": "Password changed",
      "prof.settings": "Settings", "prof.lang": "Interface language", "prof.speech": "Voice", "prof.accent": "Accent", "prof.us": "American", "prof.uk": "British", "prof.rate": "Speech rate", "prof.test": "Test",
      "prof.goal": "Daily goal", "prof.diag": "Placement test", "prof.diagNone": "You haven't taken the placement test yet.", "prof.diagGo": "Take the test", "prof.diagRes": "Recommended level {l} · {s}% · {d}",
      "prof.data": "My data", "prof.dataSub": "Data is stored only in this browser.", "prof.export": "Export progress (JSON)", "prof.reset": "Reset progress",
      "prof.resetTitle": "Reset progress", "prof.resetText": "XP, words, lessons, exams and mistakes of this account will be deleted. This can't be undone.", "prof.resetDone": "Progress reset",
      "prof.loginTaken": "This login is taken", "prof.loginShort": "Login: at least 3 characters",
    },
  });

  const t = (k, v) => PK.esc(PK.t(k, v));
  const SWATCHES = ["#BE185D", "#DB2777", "#EC4899", "#C026D3", "#9333EA", "#9D174D"];
  const GOALS = [10, 15, 30, 60];

  function download(name, text, type) {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  PK.page("profile", {
    render(el) {
      const me = PK.me(); if (!me) return;
      const isT = me.role === "teacher";
      const p = PK.P(); const prefs = PK.prefs();
      const plan = (PK.PLANS.find((x) => x.id === me.plan) || PK.PLANS[0]);
      const field = (label, inner, hint) => `<div class="field"><label>${PK.esc(label)}</label>${inner}${hint ? `<span class="tiny muted">${PK.esc(hint)}</span>` : ""}</div>`;
      const ro = (v) => `<input class="input" value="${PK.attr(v)}" readonly style="background:var(--surface-2)"/>`;
      const diag = p.diagnostic;

      el.innerHTML = `
        <div class="page-head"><div><h1>${t("prof.title1")} <span class="hl">${t("prof.title2")}</span></h1><p>${t("prof.sub")}</p></div></div>
        <div class="grid g2">
          <div class="card pad-lg">
            <div class="row" style="gap:20px">
              <span data-av>${PK.avatar(me, "xl")}</span>
              <div class="grow"><h2>${PK.esc(me.name)}</h2>
                <div class="row mt8" style="gap:8px"><span class="badge pink">${t(isT ? "prof.teacher" : "prof.student")}</span>${!isT ? `<span class="lvl">${PK.esc(me.level)}</span>` : ""}<span class="badge">${PK.esc(plan.name)}</span></div>
                <div class="mt12"><div class="tiny muted mb8">${t("prof.color")}</div><div class="row" style="gap:8px" role="radiogroup" aria-label="${PK.attr(PK.t("prof.color"))}">
                  ${SWATCHES.map((c) => `<button type="button" class="swatch" data-color="${c}" role="radio" aria-checked="${me.color === c}" aria-label="${c}" style="width:28px;height:28px;border-radius:50%;cursor:pointer;background:${c};border:3px solid ${me.color === c ? "var(--ink)" : "var(--surface-2)"};box-shadow:0 0 0 1px var(--line-2)"></button>`).join("")}
                </div></div>
              </div>
            </div>
            <hr class="divider"/>
            <form class="stack" data-info>
              ${field(PK.t("prof.name"), `<input class="input" name="name" maxlength="60" value="${PK.attr(me.name)}" required/>`)}
              <div class="grid g2">
                ${field(PK.t("prof.login"), isT ? `<input class="input" name="login" maxlength="32" value="${PK.attr(me.login)}" autocomplete="username"/>` : ro(me.login), isT ? "" : PK.t("prof.loginRO"))}
                ${field(PK.t("prof.group"), isT ? `<input class="input" name="group" maxlength="32" value="${PK.attr(me.group || "")}"/>` : ro(me.group || "—"))}
              </div>
              ${!isT ? field(PK.t("prof.level"), ro(me.level + " · " + PK.level(me.level).name), PK.t("prof.levelRO")) : ""}
              <div class="row between"><span class="small soft-text">${t("prof.plan")}: <b>${PK.esc(plan.name)}</b></span><a class="btn btn-ghost btn-sm" href="#/pricing">${PK.icon("gem")}${t("prof.planLink")}</a></div>
              <div><button class="btn btn-primary" type="submit">${PK.icon("check")}${t("ui.save")}</button></div>
            </form>
          </div>

          <div class="stack" style="gap:16px">
            <div class="card">
              <div class="card-head"><h3>${t("prof.settings")}</h3></div>
              <div class="stack">
                ${field(PK.t("prof.lang"), `<div class="chips">${[["ru", "Русский"], ["kk", "Қазақша"], ["en", "English"]].map((l) => `<button type="button" class="chip ${PK.lang === l[0] ? "on" : ""}" data-lang="${l[0]}">${l[1]}</button>`).join("")}</div>`)}
                <div class="grid g2">
                  ${field(PK.t("prof.accent"), `<select class="select" data-accent><option value="en-US" ${prefs.accent === "en-US" ? "selected" : ""}>${t("prof.us")}</option><option value="en-GB" ${prefs.accent === "en-GB" ? "selected" : ""}>${t("prof.uk")}</option></select>`)}
                  ${field(PK.t("prof.rate") + " · " + "×" + Number(prefs.rate).toFixed(1), `<div class="row nowrap"><input type="range" min="0.6" max="1.2" step="0.1" value="${PK.attr(prefs.rate)}" data-rate aria-label="${PK.attr(PK.t("prof.rate"))}"/><button type="button" class="btn btn-sm" data-test>${PK.icon("volume-2")}${t("prof.test")}</button></div>`)}
                </div>
                ${field(PK.t("prof.goal"), `<div class="chips" data-goals>${GOALS.map((g) => `<button type="button" class="chip ${g === (p.goal || 15) ? "on" : ""}" data-goal="${g}">${g} ${t("ui.minutes")}</button>`).join("")}</div>`)}
              </div>
            </div>
            <div class="card">
              <div class="card-head"><h3>${t("prof.diag")}</h3></div>
              ${diag && diag.level ? `<p class="small" style="margin:0">${t("prof.diagRes", { l: diag.level, s: Math.round(diag.score || 0), d: diag.date ? PK.fmtDate(diag.date) : "" })}</p>` : `<div class="row between"><p class="small soft-text" style="margin:0">${t("prof.diagNone")}</p><a class="btn btn-sm" href="#/diagnostic">${t("prof.diagGo")}${PK.icon("arrow-right")}</a></div>`}
            </div>
            <form class="card stack" data-pw autocomplete="off">
              <h3>${t("prof.pw")}</h3>
              ${field(PK.t("prof.pwCur"), `<input class="input" type="password" name="cur" autocomplete="current-password"/>`)}
              <div class="grid g2">
                ${field(PK.t("prof.pwNew"), `<input class="input" type="password" name="nw" autocomplete="new-password" minlength="6"/>`)}
                ${field(PK.t("prof.pwRep"), `<input class="input" type="password" name="rep" autocomplete="new-password"/>`)}
              </div>
              <p class="small" data-pwmsg style="margin:0;color:var(--bad)" aria-live="polite"></p>
              <div><button class="btn" type="submit">${PK.icon("lock")}${t("prof.pwSave")}</button></div>
            </form>
            <div class="card">
              <div class="card-head"><h3>${t("prof.data")}</h3></div>
              <p class="small soft-text">${t("prof.dataSub")}</p>
              <div class="row"><button class="btn" data-export>${PK.icon("download")}${t("prof.export")}</button><button class="btn btn-danger" data-reset>${PK.icon("trash-2")}${t("prof.reset")}</button></div>
            </div>
          </div>
        </div>`;

      // colour
      el.querySelectorAll("[data-color]").forEach((b) => (b.onclick = () => {
        PK.updateUser(me.id, { color: b.dataset.color });
        PK.renderShell(); PK.router.render();
      }));
      // info
      el.querySelector("[data-info]").onsubmit = (e) => {
        e.preventDefault();
        const f = e.target; const name = f.elements["name"].value.trim().replace(/\s+/g, " ");
        if (!name) { PK.toast(PK.t("prof.nameEmpty"), "triangle-alert"); return; }
        const patch = { name };
        if (isT) {
          const login = f.elements["login"].value.trim();
          if (login.length < 3) { PK.toast(PK.t("prof.loginShort"), "triangle-alert"); return; }
          if (PK.users().some((u) => u.id !== me.id && u.login.toLowerCase() === login.toLowerCase())) { PK.toast(PK.t("prof.loginTaken"), "triangle-alert"); return; }
          patch.login = login; patch.group = f.elements["group"].value.trim();
        }
        PK.updateUser(me.id, patch);
        PK.toast(PK.t("prof.saved"), "check");
        PK.renderShell(); PK.router.render();
      };
      // language
      el.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => { if (PK.lang !== b.dataset.lang) PK.setLang(b.dataset.lang); }));
      // speech
      el.querySelector("[data-accent]").onchange = (e) => { PK.setPrefs({ accent: e.target.value }); PK.toast(PK.t("prof.saved"), "check"); };
      const rate = el.querySelector("[data-rate]");
      rate.oninput = () => { PK.setPrefs({ rate: +rate.value }); const lab = rate.closest(".field").querySelector("label"); lab.textContent = PK.t("prof.rate") + " · ×" + Number(rate.value).toFixed(1); };
      el.querySelector("[data-test]").onclick = () => PK.speak("Hello! Welcome to Pinklish Academy.");
      // goal
      const goals = el.querySelector("[data-goals]");
      goals.onclick = (e) => {
        const b = e.target.closest("[data-goal]"); if (!b) return;
        const pp = PK.P(); pp.goal = +b.dataset.goal; PK.save();
        goals.querySelectorAll("[data-goal]").forEach((x) => x.classList.toggle("on", x === b));
        PK.toast(PK.t("prof.saved"), "target");
      };
      // password
      el.querySelector("[data-pw]").onsubmit = (e) => {
        e.preventDefault();
        const f = e.target; const msg = f.querySelector("[data-pwmsg]");
        const fresh = PK.userById(me.id);
        if (f.elements["cur"].value !== fresh.password) { msg.textContent = PK.t("prof.pwWrong"); return; }
        if (f.elements["nw"].value.length < 6) { msg.textContent = PK.t("prof.pwShort"); return; }
        if (f.elements["nw"].value !== f.elements["rep"].value) { msg.textContent = PK.t("prof.pwMismatch"); return; }
        PK.updateUser(me.id, { password: f.elements["nw"].value });
        msg.textContent = ""; f.reset();
        PK.toast(PK.t("prof.pwDone"), "lock");
      };
      // export
      el.querySelector("[data-export]").onclick = () => {
        const u = PK.userById(me.id) || me;
        const safe = Object.assign({}, u); delete safe.password;
        const data = { app: "Pinklish Academy", exportedAt: new Date().toISOString(), user: safe, progress: PK.P() };
        download(`pinklish-progress-${String(u.login).replace(/[^a-z0-9_-]/gi, "") || "me"}-${PK.today()}.json`, JSON.stringify(data, null, 2), "application/json");
      };
      // reset
      el.querySelector("[data-reset]").onclick = async () => {
        const ok = await PK.confirm(PK.t("prof.resetTitle"), PK.t("prof.resetText"));
        if (!ok) return;
        PK.store.del("prog_" + me.id); PK.resetCache();
        PK.refreshTopbar && PK.refreshTopbar();
        PK.toast(PK.t("prof.resetDone"), "rotate-ccw");
        PK.router.render();
      };
    },
  });
})();
