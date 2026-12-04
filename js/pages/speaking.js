/* Pinklish — spoken English: phrasebook, speak-and-check trainer, links to Lily's role-play scenarios. */
(function () {
  "use strict";

  PK.addStrings({
    ru: {
      "sp.title": "Разговорный *английский*", "sp.sub": "Готовые фразы для жизни и учёбы: слушайте, повторяйте вслух и проверяйте произношение.",
      "sp.tab.book": "Разговорник", "sp.tab.check": "Скажи и проверь", "sp.tab.roles": "Ролевые игры с Lily",
      "sp.search": "Найти фразу", "sp.empty": "Разговорник пока не загружен", "sp.none": "Ничего не найдено", "sp.phrases": "{n} фраз",
      "sp.checkSub": "Прослушайте фразу и произнесите её. Распознавание речи сравнит сказанное с образцом.", "sp.say": "Произнесите фразу", "sp.speak": "Сказать",
      "sp.listening": "Слушаю…", "sp.next": "Другая фраза", "sp.heard": "Распознано", "sp.great": "Отлично, фраза распознана", "sp.almost": "Почти. Обратите внимание на выделенные слова",
      "sp.retry": "Попробовать ещё", "sp.match": "Совпадение", "sp.micErr": "Не удалось распознать речь. Проверьте доступ к микрофону и попробуйте ещё раз.",
      "sp.score": "Сегодня: {ok} из {total}", "sp.rolesSub": "Lily сыграет собеседника: кафе, аэропорт, собеседование и другие ситуации.", "sp.rolesEmpty": "Сценарии пока не загружены",
      "sp.startRole": "Начать с Lily", "sp.steps": "{n} реплик", "sp.topic": "Тема",
    },
    kk: {
      "sp.title": "Ауызекі *ағылшын*", "sp.sub": "Өмір мен оқуға арналған дайын тіркестер: тыңдаңыз, дауыстап қайталаңыз және айтылымды тексеріңіз.",
      "sp.tab.book": "Тілашар", "sp.tab.check": "Айт та тексер", "sp.tab.roles": "Lily-мен рөлдік ойындар",
      "sp.search": "Тіркес табу", "sp.empty": "Тілашар әлі жүктелмеген", "sp.none": "Ештеңе табылмады", "sp.phrases": "{n} тіркес",
      "sp.checkSub": "Тіркесті тыңдап, оны айтыңыз. Сөйлеуді тану айтқаныңызды үлгімен салыстырады.", "sp.say": "Тіркесті айтыңыз", "sp.speak": "Айту",
      "sp.listening": "Тыңдап тұрмын…", "sp.next": "Басқа тіркес", "sp.heard": "Танылғаны", "sp.great": "Керемет, тіркес танылды", "sp.almost": "Сәл қалды. Белгіленген сөздерге назар аударыңыз",
      "sp.retry": "Тағы байқау", "sp.match": "Сәйкестік", "sp.micErr": "Сөйлеуді тану мүмкін болмады. Микрофонға рұқсатты тексеріп, қайталап көріңіз.",
      "sp.score": "Бүгін: {total} ішінен {ok}", "sp.rolesSub": "Lily әңгімелесуші рөлін ойнайды: кафе, әуежай, сұхбат және басқа жағдайлар.", "sp.rolesEmpty": "Сценарийлер әлі жүктелмеген",
      "sp.startRole": "Lily-мен бастау", "sp.steps": "{n} реплика", "sp.topic": "Тақырып",
    },
    en: {
      "sp.title": "Spoken *English*", "sp.sub": "Ready-made phrases for life and study: listen, repeat out loud and check your pronunciation.",
      "sp.tab.book": "Phrasebook", "sp.tab.check": "Speak and check", "sp.tab.roles": "Role plays with Lily",
      "sp.search": "Find a phrase", "sp.empty": "The phrasebook is not loaded yet", "sp.none": "Nothing found", "sp.phrases": "{n} phrases",
      "sp.checkSub": "Listen to the phrase and say it. Speech recognition compares what you said with the model.", "sp.say": "Say the phrase", "sp.speak": "Speak",
      "sp.listening": "Listening…", "sp.next": "Another phrase", "sp.heard": "Recognised", "sp.great": "Great, the phrase was recognised", "sp.almost": "Almost. Check the highlighted words",
      "sp.retry": "Try again", "sp.match": "Match", "sp.micErr": "Couldn't recognise speech. Check microphone access and try again.",
      "sp.score": "Today: {ok} of {total}", "sp.rolesSub": "Lily plays the other person: a café, an airport, a job interview and more.", "sp.rolesEmpty": "Scenarios are not loaded yet",
      "sp.startRole": "Start with Lily", "sp.steps": "{n} lines", "sp.topic": "Topic",
    },
  });

  const hl = (s) => PK.esc(s).replace(/\*(.+?)\*/, '<span class="hl">$1</span>');
  const sim = (target, said) => { const T = PK.norm(target).split(" ").filter(Boolean); const S = new Set(PK.norm(said).split(" ").filter(Boolean)); return T.length ? T.filter((w) => S.has(w)).length / T.length : 0; };

  PK.page("speaking", {
    render(el) {
      const book = (PK.phrasebook || []).filter((t) => t && (t.phrases || []).length);
      const scen = PK.scenarios || [];
      let tab = "book", topicId = book[0] ? book[0].id : null, q = "";
      let alive = true, cur = null, ok = 0, total = 0;
      el.innerHTML = `
        <div class="page-head"><div><h1>${hl(PK.t("sp.title"))}</h1><p>${PK.esc(PK.t("sp.sub"))}</p></div></div>
        <div class="tabs" role="tablist">${["book", "check", "roles"].map((t) => `<button class="tab ${t === tab ? "on" : ""}" data-tab="${t}" role="tab">${PK.esc(PK.t("sp.tab." + t))}</button>`).join("")}</div>
        <div data-pane></div>`;
      const pane = el.querySelector("[data-pane]");
      const custom = (en) => PK.P().custom.some((c) => PK.norm(c.en) === PK.norm(en));
      const saveBtn = (ph) => { const dict = PK.findWord(ph.en); if (dict) return PK.savedWordBtn(PK.wordKey(dict)); const on = custom(ph.en); return `<button class="btn btn-sm ${on ? "btn-soft" : ""}" data-psave="${PK.attr(ph.en)}" ${on ? "disabled" : ""}>${PK.icon(on ? "bookmark-check" : "bookmark-plus")}<span>${PK.esc(on ? PK.t("dict.saved") : PK.t("dict.save"))}</span></button>`; };

      function drawBook() {
        if (!book.length) { pane.innerHTML = `<div class="card"><div class="empty">${PK.icon("messages-square")}<p>${PK.esc(PK.t("sp.empty"))}</p></div></div>`; return; }
        pane.innerHTML = `<label class="search mb16" style="display:block;max-width:480px">${PK.icon("search")}<input class="input" type="search" data-q value="${PK.attr(q)}" placeholder="${PK.attr(PK.t("sp.search"))}" aria-label="${PK.attr(PK.t("sp.search"))}"/></label>
          <div class="chips scroll mb16" data-topics>${book.map((t) => `<button class="chip ${t.id === topicId && !q ? "on" : ""}" data-topic="${PK.attr(t.id)}">${PK.esc(PK.L(t.title))}</button>`).join("")}</div>
          <div class="card" data-phr></div>`;
        drawPhrases();
        const qi = pane.querySelector("[data-q]");
        qi.addEventListener("input", PK.debounce(() => { q = qi.value; pane.querySelectorAll("[data-topic]").forEach((c) => c.classList.toggle("on", !q && c.dataset.topic === topicId)); drawPhrases(); }, 150));
        pane.querySelector("[data-topics]").onclick = (e) => { const c = e.target.closest("[data-topic]"); if (!c) return; topicId = c.dataset.topic; q = ""; qi.value = ""; pane.querySelectorAll("[data-topic]").forEach((x) => x.classList.toggle("on", x === c)); drawPhrases(); };
      }
      function drawPhrases() {
        const box = pane.querySelector("[data-phr]"); const nq = PK.norm(q);
        const rows = nq ? book.flatMap((t) => t.phrases.filter((ph) => [ph.en, ph.ru, ph.kk].some((s) => PK.norm(s).includes(nq))).map((ph) => ({ ph, t }))) : ((book.find((t) => t.id === topicId) || book[0]).phrases.map((ph) => ({ ph })));
        box.innerHTML = rows.length ? `<div class="list">${rows.map(({ ph, t }, i) => `<div class="list-row">${PK.sayBtn(ph.en)}<div class="grow"><b>${PK.esc(ph.en)}</b><div class="small soft-text">${PK.esc(PK.T(ph))}${t ? ` · <span class="muted">${PK.esc(PK.L(t.title))}</span>` : ""}</div></div>${PK.SR ? `<button class="btn btn-ghost btn-sm btn-icon" data-try="${i}" title="${PK.attr(PK.t("sp.tab.check"))}" aria-label="${PK.attr(PK.t("sp.tab.check"))}">${PK.icon("mic")}</button>` : ""}${saveBtn(ph)}</div>`).join("")}</div>` : `<div class="empty">${PK.icon("search")}<p>${PK.esc(PK.t("sp.none"))}</p></div>`;
        PK.icons(box);
        box.onclick = (e) => {
          const s = e.target.closest("[data-psave]");
          if (s) { const en = s.dataset.psave; const r = rows.find((x) => x.ph.en === en); if (r && !custom(en)) { PK.addCustomWord({ en: r.ph.en, ru: r.ph.ru || "", kk: r.ph.kk || "" }); PK.toast(PK.t("dict.addedToast"), "bookmark-check"); } s.outerHTML = saveBtn(r.ph); PK.icons(box); return; }
          const tr = e.target.closest("[data-try]"); if (tr) { cur = rows[+tr.dataset.try].ph; setTab("check", true); }
        };
      }

      function pickPhrase() { const t = book.find((x) => x.id === topicId) || book[0]; const pool = t.phrases.filter((ph) => !cur || ph.en !== cur.en); cur = PK.pick(pool.length ? pool : t.phrases); }
      function drawCheck() {
        if (!book.length) { pane.innerHTML = `<div class="card"><div class="empty">${PK.icon("mic")}<p>${PK.esc(PK.t("sp.empty"))}</p></div></div>`; return; }
        if (!cur) pickPhrase();
        pane.innerHTML = `<div class="card pad-lg" style="max-width:760px">
          <p class="soft-text">${PK.esc(PK.t("sp.checkSub"))}</p>
          ${PK.SR ? "" : `<div class="callout warn mb16">${PK.icon("triangle-alert")}<div>${PK.esc(PK.t("ui.unsupported"))}</div></div>`}
          <div class="row between"><span class="tiny muted">${PK.esc(PK.t("sp.say"))}</span><span class="badge num">${PK.esc(PK.t("sp.score", { ok, total }))}</span></div>
          <div class="ex-q mt8" style="margin-bottom:8px">${PK.esc(cur.en)}</div><div class="soft-text">${PK.esc(PK.T(cur))}</div>
          <div class="row mt16"><button class="btn btn-soft" data-say="${PK.attr(cur.en)}">${PK.icon("volume-2")}${PK.esc(PK.t("ui.listen"))}</button><button class="btn btn-ghost btn-sm" data-slow>${PK.icon("snail")}${PK.esc(PK.t("ui.slow"))}</button>
            ${PK.SR ? `<button class="btn btn-primary" data-mic>${PK.icon("mic")}<span>${PK.esc(PK.t("sp.speak"))}</span></button>` : ""}<button class="btn" data-next>${PK.icon("shuffle")}${PK.esc(PK.t("sp.next"))}</button></div>
          <div data-res class="mt16"></div></div>`;
        PK.icons(pane);
        pane.querySelector("[data-slow]").onclick = () => PK.speak(cur.en, { rate: 0.6 });
        pane.querySelector("[data-next]").onclick = () => { pickPhrase(); drawCheck(); };
        const mic = pane.querySelector("[data-mic]"); const res = pane.querySelector("[data-res]");
        if (mic) mic.onclick = () => {
          PK.stopSpeak(); mic.disabled = true; mic.querySelector("span").textContent = PK.t("sp.listening");
          const target = cur.en;
          PK.listen(PK.prefs().accent || "en-US").then((r) => {
            if (!alive || !document.body.contains(res)) return;
            const said = (r.alternatives || [r.text]).reduce((a, b) => (sim(target, b) > sim(target, a) ? b : a), r.text);
            const s = sim(target, said); const good = s >= 0.75; total++; if (good) ok++;
            PK.answer("speaking", good, { cat: "pronunciation", q: target, given: said, correct: target, explain: "" });
            if (good) PK.award(3, "speaking", true);
            const saidSet = new Set(PK.norm(said).split(" "));
            const marked = target.split(/\s+/).map((w) => { const n = PK.norm(w); return !n || saidSet.has(n) ? `<span style="color:var(--ok)">${PK.esc(w)}</span>` : `<span style="color:var(--bad);text-decoration:underline">${PK.esc(w)}</span>`; }).join(" ");
            res.innerHTML = `<div class="feedback ${good ? "ok" : "bad"}" style="margin-top:0"><h4>${PK.icon(good ? "circle-check" : "circle-x")}${PK.esc(good ? PK.t("sp.great") : PK.t("sp.almost"))}</h4><p style="font-size:16px;font-weight:600">${marked}</p><p><span class="muted">${PK.esc(PK.t("sp.heard"))}:</span> ${PK.esc(said)} · <span class="muted">${PK.esc(PK.t("sp.match"))}:</span> <b class="num">${Math.round(s * 100)}%</b></p></div>`;
            PK.icons(res);
            mic.disabled = false; mic.querySelector("span").textContent = PK.t("sp.retry");
            const sc = pane.querySelector(".badge.num"); if (sc) sc.textContent = PK.t("sp.score", { ok, total });
          }).catch(() => {
            if (!alive || !document.body.contains(res)) return;
            mic.disabled = false; mic.querySelector("span").textContent = PK.t("sp.speak");
            res.innerHTML = `<div class="callout warn">${PK.icon("triangle-alert")}<div>${PK.esc(PK.t("sp.micErr"))}</div></div>`; PK.icons(res);
          });
        };
      }

      function drawRoles() {
        if (!scen.length) { pane.innerHTML = `<div class="card"><div class="empty">${PK.icon("sparkles")}<p>${PK.esc(PK.t("sp.rolesEmpty"))}</p></div></div>`; return; }
        pane.innerHTML = `<p class="soft-text mb16">${PK.esc(PK.t("sp.rolesSub"))}</p><div class="grid gauto">${scen.map((s) => `<div class="card stack" style="gap:10px"><div class="row between nowrap"><span class="ic-box" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:var(--pink-50);color:var(--pink-700)">${PK.icon(s.icon || "messages-square")}</span>${s.level ? `<span class="lvl">${PK.esc(s.level)}</span>` : ""}</div><h3>${PK.esc(PK.L(s.title))}</h3><p class="small soft-text" style="margin:0">${PK.esc(PK.T(s.intro))}</p><div class="row between mt8"><span class="tiny muted">${PK.esc(PK.t("sp.steps", { n: (s.steps || []).length }))}</span><button class="btn btn-primary btn-sm" data-role="${PK.attr(s.id)}">${PK.icon("sparkles")}${PK.esc(PK.t("sp.startRole"))}</button></div></div>`).join("")}</div>`;
        pane.querySelectorAll("[data-role]").forEach((b) => (b.onclick = () => PK.go("tutor/" + b.dataset.role)));
      }

      function stopMic() { try { PK._recognizer && PK._recognizer.abort(); } catch (e) {} }
      function setTab(t, keep) {
        tab = t; stopMic(); PK.stopSpeak();
        el.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("on", b.dataset.tab === t));
        if (t === "check" && !keep) cur = null;
        if (t === "book") drawBook(); else if (t === "check") drawCheck(); else drawRoles();
        PK.icons(pane);
      }
      el.querySelector(".tabs").onclick = (e) => { const b = e.target.closest("[data-tab]"); if (b) setTab(b.dataset.tab); };
      setTab("book");
      return () => { alive = false; stopMic(); PK.stopSpeak(); };
    },
  });
})();
