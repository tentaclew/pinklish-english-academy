/* Sign-in screen (shown when no session). */
(function () {
  "use strict";
  PK.addStrings({
    ru: { "auth.badge": "Учебная платформа · CEFR A0–C2", "auth.f1": "Слова с переводом на русский и казахский", "auth.f2": "Интервальное повторение 1 · 3 · 7 · 14 · 30 дней", "auth.f3": "Отдельные кабинеты студента и преподавателя", "auth.cardLevel": "Уровень", "auth.cardWords": "Слов", "auth.cardStreak": "Дней подряд", "auth.forgot": "Забыли пароль — обратитесь к преподавателю группы", "auth.teacherHint": "Кабинет учителя: группа, уровни, аккаунты", "auth.toLanding": "На главную" },
    kk: { "auth.badge": "Оқу платформасы · CEFR A0–C2", "auth.f1": "Орысша және қазақша аудармасы бар сөздер", "auth.f2": "Аралық қайталау 1 · 3 · 7 · 14 · 30 күн", "auth.f3": "Студент пен оқытушының жеке кабинеттері", "auth.cardLevel": "Деңгей", "auth.cardWords": "Сөз", "auth.cardStreak": "Қатарынан күн", "auth.forgot": "Құпиясөзді ұмытсаңыз — топ оқытушысына жүгініңіз", "auth.teacherHint": "Мұғалім кабинеті: топ, деңгейлер, аккаунттар", "auth.toLanding": "Басты бетке" },
    en: { "auth.badge": "Learning platform · CEFR A0–C2", "auth.f1": "Words with Russian and Kazakh translations", "auth.f2": "Spaced repetition 1 · 3 · 7 · 14 · 30 days", "auth.f3": "Separate student and teacher accounts", "auth.cardLevel": "Level", "auth.cardWords": "Words", "auth.cardStreak": "Day streak", "auth.forgot": "Forgot your password? Ask your group teacher", "auth.teacherHint": "Teacher room: group, levels, accounts", "auth.toLanding": "Home" },
  });

  PK.renderAuth = () => {
    const users = PK.users();
    const teacher = users.find((u) => u.role === "teacher");
    const demo = [teacher, ...users.filter((u) => u.role === "student").slice(0, 4)].filter(Boolean);
    const langs = ["ru", "kk", "en"].map((l) => `<button type="button" data-lang-set="${l}" class="${PK.lang === l ? "on" : ""}">${l === "ru" ? "RU" : l === "kk" ? "KZ" : "EN"}</button>`).join("");
    document.title = "Pinklish · English Academy";
    document.getElementById("root").innerHTML = `
    <div class="auth">
      <section class="auth-side">
        <div class="fx-grid" aria-hidden="true"></div>
        <div class="row between">
          <div class="brand" style="padding:0"><img src="assets/logo-mark.svg" alt=""/><div><b>Pinklish</b><small>English Academy</small></div></div>
          <div class="row nowrap" style="gap:10px"><a class="btn btn-ghost btn-sm" href="#/">${PK.icon("arrow-left")}${PK.esc(PK.t("auth.toLanding"))}</a><div class="lang-switch">${langs}</div></div>
        </div>
        <div>
          <span class="badge pink">${PK.esc(PK.t("auth.badge"))}</span>
          <h1 class="mt16">${PK.esc(PK.t("auth.title")).replace(/(C2)/, '<span class="hl">$1</span>')}</h1>
          <p class="lead">${PK.esc(PK.t("auth.lead"))}</p>
          <ul class="stack" style="list-style:none;padding:0;margin:24px 0 0">
            ${["auth.f1", "auth.f2", "auth.f3"].map((k) => `<li class="row nowrap soft-text">${PK.icon("check")}<span>${PK.esc(PK.t(k))}</span></li>`).join("")}
          </ul>
        </div>
        <div class="idcard" style="max-width:420px" aria-hidden="true">
          <div class="top"><img src="assets/logo-mark.svg" alt=""/><span>Pinklish Academy · ${PK.esc(PK.t("nav.student"))}</span></div>
          <div><div class="name">Aruzhan S.</div><div class="tiny" style="opacity:.85">ШТҚ-222 · ${PK.esc(PK.UNI.short)}</div></div>
          <div class="meta"><div><span>${PK.esc(PK.t("auth.cardLevel"))}</span><b>B1</b></div><div><span>${PK.esc(PK.t("auth.cardWords"))}</span><b>1 240</b></div><div><span>${PK.esc(PK.t("auth.cardStreak"))}</span><b>18</b></div></div>
        </div>
        <div class="row nowrap small soft-text">${PK.uniLogo()}<div><b style="color:var(--ink)">${PK.esc(PK.UNI.short)}</b><div>${PK.esc(PK.t("foot.founder"))}: ${PK.esc(PK.FOUNDER.name)} · ${PK.esc(PK.FOUNDER.group)}</div></div></div>
      </section>
      <section class="auth-form-wrap">
        <form class="auth-form stack-lg" data-login autocomplete="on">
          <div><h2 style="font-size:24px">${PK.esc(PK.t("auth.welcome"))}</h2><p class="soft-text mt8">${PK.esc(PK.t("auth.sub"))}</p></div>
          <div class="stack">
            <div class="field"><label for="lg">${PK.esc(PK.t("auth.login"))}</label><input id="lg" class="input" name="username" autocomplete="username" autocapitalize="off" required/></div>
            <div class="field"><label for="pw">${PK.esc(PK.t("auth.password"))}</label>
              <div style="position:relative"><input id="pw" class="input" type="password" name="password" autocomplete="current-password" required style="padding-right:44px"/><button type="button" class="btn btn-ghost btn-icon btn-sm" data-eye style="position:absolute;right:4px;top:5px" aria-label="${PK.attr(PK.t("auth.show"))}">${PK.icon("eye")}</button></div>
            </div>
            <p class="small hidden" data-err style="color:var(--bad);margin:0"></p>
            <button class="btn btn-primary btn-lg btn-block">${PK.esc(PK.t("auth.signin"))}${PK.icon("arrow-right")}</button>
            <p class="tiny muted center" style="margin:0">${PK.esc(PK.t("auth.forgot"))}</p>
          </div>
          <div>
            <div class="nav-label" style="padding-left:0">${PK.esc(PK.t("auth.demo"))}</div>
            <div class="demo-accounts">
              ${demo.map((u) => `<button type="button" class="demo-acc fx-spot" data-demo="${PK.attr(u.login)}" data-pw="${PK.attr(u.password)}">${PK.avatar(u)}<div class="grow"><div style="font-weight:600">${PK.esc(u.name)}</div><div class="tiny muted">${u.role === "teacher" ? PK.esc(PK.t("auth.teacherHint")) : `${PK.esc(PK.t("auth.student"))} · ${PK.esc(u.group)} · <span class="mono">${PK.esc(u.login)}</span>`}</div></div><span class="lvl">${u.role === "teacher" ? PK.icon("users-round") : PK.esc(u.level)}</span></button>`).join("")}
            </div>
            <p class="tiny muted mt12">${PK.esc(PK.t("auth.note"))}</p>
          </div>
        </form>
      </section>
    </div>`;
    const root = document.getElementById("root");
    PK.icons(root);
    if (PK.fx) PK.fx.mount(root);
    root.querySelectorAll("[data-lang-set]").forEach((b) => (b.onclick = () => { PK.lang = b.dataset.langSet; PK.store.set("lang", PK.lang); document.documentElement.lang = PK.lang; PK.renderAuth(); }));
    const pw = root.querySelector("#pw");
    root.querySelector("[data-eye]").onclick = () => { pw.type = pw.type === "password" ? "text" : "password"; };
    const err = root.querySelector("[data-err]");
    const doLogin = (l, p) => {
      const u = PK.login(l, p);
      if (!u) { err.textContent = PK.t("auth.wrong"); err.classList.remove("hidden"); return; }
      PK.resetCache();
      const target = u.role === "teacher" ? "#/teacher" : "#/dashboard";
      PK.renderShell();
      if (location.hash === target) PK.router.render(); else location.hash = target;
    };
    root.querySelector("[data-login]").onsubmit = (e) => { e.preventDefault(); doLogin(root.querySelector("#lg").value, pw.value); };
    root.querySelectorAll("[data-demo]").forEach((b) => (b.onclick = () => { root.querySelector("#lg").value = b.dataset.demo; pw.value = b.dataset.pw; doLogin(b.dataset.demo, b.dataset.pw); }));
  };
})();
