/* Pinklish — page "achievements": medals, progress toward each, XP level. */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "ach2.title1": "Мои", "ach2.title2": "достижения", "ach2.sub": "Медали за реальные шаги в учёбе. Каждая открывается автоматически.",
      "ach2.xpLevel": "XP-уровень {n}", "ach2.toNext": "До уровня {n}: {x} XP", "ach2.badges": "Собрано медалей", "ach2.got": "Получено {d}", "ach2.locked": "Ещё не открыто",
      "ach2.all": "Все", "ach2.open": "Открытые", "ach2.closed": "Закрытые", "ach2.empty": "В этой подборке пока пусто.", "ach2.total": "Всего XP",
    },
    kk: {
      "ach2.title1": "Менің", "ach2.title2": "жетістіктерім", "ach2.sub": "Оқудағы нақты қадамдар үшін медальдар. Әрқайсысы автоматты түрде ашылады.",
      "ach2.xpLevel": "XP-деңгей {n}", "ach2.toNext": "{n}-деңгейге дейін: {x} XP", "ach2.badges": "Жиналған медальдар", "ach2.got": "Алынды: {d}", "ach2.locked": "Әлі ашылмаған",
      "ach2.all": "Барлығы", "ach2.open": "Ашылғандар", "ach2.closed": "Жабықтар", "ach2.empty": "Бұл топтама әзірге бос.", "ach2.total": "Барлық XP",
    },
    en: {
      "ach2.title1": "My", "ach2.title2": "achievements", "ach2.sub": "Medals for real steps in your learning. Each one unlocks automatically.",
      "ach2.xpLevel": "XP level {n}", "ach2.toNext": "To level {n}: {x} XP", "ach2.badges": "Medals collected", "ach2.got": "Unlocked {d}", "ach2.locked": "Not unlocked yet",
      "ach2.all": "All", "ach2.open": "Unlocked", "ach2.closed": "Locked", "ach2.empty": "Nothing here yet.", "ach2.total": "Total XP",
    },
  });

  const t = (k, v) => PK.esc(PK.t(k, v));
  const EN_DESC = {
    first_step: "First task completed", vocab_queen: "100 words learned", english_princess: "1000 XP earned", speaking_star: "20 pronunciation exercises",
    grammar_queen: "50 correct grammar answers", translation_expert: "15 translations in the Translator school", unstoppable: "7 days in a row",
    english_master: "C2 exam passed", bookworm: "10 lessons completed", collector: "30 words in My dictionary",
  };
  /** [current, target] toward each achievement */
  const GOALS = {
    first_step: (p) => [p.tasks || 0, 1],
    vocab_queen: (p) => [PK.learnedCount(p), 100],
    english_princess: (p) => [p.xp || 0, 1000],
    speaking_star: (p) => [(p.stats.speaking || {}).total || 0, 20],
    grammar_queen: (p) => [(p.stats.grammar || {}).ok || 0, 50],
    translation_expert: (p) => [(p.stats.translation || {}).total || 0, 15],
    unstoppable: (p) => [p.streak || 0, 7],
    english_master: (p) => [p.exams.some((e) => e.level === "C2" && e.passed) ? 1 : 0, 1],
    bookworm: (p) => [Object.keys(p.lessons || {}).length, 10],
    collector: (p) => [(p.myWords || []).length, 30],
  };
  /** XP level N starts at 50·N·(N−1): 0, 100, 300, 600, 1000, 1500… */
  const lvlStart = (n) => 50 * n * (n - 1);
  const xpLevel = (xp) => { let n = 1; while (xp >= lvlStart(n + 1)) n++; return n; };

  PK.page("achievements", {
    render(el) {
      const p = PK.P();
      let filter = "all";
      const list = PK.ACHIEVEMENTS || [];
      const got = list.filter((a) => p.achievements[a.id]).length;
      const lv = xpLevel(p.xp || 0); const from = lvlStart(lv), to = lvlStart(lv + 1);
      const lvPct = Math.round((((p.xp || 0) - from) / (to - from)) * 100);

      const tile = (a) => {
        const date = p.achievements[a.id];
        let cur = 0, target = 1;
        try { [cur, target] = GOALS[a.id] ? GOALS[a.id](p) : [a.check(p) ? 1 : 0, 1]; } catch (e) { cur = date ? 1 : 0; target = 1; }
        if (date) cur = Math.max(cur, target);
        const pct = Math.round((Math.min(cur, target) / target) * 100);
        const desc = PK.lang === "en" && EN_DESC[a.id] ? EN_DESC[a.id] : PK.T(a);
        return `<div class="card badge-tile${date ? "" : " flat"}">
          <div class="medal ${date ? "got" : ""}">${PK.icon(date ? a.icon : "lock")}</div>
          <h3>${PK.esc(a.name)}</h3><p class="small soft-text mt8" style="min-height:2.6em">${PK.esc(desc)}</p>
          ${PK.bar(pct, "thin" + (date ? "" : " light"))}
          <div class="tiny muted mt8 num">${date ? t("ach2.got", { d: PK.fmtDate(date) }) : `${PK.fmtNum(Math.min(cur, target))} / ${PK.fmtNum(target)}`}</div>
        </div>`;
      };

      function grid() {
        const items = list.filter((a) => filter === "all" || (filter === "open" ? !!p.achievements[a.id] : !p.achievements[a.id]));
        return items.length ? `<div class="grid gauto-sm">${items.map(tile).join("")}</div>` : `<div class="empty">${PK.icon("award")}<p>${t("ach2.empty")}</p></div>`;
      }

      el.innerHTML = `
        <div class="page-head"><div><h1>${t("ach2.title1")} <span class="hl">${t("ach2.title2")}</span></h1><p>${t("ach2.sub")}</p></div></div>
        <div class="card pad-lg mb24"><div class="row" style="gap:24px">
          ${PK.ring(lvPct, 104, String(lv), "XP")}
          <div class="grow" style="min-width:220px"><h2>${t("ach2.xpLevel", { n: lv })}</h2>
            <div class="mt12">${PK.bar(lvPct)}</div>
            <div class="row between tiny muted mt8 num"><span>${PK.fmtNum(p.xp || 0)} XP</span><span>${t("ach2.toNext", { n: lv + 1, x: PK.fmtNum(to - (p.xp || 0)) })}</span></div>
            <p class="small soft-text mt12" style="margin-bottom:0;font-style:italic">${PK.esc(PK.motivation())}</p></div>
          <div class="stat"><div class="label">${t("ach2.badges")}</div><div class="value num">${got} <span class="muted" style="font-size:18px">/ ${list.length}</span></div></div>
        </div></div>
        <div class="chips mb16" role="group">${["all", "open", "closed"].map((f) => `<button class="chip ${f === filter ? "on" : ""}" data-f="${f}">${t("ach2." + f)}</button>`).join("")}</div>
        <div data-grid>${grid()}</div>`;

      el.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => {
        filter = b.dataset.f;
        el.querySelectorAll("[data-f]").forEach((x) => x.classList.toggle("on", x === b));
        const g = el.querySelector("[data-grid]"); g.innerHTML = grid(); PK.icons(g);
      }));
    },
  });
})();
