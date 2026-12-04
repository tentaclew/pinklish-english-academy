/* Pinklish — listening: audio scripts voiced by speech synthesis (two voices for A/B),
   tasks (questions, gaps, dictation, translation) and a transcript that opens after the tasks. */
(function () {
  "use strict";
  PK.addStrings({
    ru: {
      "lis.title": "Понимание", "lis.titleHl": "на слух", "lis.lead": "Слушайте диалоги, истории и лекции, выполняйте задания и только потом открывайте транскрипт.",
      "lis.k.words": "Слова", "lis.k.sentences": "Предложения", "lis.k.dialog": "Диалоги", "lis.k.story": "Истории", "lis.k.conversation": "Разговоры", "lis.k.interview": "Интервью", "lis.k.negotiation": "Переговоры", "lis.k.lecture": "Лекции",
      "lis.all": "Все уровни", "lis.empty": "Аудиоматериалы пока не загружены.", "lis.lines": "реплик", "lis.tasks": "заданий", "lis.done": "Выполнено",
      "lis.back": "К списку", "lis.playAll": "Слушать всё", "lis.stop": "Стоп", "lis.replay": "Сначала", "lis.line": "Реплика",
      "lis.locked": "Транскрипт откроется после выполнения задания", "lis.progress": "Задания: {n} из {m}", "lis.transcript": "Транскрипт", "lis.showTr": "Показать перевод", "lis.hideTr": "Скрыть перевод",
      "lis.t.questions": "Вопросы", "lis.t.gaps": "Пропуски", "lis.t.dictation": "Диктант", "lis.t.translate": "Перевод услышанного",
      "lis.gapsLead": "Прослушайте запись и вставьте пропущенные слова.", "lis.checkAll": "Проверить",
      "lis.dictLead": "Прослушайте предложение и запишите его полностью.", "lis.dictPh": "Запишите предложение по-английски", "lis.missing": "Пропущенные или неверные слова отмечены красным.", "lis.extra": "Лишние слова",
      "lis.dictOk": "Диктант написан верно.", "lis.trLead": "Переведите услышанное своими словами, затем сравните с эталонным переводом.", "lis.trPh": "Ваш перевод",
      "lis.compare": "Сравнить с эталоном", "lis.reference": "Эталонный перевод", "lis.selfQ": "Ваш перевод совпадает по смыслу?", "lis.selfYes": "Да, по смыслу совпадает", "lis.selfNo": "Есть расхождения",
      "lis.allDone": "Все задания выполнены. Транскрипт открыт.", "lis.taskDone": "Задание выполнено", "lis.noTasks": "Для этой записи нет заданий — транскрипт открыт сразу.",
      "lis.voices": "Говорящий A — американский голос, B — британский (если они есть в системе).", "lis.noTts": "Ваш браузер не умеет озвучивать текст. Попробуйте Chrome или Safari.", "lis.writeFirst": "Сначала напишите перевод",
    },
    kk: {
      "lis.title": "Тыңдап", "lis.titleHl": "түсіну", "lis.lead": "Диалогтарды, әңгімелер мен дәрістерді тыңдап, тапсырмаларды орындаңыз, транскриптті тек содан кейін ашыңыз.",
      "lis.k.words": "Сөздер", "lis.k.sentences": "Сөйлемдер", "lis.k.dialog": "Диалогтар", "lis.k.story": "Әңгімелер", "lis.k.conversation": "Сұхбаттасу", "lis.k.interview": "Интервью", "lis.k.negotiation": "Келіссөздер", "lis.k.lecture": "Дәрістер",
      "lis.all": "Барлық деңгей", "lis.empty": "Аудиоматериалдар әлі жүктелмеген.", "lis.lines": "реплика", "lis.tasks": "тапсырма", "lis.done": "Орындалды",
      "lis.back": "Тізімге", "lis.playAll": "Толық тыңдау", "lis.stop": "Тоқтату", "lis.replay": "Басынан", "lis.line": "Реплика",
      "lis.locked": "Транскрипт тапсырманы орындағаннан кейін ашылады", "lis.progress": "Тапсырмалар: {m} ішінен {n}", "lis.transcript": "Транскрипт", "lis.showTr": "Аударманы көрсету", "lis.hideTr": "Аударманы жасыру",
      "lis.t.questions": "Сұрақтар", "lis.t.gaps": "Бос орындар", "lis.t.dictation": "Диктант", "lis.t.translate": "Естігенді аудару",
      "lis.gapsLead": "Жазбаны тыңдап, түсіп қалған сөздерді қойыңыз.", "lis.checkAll": "Тексеру",
      "lis.dictLead": "Сөйлемді тыңдап, оны толық жазыңыз.", "lis.dictPh": "Сөйлемді ағылшынша жазыңыз", "lis.missing": "Түсіп қалған немесе қате сөздер қызылмен белгіленген.", "lis.extra": "Артық сөздер",
      "lis.dictOk": "Диктант дұрыс жазылды.", "lis.trLead": "Естігеніңізді өз сөзіңізбен аударып, эталон аудармамен салыстырыңыз.", "lis.trPh": "Сіздің аудармаңыз",
      "lis.compare": "Эталонмен салыстыру", "lis.reference": "Эталон аударма", "lis.selfQ": "Аудармаңыз мағынасы жағынан сәйкес пе?", "lis.selfYes": "Иә, мағынасы сәйкес", "lis.selfNo": "Айырмашылық бар",
      "lis.allDone": "Барлық тапсырма орындалды. Транскрипт ашылды.", "lis.taskDone": "Тапсырма орындалды", "lis.noTasks": "Бұл жазбаға тапсырма жоқ — транскрипт бірден ашық.",
      "lis.voices": "A сөйлеушісі — америкалық дауыс, B — британдық (жүйеде болса).", "lis.noTts": "Браузеріңіз мәтінді дыбыстай алмайды. Chrome немесе Safari қолданып көріңіз.", "lis.writeFirst": "Алдымен аударманы жазыңыз",
    },
    en: {
      "lis.title": "Listening", "lis.titleHl": "practice", "lis.lead": "Listen to dialogues, stories and lectures, do the tasks, and only then open the transcript.",
      "lis.k.words": "Words", "lis.k.sentences": "Sentences", "lis.k.dialog": "Dialogues", "lis.k.story": "Stories", "lis.k.conversation": "Conversations", "lis.k.interview": "Interviews", "lis.k.negotiation": "Negotiations", "lis.k.lecture": "Lectures",
      "lis.all": "All levels", "lis.empty": "Listening materials aren't loaded yet.", "lis.lines": "lines", "lis.tasks": "tasks", "lis.done": "Done",
      "lis.back": "Back to list", "lis.playAll": "Play all", "lis.stop": "Stop", "lis.replay": "From the start", "lis.line": "Line",
      "lis.locked": "The transcript opens after you complete the tasks", "lis.progress": "Tasks: {n} of {m}", "lis.transcript": "Transcript", "lis.showTr": "Show translation", "lis.hideTr": "Hide translation",
      "lis.t.questions": "Questions", "lis.t.gaps": "Gaps", "lis.t.dictation": "Dictation", "lis.t.translate": "Translate what you heard",
      "lis.gapsLead": "Listen and fill in the missing words.", "lis.checkAll": "Check",
      "lis.dictLead": "Listen to the sentence and write it down in full.", "lis.dictPh": "Write the sentence in English", "lis.missing": "Missing or wrong words are marked in red.", "lis.extra": "Extra words",
      "lis.dictOk": "Dictation is correct.", "lis.trLead": "Translate what you heard in your own words, then compare with the reference translation.", "lis.trPh": "Your translation",
      "lis.compare": "Compare with reference", "lis.reference": "Reference translation", "lis.selfQ": "Does your translation match in meaning?", "lis.selfYes": "Yes, the meaning matches", "lis.selfNo": "There are differences",
      "lis.allDone": "All tasks done. The transcript is open.", "lis.taskDone": "Task done", "lis.noTasks": "This recording has no tasks — the transcript is open.",
      "lis.voices": "Speaker A uses an American voice, B a British one (if your system has them).", "lis.noTts": "Your browser can't read text aloud. Try Chrome or Safari.", "lis.writeFirst": "Write your translation first",
    },
  });

  const t = PK.t, esc = PK.esc, attr = PK.attr, ic = PK.icon;
  const KINDS = ["words", "sentences", "dialog", "story", "conversation", "interview", "negotiation", "lecture"];
  const voiceFor = (s) => (s === "A" ? "en-US" : s === "B" ? "en-GB" : PK.prefs().accent);
  const toks = (s) => PK.norm(s).split(" ").filter(Boolean);

  /** word diff: which expected words are present in the given text (LCS) and which given words are extra */
  function diff(expected, given) {
    const e = String(expected).split(/\s+/).filter(Boolean), en = e.map((w) => PK.norm(w));
    const g = toks(given);
    const n = en.length, m = g.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = en[i] && en[i] === g[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const okE = new Array(n).fill(false), okG = new Array(m).fill(false);
    let i = 0, j = 0;
    while (i < n && j < m) { if (en[i] && en[i] === g[j]) { okE[i] = okG[j] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
    return { words: e.map((w, k) => ({ w, ok: okE[k] || !en[k] })), extra: g.filter((_, k) => !okG[k]) };
  }

  PK.page("listening", {
    render(el) {
      let level = "", playTok = 0;
      const stopPlay = () => { playTok++; PK.stopSpeak(); };
      const doneMap = () => { const p = PK.P(); return (p.notes && p.notes.listen_done) || {}; };

      el.innerHTML = `<div class="page-head"><div><h1>${esc(t("lis.title"))} <span class="hl">${esc(t("lis.titleHl"))}</span></h1><p>${esc(t("lis.lead"))}</p></div>
        <div class="actions" style="align-items:center"><label class="row nowrap small soft-text" style="gap:8px">${ic("snail")}<span class="sr-only">${esc(t("ui.speed"))}</span><input type="range" min="0.5" max="1.3" step="0.1" value="${attr(PK.prefs().rate)}" data-rate style="width:120px"/><span class="num" data-rate-v style="min-width:36px">${Number(PK.prefs().rate).toFixed(1)}×</span></label></div></div>
        ${PK.ttsSupported() ? "" : `<div class="callout warn mb16">${ic("triangle-alert")}<div>${esc(t("lis.noTts"))}</div></div>`}
        <div data-body></div>`;
      const body = el.querySelector("[data-body]");
      const rate = el.querySelector("[data-rate]");
      rate.oninput = () => { const v = Number(rate.value); PK.setPrefs({ rate: v }); el.querySelector("[data-rate-v]").textContent = v.toFixed(1) + "×"; };

      const taskCount = (it) => ((it.questions && it.questions.length) ? 1 : 0) + ((it.gaps && it.gaps.length) ? 1 : 0) + (it.dictation ? 1 : 0) + (PK.T(it) ? 1 : 0);

      function list() {
        stopPlay();
        const all = (PK.listening || []).filter((x) => x && x.lines && x.lines.length);
        if (!all.length) { body.innerHTML = `<div class="empty">${ic("inbox")}<p>${esc(t("lis.empty"))}</p></div>`; PK.icons(body); return; }
        const items = all.filter((x) => !level || x.level === level);
        const done = doneMap();
        const groups = KINDS.concat(Array.from(new Set(items.map((x) => x.kind))).filter((k) => !KINDS.includes(k)))
          .map((k) => ({ k, list: items.filter((x) => x.kind === k).sort((a, b) => PK.levelIdx(a.level) - PK.levelIdx(b.level)) })).filter((g) => g.list.length);
        body.innerHTML = `<div class="chips mb24"><button class="chip ${!level ? "on" : ""}" data-l="">${esc(t("lis.all"))}</button>${PK.LEVEL_IDS.map((l) => `<button class="chip ${level === l ? "on" : ""}" data-l="${l}">${l}</button>`).join("")}</div>
          ${groups.length ? groups.map((g) => `<h2 class="mb16 mt24">${esc(PK.I18N.ru["lis.k." + g.k] ? t("lis.k." + g.k) : g.k)} <span class="small muted num">${g.list.length}</span></h2>
            <div class="grid gauto">${g.list.map((x) => `<button class="card link" style="text-align:left;font:inherit" data-id="${attr(x.id)}">
              <div class="row between"><span class="lvl">${esc(x.level || "")}</span>${done[x.id] ? `<span class="badge ok">${ic("check")}${esc(t("lis.done"))}</span>` : ""}</div>
              <h3 class="mt12">${esc(PK.L(x.title))}</h3><p class="small muted mt8" style="margin-bottom:0">${x.lines.length} ${esc(t("lis.lines"))} · ${taskCount(x)} ${esc(t("lis.tasks"))}</p></button>`).join("")}</div>`).join("")
            : `<div class="empty">${ic("inbox")}<p>${esc(t("lis.empty"))}</p></div>`}`;
        PK.icons(body);
        body.querySelectorAll("[data-l]").forEach((b) => (b.onclick = () => { level = b.dataset.l; list(); }));
        body.querySelectorAll("[data-id]").forEach((b) => (b.onclick = () => { const it = all.find((x) => String(x.id) === b.dataset.id); if (it) player(it); }));
      }

      function player(it) {
        stopPlay();
        const lines = it.lines;
        const tasks = [];
        if (it.questions && it.questions.length) tasks.push("questions");
        if (it.gaps && it.gaps.length) tasks.push("gaps");
        if (it.dictation) tasks.push("dictation");
        if (PK.T(it)) tasks.push("translate");
        const done = new Set();
        let open = !tasks.length || !!doneMap()[it.id];
        if (open) tasks.forEach((k) => done.add(k));
        const hasAB = lines.some((l) => l.s === "B");

        body.innerHTML = `<div class="row mb16"><button class="btn btn-ghost btn-sm" data-back>${ic("arrow-left")}<span>${esc(t("lis.back"))}</span></button></div>
          <div class="grid g2" style="align-items:start">
            <div class="card">
              <div class="row"><span class="lvl">${esc(it.level || "")}</span><span class="badge">${esc(PK.I18N.ru["lis.k." + it.kind] ? t("lis.k." + it.kind) : it.kind || "")}</span></div>
              <h2 class="mt12">${esc(PK.L(it.title))}</h2>
              <div class="row mt16"><button class="btn btn-primary" data-play>${ic("play")}<span>${esc(t("lis.playAll"))}</span></button><button class="btn" data-replay>${ic("rotate-ccw")}<span>${esc(t("lis.replay"))}</span></button><button class="btn btn-ghost btn-sm" data-stop>${ic("square")}<span>${esc(t("lis.stop"))}</span></button></div>
              ${hasAB ? `<p class="tiny muted mt8">${esc(t("lis.voices"))}</p>` : ""}
              <div class="divider"></div>
              <div class="row between"><h3>${esc(t("lis.transcript"))}</h3><span class="small muted" data-prog></span></div>
              <div class="list mt8" data-lines></div>
              <div data-trbox></div>
            </div>
            <div class="card" data-tasks-card>
              ${tasks.length ? `<div class="tabs">${tasks.map((k, i) => `<button class="tab ${i ? "" : "on"}" data-tab="${k}">${esc(t("lis.t." + k))}<span data-ok="${k}"></span></button>`).join("")}</div>
                ${tasks.map((k, i) => `<div data-panel="${k}" class="${i ? "hidden" : ""}"></div>`).join("")}` : `<p class="soft-text">${esc(t("lis.noTasks"))}</p>`}
            </div>
          </div>`;
        PK.icons(body);
        body.querySelector("[data-back]").onclick = list;

        function drawLines() {
          body.querySelector("[data-prog]").textContent = tasks.length ? (open ? t("lis.allDone") : t("lis.progress", { n: done.size, m: tasks.length })) : "";
          body.querySelector("[data-lines]").innerHTML = (open ? "" : `<div class="callout mb8">${ic("lock")}<div>${esc(t("lis.locked"))}</div></div>`) +
            lines.map((l, i) => `<div class="list-row" data-row="${i}" style="min-height:44px;padding:8px 0">${l.s ? `<span class="badge ${l.s === "B" ? "lav" : "pink"}">${esc(l.s)}</span>` : `<span class="badge">${i + 1}</span>`}<div class="grow">${open ? esc(l.en) : `<span class="muted">${esc(t("lis.line"))} ${i + 1}</span>`}</div><button class="say" data-line="${i}" title="${attr(t("ui.listen"))}" aria-label="${attr(t("ui.listen"))}">${ic("volume-2")}</button></div>`).join("");
          const tb = body.querySelector("[data-trbox]");
          const tr = PK.T(it);
          tb.innerHTML = open && tr ? `<button class="btn btn-soft btn-sm mt12" data-tgl>${ic("languages")}<span>${esc(t("lis.showTr"))}</span></button><div class="card soft mt12 hidden source-text" data-trtext>${esc(tr)}</div>` : "";
          const tg = tb.querySelector("[data-tgl]");
          if (tg) tg.onclick = () => { const h = tb.querySelector("[data-trtext]").classList.toggle("hidden"); tg.querySelector("span").textContent = h ? t("lis.showTr") : t("lis.hideTr"); };
          PK.icons(body.querySelector("[data-lines]").parentNode);
        }
        drawLines();
        const highlight = (i) => body.querySelectorAll("[data-row]").forEach((r) => { r.style.background = +r.dataset.row === i ? "var(--pink-50)" : ""; });
        async function playFrom(start, only) {
          const my = ++playTok;
          const end = only ? start + 1 : lines.length;
          for (let i = start; i < end; i++) {
            if (my !== playTok) return;
            highlight(i);
            await PK.speak(lines[i].en, { lang: voiceFor(lines[i].s) });
            if (my !== playTok) return;
            if (!only) await new Promise((r) => setTimeout(r, 350));
          }
          if (my === playTok) highlight(-1);
        }
        body.querySelector("[data-play]").onclick = () => playFrom(0);
        body.querySelector("[data-replay]").onclick = () => { stopPlay(); playFrom(0); };
        body.querySelector("[data-stop]").onclick = () => { stopPlay(); highlight(-1); };
        body.querySelector("[data-lines]").addEventListener("click", (e) => { const b = e.target.closest("[data-line]"); if (b) { e.stopPropagation(); playFrom(+b.dataset.line, true); } });

        function markDone(k) {
          if (done.has(k)) return;
          done.add(k);
          const s = body.querySelector(`[data-ok="${k}"]`); if (s) { s.innerHTML = " " + ic("check"); PK.icons(s); }
          if (!open && done.size >= tasks.length) {
            open = true;
            const p = PK.P(); p.notes = p.notes || {}; p.notes.listen_done = p.notes.listen_done || {}; p.notes.listen_done[it.id] = new Date().toISOString(); PK.save();
            PK.award(10, "listening"); PK.toast(t("lis.allDone"), "headphones");
          } else PK.toast(t("lis.taskDone"), "check");
          drawLines();
        }
        if (open) tasks.forEach((k) => { const s = body.querySelector(`[data-ok="${k}"]`); if (s) s.innerHTML = " " + ic("check"); });
        body.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => {
          body.querySelectorAll("[data-tab]").forEach((x) => x.classList.toggle("on", x === b));
          body.querySelectorAll("[data-panel]").forEach((p) => p.classList.toggle("hidden", p.dataset.panel !== b.dataset.tab));
        }));

        /* questions */
        const pq = body.querySelector('[data-panel="questions"]');
        if (pq) PK.exercise(pq, it.questions.map((q) => Object.assign({ type: "choice" }, q)), { skill: "listening", xp: 8, onFinish: () => markDone("questions") });

        /* gaps */
        const pg = body.querySelector('[data-panel="gaps"]');
        if (pg) {
          pg.innerHTML = `<p class="soft-text">${esc(t("lis.gapsLead"))}</p><div class="stack mt12">${it.gaps.map((g, i) => {
            const parts = String(g.text).split(/_{2,}/);
            return `<div class="card flat" style="line-height:2.4">${esc(parts[0] || "")}<input class="input" data-gap="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" style="display:inline-block;width:150px;height:36px;margin:0 6px" aria-label="gap ${i + 1}"/>${esc(parts.slice(1).join(" ___ "))}<span data-gfb="${i}" class="small"></span></div>`;
          }).join("")}</div><div class="row mt16" style="justify-content:flex-end"><button class="btn btn-primary" data-gcheck>${ic("check")}<span>${esc(t("lis.checkAll"))}</span></button></div>`;
          PK.icons(pg);
          pg.querySelector("[data-gcheck]").onclick = (e) => {
            let okAll = 0;
            it.gaps.forEach((g, i) => {
              const inp = pg.querySelector(`[data-gap="${i}"]`); const ans = Array.isArray(g.answer) ? g.answer : [g.answer];
              const v = inp.value.trim();
              const ok = PK.same(v, ans) || (v && ans.some((a) => PK.norm(a).length > 5 && PK.lev(v, a) === 1));
              inp.classList.remove("ok", "bad"); inp.classList.add(ok ? "ok" : "bad"); inp.disabled = true;
              pg.querySelector(`[data-gfb="${i}"]`).innerHTML = ok ? "" : ` <b style="color:var(--ok)">${esc(ans[0])}</b>`;
              if (ok) okAll++;
              PK.answer("listening", ok, { cat: "listening", q: g.text, given: v || "—", correct: ans[0], explain: "" });
            });
            e.currentTarget.disabled = true;
            if (okAll) PK.award(okAll * 2, "listening", true);
            markDone("gaps");
          };
        }

        /* dictation */
        const pd = body.querySelector('[data-panel="dictation"]');
        if (pd) {
          pd.innerHTML = `<p class="soft-text">${esc(t("lis.dictLead"))}</p>
            <div class="row mt12"><button class="btn btn-soft" data-dplay>${ic("volume-2")}<span>${esc(t("ui.listen"))}</span></button><button class="btn btn-ghost btn-sm" data-dslow>${ic("snail")}<span>${esc(t("ui.slow"))}</span></button></div>
            <textarea class="textarea mt12" data-dinput rows="3" spellcheck="false" placeholder="${attr(t("lis.dictPh"))}"></textarea>
            <div class="row mt12" style="justify-content:flex-end"><button class="btn btn-primary" data-dcheck>${ic("check")}<span>${esc(t("ex.check"))}</span></button></div><div data-dres></div>`;
          PK.icons(pd);
          pd.querySelector("[data-dplay]").onclick = () => PK.speak(it.dictation);
          pd.querySelector("[data-dslow]").onclick = () => PK.speak(it.dictation, { rate: 0.6 });
          pd.querySelector("[data-dcheck]").onclick = () => {
            const v = pd.querySelector("[data-dinput]").value.trim(); if (!v) return;
            const d = diff(it.dictation, v);
            const ok = PK.same(v, it.dictation) || (d.words.every((w) => w.ok) && !d.extra.length);
            pd.querySelector("[data-dres]").innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}"><h4>${ic(ok ? "circle-check" : "circle-x")}${esc(ok ? t("lis.dictOk") : t("ex.wrong"))}</h4>
              <p style="font-size:16px">${d.words.map((w) => (w.ok ? esc(w.w) : `<span style="color:var(--bad);text-decoration:underline wavy;text-underline-offset:4px">${esc(w.w)}</span>`)).join(" ")}</p>
              ${ok ? "" : `<p class="small soft-text">${esc(t("lis.missing"))}</p>`}${d.extra.length ? `<p class="small"><span class="muted">${esc(t("lis.extra"))}:</span> <s>${esc(d.extra.join(" "))}</s></p>` : ""}</div>`;
            PK.icons(pd);
            PK.answer("listening", ok, { cat: "listening", q: it.dictation, given: v, correct: it.dictation, explain: "" });
            if (ok) PK.award(5, "listening", true);
            markDone("dictation");
          };
        }

        /* translation of what you heard */
        const pt = body.querySelector('[data-panel="translate"]');
        if (pt) {
          pt.innerHTML = `<p class="soft-text">${esc(t("lis.trLead"))}</p><textarea class="textarea mt12" data-tinput rows="5" placeholder="${attr(t("lis.trPh"))}"></textarea>
            <div class="row mt12" style="justify-content:flex-end"><button class="btn btn-primary" data-tcmp>${ic("scale")}<span>${esc(t("lis.compare"))}</span></button></div><div data-tres></div>`;
          PK.icons(pt);
          pt.querySelector("[data-tcmp]").onclick = (e) => {
            const v = pt.querySelector("[data-tinput]").value.trim();
            if (!v) { PK.toast(t("lis.writeFirst"), "info"); return; }
            e.currentTarget.disabled = true;
            const res = pt.querySelector("[data-tres]");
            res.innerHTML = `<div class="card soft mt16"><div class="tiny muted">${esc(t("lis.reference"))}</div><div class="source-text mt8">${esc(PK.T(it))}</div></div>
              <p class="small mt16" style="font-weight:600">${esc(t("lis.selfQ"))}</p><div class="row"><button class="btn" data-sno>${esc(t("lis.selfNo"))}</button><button class="btn btn-primary" data-syes>${esc(t("lis.selfYes"))}</button></div>`;
            const finish = (ok) => { res.querySelectorAll("[data-sno],[data-syes]").forEach((b) => (b.disabled = true)); PK.answer("listening", ok); if (ok) PK.award(5, "listening", true); markDone("translate"); };
            res.querySelector("[data-syes]").onclick = () => finish(true);
            res.querySelector("[data-sno]").onclick = () => finish(false);
          };
        }
      }

      list();
      return () => stopPlay();
    },
  });
})();
