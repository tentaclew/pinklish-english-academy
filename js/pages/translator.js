/* Pinklish — online translator (MyMemory): en / ru / kk with auto-detect, styles applied as guidance,
   voice input, speech output, history, favourites and a dictionary card for single English words. */
(function () {
  "use strict";
  PK.addStrings({
    ru: {
      "tr.title": "Онлайн-", "tr.titleHl": "переводчик", "tr.lead": "Английский, русский и казахский. Альтернативные варианты, стили, озвучка и словарная справка.",
      "tr.auto": "Определить язык", "tr.l.en": "Английский", "tr.l.ru": "Русский", "tr.l.kk": "Казахский", "tr.detected": "Определён язык: {l}",
      "tr.swap": "Поменять языки", "tr.translate": "Перевести", "tr.srcPh": "Введите или вставьте текст", "tr.outPh": "Перевод появится здесь",
      "tr.voice": "Голосовой ввод", "tr.listening": "Слушаю…", "tr.speak": "Озвучить", "tr.copy": "Копировать", "tr.copied": "Скопировано", "tr.clear": "Очистить",
      "tr.fav": "В избранное", "tr.unfav": "Убрать из избранного", "tr.favAdded": "Добавлено в избранное", "tr.favRemoved": "Убрано из избранного",
      "tr.style": "Стиль перевода", "tr.s.literal": "Дословный", "tr.s.colloquial": "Разговорный", "tr.s.formal": "Официально-деловой", "tr.s.academic": "Академический", "tr.s.literary": "Художественный", "tr.s.professional": "Профессиональный",
      "tr.styleNote": "Сервис перевода (MyMemory) не умеет менять стиль. Для выбранного стиля платформа подбирает наиболее подходящий из найденных вариантов и даёт рекомендации — стиль применяется как подсказка.",
      "tr.styleVariant": "Выбран вариант, ближе всего к стилю", "tr.styleExpanded": "Сокращения раскрыты (do not вместо don't)", "tr.styleContracted": "Использованы разговорные сокращения",
      "tr.adv": "Рекомендации для стиля",
      "tr.a.literal.1": "Точно передаёт слова оригинала — удобно для проверки смысла.", "tr.a.literal.2": "Перед использованием отредактируйте порядок слов.",
      "tr.a.colloquial.1": "Короткие фразы, можно сокращения (I'm, don't).", "tr.a.colloquial.2": "Избегайте канцелярита и длинных оборотов.",
      "tr.a.formal.1": "Без сокращений и сленга: do not, cannot.", "tr.a.formal.2": "Вежливые формулы: We would like to…, Please be advised…", "tr.a.formal.3": "Полные предложения и точные даты, имена, суммы.",
      "tr.a.academic.1": "Безличные конструкции: It is argued that…", "tr.a.academic.2": "Термины вместо общих слов, без оценочных эмоций.", "tr.a.academic.3": "Связки: however, therefore, moreover.",
      "tr.a.literary.1": "Передавайте образ и ритм, а не только слова.", "tr.a.literary.2": "Ищите эквиваленты идиом, а не дословный перевод.",
      "tr.a.professional.1": "Сверьте термины с глоссарием отрасли.", "tr.a.professional.2": "Единообразие: один термин — один перевод во всём тексте.",
      "tr.alts": "Другие варианты перевода", "tr.noAlts": "Других вариантов не найдено.", "tr.context": "Объяснение в контексте", "tr.more": "Подробнее",
      "tr.addMy": "В мой словарь", "tr.added": "Слово добавлено в «Мой словарь»",
      "tr.history": "История", "tr.favs": "Избранное", "tr.emptyHist": "История переводов пока пуста.", "tr.emptyFav": "В избранном пока ничего нет.", "tr.clearHist": "Очистить историю",
      "tr.clearQ": "Очистить историю переводов?", "tr.clearQText": "Все записи истории будут удалены. Избранное останется.",
      "tr.same": "Выберите разные языки", "tr.empty": "Введите текст для перевода", "tr.long": "Длинный текст переводится по частям — это может занять немного времени.",
      "tr.noVoice": "В системе нет голоса для этого языка — озвучка может не работать.", "tr.sameLangSrc": "Текст уже на языке перевода. Выберите другой язык.",
      "tr.chars": "символов", "tr.load": "Открыть", "tr.example": "Пример",
    },
    kk: {
      "tr.title": "Онлайн-", "tr.titleHl": "аудармашы", "tr.lead": "Ағылшын, орыс және қазақ тілдері. Балама нұсқалар, стильдер, дыбыстау және сөздік анықтама.",
      "tr.auto": "Тілді анықтау", "tr.l.en": "Ағылшынша", "tr.l.ru": "Орысша", "tr.l.kk": "Қазақша", "tr.detected": "Анықталған тіл: {l}",
      "tr.swap": "Тілдерді ауыстыру", "tr.translate": "Аудару", "tr.srcPh": "Мәтінді енгізіңіз немесе қойыңыз", "tr.outPh": "Аударма осында шығады",
      "tr.voice": "Дауыспен енгізу", "tr.listening": "Тыңдап тұрмын…", "tr.speak": "Дыбыстау", "tr.copy": "Көшіру", "tr.copied": "Көшірілді", "tr.clear": "Тазалау",
      "tr.fav": "Таңдаулыға", "tr.unfav": "Таңдаулыдан алу", "tr.favAdded": "Таңдаулыға қосылды", "tr.favRemoved": "Таңдаулыдан алынды",
      "tr.style": "Аударма стилі", "tr.s.literal": "Сөзбе-сөз", "tr.s.colloquial": "Ауызекі", "tr.s.formal": "Ресми-іскери", "tr.s.academic": "Академиялық", "tr.s.literary": "Көркем", "tr.s.professional": "Кәсіби",
      "tr.styleNote": "Аударма сервисі (MyMemory) стильді өзгерте алмайды. Таңдалған стиль үшін платформа табылған нұсқалардың ішінен ең қолайлысын таңдап, кеңес береді — стиль бағыт ретінде қолданылады.",
      "tr.styleVariant": "Стильге ең жақын нұсқа таңдалды", "tr.styleExpanded": "Қысқартулар толық жазылды (don't орнына do not)", "tr.styleContracted": "Ауызекі қысқартулар қолданылды",
      "tr.adv": "Стильге арналған кеңестер",
      "tr.a.literal.1": "Түпнұсқаның сөздерін дәл береді — мағынаны тексеруге ыңғайлы.", "tr.a.literal.2": "Қолданар алдында сөз тәртібін түзетіңіз.",
      "tr.a.colloquial.1": "Қысқа тіркестер, қысқартуларға болады (I'm, don't).", "tr.a.colloquial.2": "Кеңсе тілі мен ұзын оралымдардан аулақ болыңыз.",
      "tr.a.formal.1": "Қысқартусыз және сленгсіз: do not, cannot.", "tr.a.formal.2": "Сыпайы формулалар: We would like to…, Please be advised…", "tr.a.formal.3": "Толық сөйлемдер, нақты күндер, есімдер, сомалар.",
      "tr.a.academic.1": "Жақсыз құрылымдар: It is argued that…", "tr.a.academic.2": "Жалпы сөздердің орнына терминдер, эмоциясыз.", "tr.a.academic.3": "Байланыстырғыштар: however, therefore, moreover.",
      "tr.a.literary.1": "Сөзді ғана емес, бейне мен ырғақты жеткізіңіз.", "tr.a.literary.2": "Идиомалардың сөзбе-сөз аудармасын емес, баламасын іздеңіз.",
      "tr.a.professional.1": "Терминдерді сала глоссарийімен салыстырыңыз.", "tr.a.professional.2": "Біркелкілік: бүкіл мәтінде бір терминге бір аударма.",
      "tr.alts": "Аударманың басқа нұсқалары", "tr.noAlts": "Басқа нұсқа табылмады.", "tr.context": "Контекстегі түсіндірме", "tr.more": "Толығырақ",
      "tr.addMy": "Сөздігіме", "tr.added": "Сөз «Менің сөздігіме» қосылды",
      "tr.history": "Тарих", "tr.favs": "Таңдаулылар", "tr.emptyHist": "Аударма тарихы әзірге бос.", "tr.emptyFav": "Таңдаулыда әзірге ештеңе жоқ.", "tr.clearHist": "Тарихты тазалау",
      "tr.clearQ": "Аударма тарихын тазалау керек пе?", "tr.clearQText": "Тарихтағы барлық жазба жойылады. Таңдаулылар қалады.",
      "tr.same": "Әртүрлі тілдерді таңдаңыз", "tr.empty": "Аударатын мәтінді енгізіңіз", "tr.long": "Ұзын мәтін бөліктермен аударылады — біраз уақыт алуы мүмкін.",
      "tr.noVoice": "Жүйеде бұл тілге дауыс жоқ — дыбыстау жұмыс істемеуі мүмкін.", "tr.sameLangSrc": "Мәтін қазірдің өзінде аударма тілінде. Басқа тілді таңдаңыз.",
      "tr.chars": "таңба", "tr.load": "Ашу", "tr.example": "Мысал",
    },
    en: {
      "tr.title": "Online ", "tr.titleHl": "translator", "tr.lead": "English, Russian and Kazakh. Alternative versions, styles, audio and dictionary notes.",
      "tr.auto": "Detect language", "tr.l.en": "English", "tr.l.ru": "Russian", "tr.l.kk": "Kazakh", "tr.detected": "Detected: {l}",
      "tr.swap": "Swap languages", "tr.translate": "Translate", "tr.srcPh": "Type or paste text", "tr.outPh": "The translation appears here",
      "tr.voice": "Voice input", "tr.listening": "Listening…", "tr.speak": "Listen", "tr.copy": "Copy", "tr.copied": "Copied", "tr.clear": "Clear",
      "tr.fav": "Add to favourites", "tr.unfav": "Remove from favourites", "tr.favAdded": "Added to favourites", "tr.favRemoved": "Removed from favourites",
      "tr.style": "Style", "tr.s.literal": "Literal", "tr.s.colloquial": "Conversational", "tr.s.formal": "Formal business", "tr.s.academic": "Academic", "tr.s.literary": "Literary", "tr.s.professional": "Professional",
      "tr.styleNote": "The translation service (MyMemory) can't change style. For the chosen style the platform picks the most fitting of the versions found and gives advice — style is applied as guidance.",
      "tr.styleVariant": "Picked the version closest to this style", "tr.styleExpanded": "Contractions expanded (do not instead of don't)", "tr.styleContracted": "Conversational contractions used",
      "tr.adv": "Style advice",
      "tr.a.literal.1": "Keeps the original words — handy for checking meaning.", "tr.a.literal.2": "Fix the word order before using it.",
      "tr.a.colloquial.1": "Short phrases, contractions are fine (I'm, don't).", "tr.a.colloquial.2": "Avoid bureaucratic, long-winded phrasing.",
      "tr.a.formal.1": "No contractions or slang: do not, cannot.", "tr.a.formal.2": "Polite formulas: We would like to…, Please be advised…", "tr.a.formal.3": "Full sentences and exact dates, names, amounts.",
      "tr.a.academic.1": "Impersonal structures: It is argued that…", "tr.a.academic.2": "Terms instead of general words, no emotional judgement.", "tr.a.academic.3": "Linkers: however, therefore, moreover.",
      "tr.a.literary.1": "Convey imagery and rhythm, not just words.", "tr.a.literary.2": "Find equivalent idioms instead of literal versions.",
      "tr.a.professional.1": "Check terms against the field's glossary.", "tr.a.professional.2": "Consistency: one term, one translation throughout.",
      "tr.alts": "Alternative translations", "tr.noAlts": "No other versions found.", "tr.context": "Explained in context", "tr.more": "More",
      "tr.addMy": "Save word", "tr.added": "Added to My dictionary",
      "tr.history": "History", "tr.favs": "Favourites", "tr.emptyHist": "No translations yet.", "tr.emptyFav": "No favourites yet.", "tr.clearHist": "Clear history",
      "tr.clearQ": "Clear translation history?", "tr.clearQText": "All history entries will be deleted. Favourites stay.",
      "tr.same": "Choose two different languages", "tr.empty": "Enter text to translate", "tr.long": "Long text is translated in parts — this may take a moment.",
      "tr.noVoice": "Your system has no voice for this language — audio may not work.", "tr.sameLangSrc": "The text is already in the target language. Choose another one.",
      "tr.chars": "characters", "tr.load": "Open", "tr.example": "Example",
    },
  });

  const t = PK.t, esc = PK.esc, attr = PK.attr, ic = PK.icon;
  const LANGS = ["en", "ru", "kk"];
  const STYLES = ["literal", "colloquial", "formal", "academic", "literary", "professional"];
  const ADV = { literal: 2, colloquial: 2, formal: 3, academic: 3, literary: 2, professional: 2 };
  const MAX = 5000;
  const speechLang = (l) => (l === "en" ? PK.prefs().accent || "en-US" : l === "kk" ? "kk-KZ" : "ru-RU");
  const CONTR = [[/\bdon't\b/gi, "do not"], [/\bdoesn't\b/gi, "does not"], [/\bdidn't\b/gi, "did not"], [/\bcan't\b/gi, "cannot"], [/\bwon't\b/gi, "will not"], [/\bisn't\b/gi, "is not"], [/\baren't\b/gi, "are not"], [/\bwasn't\b/gi, "was not"], [/\bweren't\b/gi, "were not"], [/\bhaven't\b/gi, "have not"], [/\bhasn't\b/gi, "has not"], [/\bshouldn't\b/gi, "should not"], [/\bwouldn't\b/gi, "would not"], [/\bcouldn't\b/gi, "could not"], [/\bI'm\b/g, "I am"], [/\byou're\b/gi, "you are"], [/\bwe're\b/gi, "we are"], [/\bthey're\b/gi, "they are"], [/\bit's\b/gi, "it is"], [/\bthat's\b/gi, "that is"], [/\bI've\b/g, "I have"], [/\bwe've\b/gi, "we have"], [/\bI'll\b/g, "I will"], [/\bwe'll\b/gi, "we will"], [/\bI'd\b/g, "I would"]];
  const CONTRACT = [[/\bdo not\b/g, "don't"], [/\bdoes not\b/g, "doesn't"], [/\bcannot\b/g, "can't"], [/\bwill not\b/g, "won't"], [/\bis not\b/g, "isn't"], [/\bare not\b/g, "aren't"], [/\bI am\b/g, "I'm"], [/\bit is\b/g, "it's"], [/\bthat is\b/g, "that's"], [/\bwe are\b/g, "we're"], [/\byou are\b/g, "you're"]];
  const keepCase = (src, rep) => (src[0] === src[0].toUpperCase() ? rep[0].toUpperCase() + rep.slice(1) : rep);
  const applyRules = (s, rules) => { let changed = false; rules.forEach(([re, rep]) => { s = s.replace(re, (m) => { changed = true; return keepCase(m, rep); }); }); return { s, changed }; };

  /** pick the most fitting candidate for a style (honest: chooses among real API results) */
  function pickForStyle(style, main, alts, to) {
    const cands = [main].concat(alts || []).filter(Boolean);
    if (style === "literal" || cands.length < 2) return { text: main, picked: false };
    const score = (c) => {
      const words = c.split(/\s+/).length, len = c.length;
      const contr = (c.match(/\b\w+'(t|re|ve|ll|d|m|s)\b/gi) || []).length;
      const excl = (c.match(/!/g) || []).length;
      if (style === "colloquial") return contr * 2 - words * 0.05 + excl * 0.5;
      if (style === "formal" || style === "academic") return -contr * 2 + len * 0.01 - excl;
      if (style === "literary") return (c === main ? -0.5 : 0) + len * 0.005;
      if (style === "professional") return -contr + (c === main ? 0.3 : 0);
      return 0;
    };
    let best = main, bs = score(main) + 0.01;
    cands.forEach((c) => { const s = score(c); if (s > bs) { bs = s; best = c; } });
    return { text: best, picked: best !== main };
  }
  const lemmas = (raw) => {
    const w = String(raw || "").toLowerCase(); const c = [w];
    const add = (x) => { if (x && x.length > 1 && !c.includes(x)) c.push(x); };
    if (/ies$/.test(w)) add(w.slice(0, -3) + "y"); if (/es$/.test(w)) add(w.slice(0, -2)); if (/s$/.test(w) && !/ss$/.test(w)) add(w.slice(0, -1));
    if (/ied$/.test(w)) add(w.slice(0, -3) + "y"); if (/ed$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -1)); }
    if (/ing$/.test(w)) { add(w.slice(0, -3)); add(w.slice(0, -3) + "e"); }
    return c;
  };
  const lookup = (raw) => { for (const x of lemmas(raw)) { const w = PK.findWord(x); if (w) return w; } return null; };
  function copyText(s) {
    const done = () => PK.toast(t("tr.copied"), "copy");
    const fallback = () => { const ta = document.createElement("textarea"); ta.value = s; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) { PK.toast(t("ui.error"), "triangle-alert"); } ta.remove(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(s).then(done, fallback); else fallback();
  }

  PK.page("translator", {
    render(el) {
      const st = Object.assign({ from: "auto", to: PK.lang === "kk" ? "kk" : "ru", style: "literal" }, PK.store.get("tr_state", {}));
      if (st.from !== "auto" && !LANGS.includes(st.from)) st.from = "auto";
      if (!LANGS.includes(st.to)) st.to = "ru";
      if (!STYLES.includes(st.style)) st.style = "literal";
      let last = null, tok = 0, listening = false, tab = "history";
      const saveSt = () => PK.store.set("tr_state", { from: st.from, to: st.to, style: st.style });
      const langOpt = (sel, withAuto) => (withAuto ? `<option value="auto" ${sel === "auto" ? "selected" : ""}>${esc(t("tr.auto"))}</option>` : "") + LANGS.map((l) => `<option value="${l}" ${sel === l ? "selected" : ""}>${esc(t("tr.l." + l))}</option>`).join("");

      el.innerHTML = `<div class="page-head"><div><h1>${esc(t("tr.title"))}<span class="hl">${esc(t("tr.titleHl"))}</span></h1><p>${esc(t("tr.lead"))}</p></div></div>
        <div class="card">
          <div class="row nowrap" style="gap:8px">
            <select class="select grow" data-from aria-label="from">${langOpt(st.from, true)}</select>
            <button class="btn btn-ghost btn-icon" data-swap title="${attr(t("tr.swap"))}" aria-label="${attr(t("tr.swap"))}">${ic("arrow-right-left")}</button>
            <select class="select grow" data-to aria-label="to">${langOpt(st.to, false)}</select>
          </div>
          <div class="row mt12" style="gap:8px"><span class="small muted">${esc(t("tr.style"))}:</span><div class="chips" data-styles>${STYLES.map((s) => `<button class="chip ${st.style === s ? "on" : ""}" data-style="${s}">${esc(t("tr.s." + s))}</button>`).join("")}</div></div>
          <div class="split mt16">
            <div>
              <textarea class="textarea" data-src maxlength="${MAX}" rows="8" placeholder="${attr(t("tr.srcPh"))}" style="min-height:200px"></textarea>
              <div class="row between mt8"><div class="row" style="gap:6px"><button class="btn btn-ghost btn-sm" data-voice>${ic("mic")}<span>${esc(t("tr.voice"))}</span></button><button class="btn btn-ghost btn-sm btn-icon" data-say-src title="${attr(t("tr.speak"))}" aria-label="${attr(t("tr.speak"))}">${ic("volume-2")}</button><button class="btn btn-ghost btn-sm btn-icon" data-clear title="${attr(t("tr.clear"))}" aria-label="${attr(t("tr.clear"))}">${ic("x")}</button></div><span class="tiny muted num" data-count>0 / ${MAX}</span></div>
              <div class="tiny muted mt8" data-detected></div>
            </div>
            <div>
              <div class="card soft source-text" data-out style="min-height:200px"><span class="muted">${esc(t("tr.outPh"))}</span></div>
              <div class="row between mt8"><div class="row" style="gap:6px"><button class="btn btn-ghost btn-sm btn-icon" data-say-out title="${attr(t("tr.speak"))}" aria-label="${attr(t("tr.speak"))}" disabled>${ic("volume-2")}</button><button class="btn btn-ghost btn-sm btn-icon" data-copy title="${attr(t("tr.copy"))}" aria-label="${attr(t("tr.copy"))}" disabled>${ic("copy")}</button><button class="btn btn-ghost btn-sm btn-icon" data-fav title="${attr(t("tr.fav"))}" aria-label="${attr(t("tr.fav"))}" disabled>${ic("star")}</button></div>
                <button class="btn btn-primary" data-go>${ic("languages")}<span>${esc(t("tr.translate"))}</span></button></div>
            </div>
          </div>
          <div data-stylebox class="mt16"></div>
          <p class="tiny muted mt12" style="margin-bottom:0">${esc(t("tr.styleNote"))}</p>
        </div>
        <div class="grid g2 mt16" style="align-items:start">
          <div class="card" data-alts></div>
          <div class="card" data-ctx></div>
        </div>
        <div class="card mt16"><div class="tabs"><button class="tab on" data-tab="history">${ic("history")} ${esc(t("tr.history"))}</button><button class="tab" data-tab="favs">${ic("star")} ${esc(t("tr.favs"))}</button></div><div data-hist></div></div>`;
      const $ = (s) => el.querySelector(s);
      const src = $("[data-src]"), out = $("[data-out]");
      const effFrom = () => (st.from === "auto" ? PK.detectLang(src.value) : st.from);

      const updCount = () => { $("[data-count]").textContent = `${src.value.length} / ${MAX}`; const d = $("[data-detected]"); d.textContent = st.from === "auto" && src.value.trim() ? t("tr.detected", { l: t("tr.l." + PK.detectLang(src.value)) }) : ""; };
      src.oninput = updCount;
      src.onkeydown = (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); go(); } };
      $("[data-from]").onchange = (e) => { st.from = e.target.value; saveSt(); updCount(); };
      $("[data-to]").onchange = (e) => { st.to = e.target.value; saveSt(); };
      $("[data-swap]").onclick = () => {
        const f = effFrom();
        const newTo = f, newFrom = st.to;
        st.from = newFrom; st.to = newTo === newFrom ? (newFrom === "en" ? "ru" : "en") : newTo;
        $("[data-from]").innerHTML = langOpt(st.from, true); $("[data-to]").innerHTML = langOpt(st.to, false);
        if (last && last.out) { src.value = last.out; last = null; out.innerHTML = `<span class="muted">${esc(t("tr.outPh"))}</span>`; setOutBtns(false); $("[data-stylebox]").innerHTML = ""; }
        saveSt(); updCount();
      };
      $("[data-clear]").onclick = () => { src.value = ""; updCount(); src.focus(); };
      el.querySelectorAll("[data-style]").forEach((b) => (b.onclick = () => { st.style = b.dataset.style; saveSt(); el.querySelectorAll("[data-style]").forEach((x) => x.classList.toggle("on", x === b)); if (last) showResult(); else drawStyleBox(null); }));
      $("[data-go]").onclick = () => go();
      $("[data-say-src]").onclick = () => { const s = src.value.trim(); if (s) speakIn(s, effFrom()); };
      $("[data-say-out]").onclick = () => { if (last) speakIn(last.shown, last.to); };
      $("[data-copy]").onclick = () => { if (last) copyText(last.shown); };
      $("[data-fav]").onclick = () => toggleFav();
      $("[data-voice]").onclick = () => voice();

      function speakIn(text, lang) { const l = speechLang(lang); if (lang !== "en" && !PK.voiceFor(l)) PK.toast(t("tr.noVoice"), "info"); PK.speak(text, { lang: l }); }
      function setOutBtns(on) { ["[data-say-out]", "[data-copy]", "[data-fav]"].forEach((s) => ($(s).disabled = !on)); }
      const isFav = () => last && PK.P().favTranslations.some((f) => f.src === last.src && f.to === last.to && f.out === last.out);
      function drawFav() { const b = $("[data-fav]"); const on = isFav(); b.innerHTML = ic(on ? "star" : "star"); b.style.color = on ? "var(--pink-700)" : ""; b.title = on ? t("tr.unfav") : t("tr.fav"); b.setAttribute("aria-pressed", on ? "true" : "false"); PK.icons(b); const svg = b.querySelector("svg"); if (svg) svg.style.fill = on ? "currentColor" : "none"; }
      function toggleFav() {
        if (!last) return;
        const p = PK.P(); const i = p.favTranslations.findIndex((f) => f.src === last.src && f.to === last.to && f.out === last.out);
        if (i >= 0) { p.favTranslations.splice(i, 1); PK.toast(t("tr.favRemoved"), "star"); }
        else { p.favTranslations.unshift({ id: PK.uid(), from: last.from, to: last.to, src: last.src, out: last.out, date: new Date().toISOString() }); if (p.favTranslations.length > 200) p.favTranslations.length = 200; PK.toast(t("tr.favAdded"), "star"); }
        PK.save(); drawFav(); if (tab === "favs") drawHist();
      }

      async function voice() {
        const b = $("[data-voice]");
        if (listening) { try { PK._recognizer && PK._recognizer.stop(); } catch (e) {} return; }
        if (!PK.SR) { PK.toast(t("ui.unsupported"), "triangle-alert"); return; }
        const lang = st.from === "auto" ? (src.value.trim() ? PK.detectLang(src.value) : "en") : st.from;
        listening = true; b.innerHTML = `${ic("square")}<span>${esc(t("tr.listening"))}</span>`; PK.icons(b);
        try {
          const r = await PK.listen(speechLang(lang));
          if (!document.body.contains(src)) return;
          src.value = (src.value.trim() ? src.value.trim() + " " : "") + r.text; updCount();
        } catch (e) {
          if (document.body.contains(src) && e && e.message !== "no-speech" && e.message !== "aborted") PK.toast(e.message === "not-allowed" ? t("ui.unsupported") : t("ui.error") + ": " + e.message, "triangle-alert");
        }
        listening = false;
        if (document.body.contains(b)) { b.innerHTML = `${ic("mic")}<span>${esc(t("tr.voice"))}</span>`; PK.icons(b); }
      }

      async function go() {
        const text = src.value.trim();
        if (!text) { PK.toast(t("tr.empty"), "info"); return; }
        const from = effFrom(); let to = st.to;
        if (from === to) {
          if (st.from !== "auto") { PK.toast(t("tr.same"), "info"); return; }
          to = from === "en" ? (PK.lang === "kk" ? "kk" : "ru") : "en";
          st.to = to; $("[data-to]").innerHTML = langOpt(st.to, false); saveSt();
        }
        const my = ++tok;
        const btn = $("[data-go]"); btn.disabled = true;
        const long = text.length > 450;
        out.innerHTML = `<span class="muted">${esc(t("ui.loading"))}</span>${long ? `<div class="tiny muted mt8">${esc(t("tr.long"))}</div>` : ""}`;
        setOutBtns(false);
        try {
          const r = long ? await PK.api.translateLong(text, from, to) : await PK.api.translate(text, from, to);
          if (my !== tok || !document.body.contains(out)) return;
          last = { src: text, from, to, out: r.text || "", alts: (r.alternatives || []).filter((a) => a && a !== r.text), shown: r.text || "" };
          showResult();
          const p = PK.P();
          p.translations = p.translations.filter((h) => !(h.src === text && h.to === to));
          p.translations.unshift({ id: PK.uid(), from, to, src: text, out: last.out, style: st.style, date: new Date().toISOString() });
          if (p.translations.length > 50) p.translations.length = 50;
          PK.save();
          if (tab === "history") drawHist();
        } catch (e) {
          if (my !== tok || !document.body.contains(out)) return;
          out.innerHTML = `<div class="callout warn">${ic("triangle-alert")}<div>${esc(t("ui.offline"))}<div class="tiny mono mt8">${esc(e && e.message ? e.message : "")}</div></div></div>`;
          PK.icons(out);
        } finally { if (my === tok && document.body.contains(btn)) btn.disabled = false; }
      }

      function showResult() {
        if (!last) return;
        const pick = pickForStyle(st.style, last.out, last.alts, last.to);
        let shown = pick.text; const notes = [];
        if (pick.picked) notes.push(t("tr.styleVariant"));
        if (last.to === "en" && ["formal", "academic", "professional"].includes(st.style)) { const r = applyRules(shown, CONTR); if (r.changed) { shown = r.s; notes.push(t("tr.styleExpanded")); } }
        if (last.to === "en" && st.style === "colloquial") { const r = applyRules(shown, CONTRACT); if (r.changed) { shown = r.s; notes.push(t("tr.styleContracted")); } }
        last.shown = shown;
        out.textContent = shown;
        setOutBtns(!!shown); drawFav();
        drawStyleBox(notes);
        drawAlts(); drawCtx();
      }
      function drawStyleBox(notes) {
        const box = $("[data-stylebox]");
        if (st.style === "literal" && !(notes && notes.length)) { box.innerHTML = ""; return; }
        const adv = Array.from({ length: ADV[st.style] }, (_, i) => t(`tr.a.${st.style}.${i + 1}`));
        box.innerHTML = `<div class="callout">${ic("lightbulb")}<div><b>${esc(t("tr.adv"))}: ${esc(t("tr.s." + st.style))}</b>${notes && notes.length ? `<div class="small mt8" style="color:var(--pink-700)">${notes.map(esc).join(" · ")}</div>` : ""}<ul class="small" style="padding-left:18px;margin:6px 0 0">${adv.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div></div>`;
        PK.icons(box);
      }
      function drawAlts() {
        const box = $("[data-alts]");
        const list = last ? [last.out].concat(last.alts).filter((a, i, arr) => a && arr.indexOf(a) === i && a !== last.shown) : [];
        box.innerHTML = `<h3>${esc(t("tr.alts"))}</h3>${list.length ? `<div class="list mt8">${list.map((a, i) => `<div class="list-row"><div class="grow">${esc(a)}</div><button class="btn btn-ghost btn-sm btn-icon" data-alt-copy="${i}" aria-label="${attr(t("tr.copy"))}">${ic("copy")}</button></div>`).join("")}</div>` : `<p class="small muted mt8">${esc(last ? t("tr.noAlts") : t("tr.outPh"))}</p>`}`;
        PK.icons(box);
        box.querySelectorAll("[data-alt-copy]").forEach((b) => (b.onclick = () => copyText(list[+b.dataset.altCopy])));
      }
      function drawCtx() {
        const box = $("[data-ctx]");
        let word = null, w = null, tr = "";
        if (last) {
          const s = last.src.trim(), o = (last.shown || "").trim();
          if (last.from === "en" && /^[a-z][a-z'-]*$/i.test(s)) { word = s; w = lookup(s); tr = o; }
          else if (last.to === "en" && /^[a-z][a-z'-]*$/i.test(o)) { word = o; w = lookup(o); tr = s; }
        }
        if (!word) { box.innerHTML = `<h3>${esc(t("tr.context"))}</h3><p class="small muted mt8">${esc(t("tr.example"))}: beautiful, translate, career…</p>`; return; }
        if (w) {
          const key = PK.wordKey(w); const inDict = !!PK.findWord(key) && !String(key).startsWith("c_");
          box.innerHTML = `<h3>${esc(t("tr.context"))}</h3>
            <div class="row nowrap mt12"><div class="grow"><div class="word-en">${esc(w.en)}</div><div class="ipa">${esc(w.ipa || "")}${w.pos ? ` · ${esc(t("pos." + w.pos))}` : ""}</div></div>${PK.sayBtn(w.en)}</div>
            <p class="mt8"><b>${esc(PK.lang === "kk" && w.kk ? w.kk : w.ru || "")}</b></p>
            ${w.def ? `<p class="small"><span class="muted">${esc(t("dict.meaning"))}:</span> ${esc(w.def)}</p>` : ""}
            ${w.ex ? `<div class="card flat mt8"><b>${esc(w.ex)}</b><div class="small soft-text">${esc(PK.lang === "kk" && w.exKk ? w.exKk : w.exRu || "")}</div></div>` : ""}
            ${w.syn && w.syn.length ? `<p class="small mt8"><span class="muted">${esc(t("dict.syn"))}:</span> ${esc(w.syn.join(", "))}</p>` : ""}
            <div class="row mt12"><button class="btn btn-sm" data-more>${ic("book-a")}<span>${esc(t("tr.more"))}</span></button>${inDict ? PK.savedWordBtn(key) : ""}</div>`;
          PK.icons(box);
          box.querySelector("[data-more]").onclick = () => PK.wordModal(w);
        } else {
          const lc = word.toLowerCase();
          const exists = PK.P().custom.some((c) => String(c.en).toLowerCase() === lc);
          box.innerHTML = `<h3>${esc(t("tr.context"))}</h3><div class="row nowrap mt12"><div class="grow"><div class="word-en">${esc(word)}</div><div class="small soft-text">${esc(tr)}</div></div>${PK.sayBtn(word)}</div>
            <div class="row mt12"><button class="btn btn-sm btn-soft" data-addmy ${exists ? "disabled" : ""}>${ic(exists ? "bookmark-check" : "bookmark-plus")}<span>${esc(exists ? t("dict.saved") : t("tr.addMy"))}</span></button></div>`;
          PK.icons(box);
          const b = box.querySelector("[data-addmy]");
          b.onclick = () => {
            const tl = last.from === "en" ? last.to : last.from;
            PK.addCustomWord({ en: lc, ru: tl === "ru" ? tr : "", kk: tl === "kk" ? tr : "" });
            PK.toast(t("tr.added"), "bookmark-check"); b.disabled = true;
          };
        }
      }

      function drawHist() {
        const box = $("[data-hist]"); const p = PK.P();
        const list = tab === "history" ? p.translations : p.favTranslations;
        if (!list.length) { box.innerHTML = `<p class="small muted">${esc(tab === "history" ? t("tr.emptyHist") : t("tr.emptyFav"))}</p>`; return; }
        box.innerHTML = `<div class="list">${list.map((h) => `<div class="list-row" style="align-items:flex-start"><span class="badge">${esc(String(h.from).toUpperCase())} → ${esc(String(h.to).toUpperCase())}</span>
            <div class="grow"><div class="small" style="font-weight:600;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical">${esc(h.src)}</div><div class="small soft-text" style="overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical">${esc(h.out)}</div><div class="tiny muted">${esc(PK.fmtDate(h.date))}</div></div>
            <button class="btn btn-ghost btn-sm btn-icon" data-load="${attr(h.id)}" title="${attr(t("tr.load"))}" aria-label="${attr(t("tr.load"))}">${ic("arrow-up")}</button><button class="btn btn-ghost btn-sm btn-icon" data-del="${attr(h.id)}" title="${attr(t("ui.delete"))}" aria-label="${attr(t("ui.delete"))}">${ic("trash-2")}</button></div>`).join("")}</div>
          ${tab === "history" ? `<div class="row mt12" style="justify-content:flex-end"><button class="btn btn-ghost btn-sm btn-danger" data-clearall>${ic("trash-2")}<span>${esc(t("tr.clearHist"))}</span></button></div>` : ""}`;
        PK.icons(box);
        box.querySelectorAll("[data-load]").forEach((b) => (b.onclick = () => {
          const h = list.find((x) => x.id === b.dataset.load); if (!h) return;
          st.from = LANGS.includes(h.from) ? h.from : "auto"; st.to = LANGS.includes(h.to) ? h.to : st.to;
          $("[data-from]").innerHTML = langOpt(st.from, true); $("[data-to]").innerHTML = langOpt(st.to, false); saveSt();
          src.value = h.src; updCount();
          last = { src: h.src, from: h.from, to: h.to, out: h.out, alts: [], shown: h.out };
          showResult(); window.scrollTo({ top: 0, behavior: "smooth" });
        }));
        box.querySelectorAll("[data-del]").forEach((b) => (b.onclick = () => {
          const pp = PK.P(); const arr = tab === "history" ? pp.translations : pp.favTranslations;
          const i = arr.findIndex((x) => x.id === b.dataset.del); if (i >= 0) arr.splice(i, 1);
          PK.save(); drawHist(); if (tab === "favs") drawFav();
        }));
        const ca = box.querySelector("[data-clearall]");
        if (ca) ca.onclick = async () => { if (await PK.confirm(t("tr.clearQ"), t("tr.clearQText"))) { PK.P().translations = []; PK.save(); if (document.body.contains(box)) drawHist(); } };
      }
      el.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => { tab = b.dataset.tab; el.querySelectorAll("[data-tab]").forEach((x) => x.classList.toggle("on", x === b)); drawHist(); }));

      updCount(); drawAlts(); drawCtx(); drawHist(); drawStyleBox(null);
      return () => { tok++; PK.stopSpeak(); if (listening) { try { PK._recognizer && PK._recognizer.abort(); } catch (e) {} } };
    },
  });
})();
