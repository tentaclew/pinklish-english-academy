/* Pinklish — page "flashcards": SRS flashcards with decks, 8 modes, re-queue of hard words, session summary.
   Also exposes PK.wordPicture(w) (icon / colour swatch / digit) so other pages can reuse the same "pictures". */
(function () {
  "use strict";
  const PK = window.PK;

  PK.addStrings({
    ru: {
      "fc.titleA": "Словарные", "fc.titleB": "карточки", "fc.sub": "Интервальное повторение: слово возвращается через 1, 3, 7, 14 и 30 дней.",
      "fc.deck": "Колода", "fc.dDue": "Повторить сегодня", "fc.dLvl": "По уровню", "fc.dCat": "По категории", "fc.cards": "Карточек: {n}",
      "fc.mode": "Режим", "fc.m.audio": "Аудио → слово", "fc.m.picWord": "Картинка → слово", "fc.m.wordPic": "Слово → картинка", "fc.m.wordPron": "Слово → произношение",
      "fc.picNote": "Картинки есть не у всех слов: только у цветов, чисел и предметов со значком. В режимах с картинками в колоде остаются только такие слова.",
      "fc.size": "Карточек за сессию", "fc.emptyDeck": "В этой колоде нет подходящих слов. Выберите другую колоду или режим.",
      "fc.flipHint": "Нажмите на карточку или пробел, чтобы перевернуть", "fc.g0": "Не знаю", "fc.g1": "Сложно", "fc.g2": "Почти знаю", "fc.g3": "Знаю отлично",
      "fc.legend": "Интервалы повторения", "fc.days": "{n} дн.", "fc.listen": "Прослушайте слово", "fc.whatIs": "Что это?", "fc.left": "Осталось: {n}",
      "fc.requeue": "Слова с оценкой «Не знаю» и «Сложно» вернутся в этой же сессии.", "fc.done": "Сессия завершена", "fc.sReviewed": "Ответов",
      "fc.sKnown": "Знаю", "fc.sHard": "Трудные", "fc.hardList": "Слова для повторения", "fc.againHard": "Повторить трудные", "fc.another": "Другая колода",
      "fc.end": "Закончить", "fc.translation": "Перевод", "fc.dueNone": "Сейчас нечего повторять — все слова повторены вовремя.", "fc.myNone": "В «Моём словаре» пока нет слов.",
    },
    kk: {
      "fc.titleA": "Сөз", "fc.titleB": "карточкалары", "fc.sub": "Аралық қайталау: сөз 1, 3, 7, 14 және 30 күннен кейін қайта оралады.",
      "fc.deck": "Топтама", "fc.dDue": "Бүгін қайталау", "fc.dLvl": "Деңгей бойынша", "fc.dCat": "Санат бойынша", "fc.cards": "Карточкалар: {n}",
      "fc.mode": "Режим", "fc.m.audio": "Аудио → сөз", "fc.m.picWord": "Сурет → сөз", "fc.m.wordPic": "Сөз → сурет", "fc.m.wordPron": "Сөз → айтылым",
      "fc.picNote": "Суреттер барлық сөзде жоқ: тек түстерде, сандарда және белгішесі бар заттарда ғана бар. Суретті режимдерде топтамада тек осындай сөздер қалады.",
      "fc.size": "Бір сессиядағы карточкалар", "fc.emptyDeck": "Бұл топтамада сәйкес сөздер жоқ. Басқа топтаманы немесе режимді таңдаңыз.",
      "fc.flipHint": "Аудару үшін карточканы немесе бос орын пернесін басыңыз", "fc.g0": "Білмеймін", "fc.g1": "Қиын", "fc.g2": "Біле жаздадым", "fc.g3": "Жақсы білемін",
      "fc.legend": "Қайталау аралықтары", "fc.days": "{n} күн", "fc.listen": "Сөзді тыңдаңыз", "fc.whatIs": "Бұл не?", "fc.left": "Қалды: {n}",
      "fc.requeue": "«Білмеймін» және «Қиын» деп бағаланған сөздер осы сессияда қайта шығады.", "fc.done": "Сессия аяқталды", "fc.sReviewed": "Жауаптар",
      "fc.sKnown": "Білемін", "fc.sHard": "Қиын сөздер", "fc.hardList": "Қайталауға арналған сөздер", "fc.againHard": "Қиындарын қайталау", "fc.another": "Басқа топтама",
      "fc.end": "Аяқтау", "fc.translation": "Аудармасы", "fc.dueNone": "Қазір қайталайтын сөз жоқ — барлығы уақтылы қайталанған.", "fc.myNone": "«Менің сөздігімде» әзірге сөз жоқ.",
    },
    en: {
      "fc.titleA": "Word", "fc.titleB": "flashcards", "fc.sub": "Spaced repetition: a word comes back after 1, 3, 7, 14 and 30 days.",
      "fc.deck": "Deck", "fc.dDue": "Review today", "fc.dLvl": "By level", "fc.dCat": "By category", "fc.cards": "Cards: {n}",
      "fc.mode": "Mode", "fc.m.audio": "Audio → word", "fc.m.picWord": "Picture → word", "fc.m.wordPic": "Word → picture", "fc.m.wordPron": "Word → pronunciation",
      "fc.picNote": "Not every word has a picture: only colours, numbers and objects with an icon. Picture modes keep only those words in the deck.",
      "fc.size": "Cards per session", "fc.emptyDeck": "No suitable words in this deck. Choose another deck or mode.",
      "fc.flipHint": "Click the card or press Space to flip", "fc.g0": "Don't know", "fc.g1": "Hard", "fc.g2": "Almost", "fc.g3": "Know well",
      "fc.legend": "Review intervals", "fc.days": "{n} d", "fc.listen": "Listen to the word", "fc.whatIs": "What is it?", "fc.left": "Left: {n}",
      "fc.requeue": "Words graded “Don't know” or “Hard” come back in this session.", "fc.done": "Session complete", "fc.sReviewed": "Answers",
      "fc.sKnown": "Known", "fc.sHard": "Hard", "fc.hardList": "Words to review", "fc.againHard": "Review hard words", "fc.another": "Another deck",
      "fc.end": "Finish", "fc.translation": "Translation", "fc.dueNone": "Nothing to review right now — you are on schedule.", "fc.myNone": "My dictionary has no words yet.",
    },
  });

  const esc = (s) => PK.esc(s);

  /* ---------- pictures ---------- */
  const COLORS = { red: "#DC2626", blue: "#2563EB", green: "#16A34A", yellow: "#FACC15", black: "#111111", white: "#FFFFFF", pink: "#EC4899", purple: "#9333EA", orange: "#F97316", brown: "#8B5A2B", grey: "#9CA3AF", gray: "#9CA3AF", beige: "#E8D9B5", violet: "#8B5CF6", gold: "#D4AF37", golden: "#D4AF37", silver: "#C0C0C0", turquoise: "#40E0D0", navy: "#1E3A8A", "navy blue": "#1E3A8A", lilac: "#C8A2C8", burgundy: "#800020", cream: "#FFFDD0", coral: "#FF7F50", crimson: "#DC143C", scarlet: "#FF2400", maroon: "#800000", peach: "#FFCBA4", mint: "#98FF98", lavender: "#E6E6FA", emerald: "#50C878", ivory: "#FFFFF0", khaki: "#C3B091", "light blue": "#93C5FD", "dark blue": "#1E3A8A", "light green": "#86EFAC", "dark green": "#14532D", "sky blue": "#87CEEB", magenta: "#FF00FF", cyan: "#00FFFF", indigo: "#4B0082", olive: "#808000", "dark red": "#8B0000", nude: "#E3BC9A", fuchsia: "#FF00FF", "hot pink": "#FF69B4", "pale pink": "#FADADD", "baby pink": "#F4C2C2" };
  const NUMBERS = { zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10", eleven: "11", twelve: "12", thirteen: "13", fourteen: "14", fifteen: "15", sixteen: "16", seventeen: "17", eighteen: "18", nineteen: "19", twenty: "20", thirty: "30", forty: "40", fifty: "50", sixty: "60", seventy: "70", eighty: "80", ninety: "90", hundred: "100", "a hundred": "100", "one hundred": "100", thousand: "1000", "a thousand": "1000", "one thousand": "1000", million: "1 000 000", "a million": "1 000 000", billion: "10⁹", first: "1st", second: "2nd", third: "3rd", fourth: "4th", fifth: "5th", sixth: "6th", seventh: "7th", eighth: "8th", ninth: "9th", tenth: "10th", half: "½", "a half": "½", quarter: "¼", "a quarter": "¼", dozen: "12", "a dozen": "12", "twenty-one": "21", "one hundred and one": "101" };
  const ICONS = { apple: "apple", banana: "banana", cherry: "cherry", grape: "grape", grapes: "grape", lemon: "citrus", carrot: "carrot", egg: "egg", eggs: "egg", fish: "fish", meat: "beef", beef: "beef", chicken: "drumstick", bread: "wheat", croissant: "croissant", pizza: "pizza", cake: "cake", cookie: "cookie", biscuit: "cookie", sandwich: "sandwich", soup: "soup", salad: "salad", "ice cream": "ice-cream-cone", candy: "candy", sweets: "candy", popcorn: "popcorn", milk: "milk", coffee: "coffee", water: "glass-water", wine: "wine", beer: "beer", juice: "cup-soda", soda: "cup-soda",
    shirt: "shirt", glasses: "glasses", watch: "watch", umbrella: "umbrella", backpack: "backpack", ring: "gem", diamond: "gem",
    plane: "plane", airplane: "plane", aeroplane: "plane", car: "car", bus: "bus", train: "train-front", bicycle: "bike", bike: "bike", ship: "ship", boat: "ship", taxi: "car-taxi-front", ticket: "ticket", map: "map", suitcase: "luggage", luggage: "luggage", hotel: "hotel", tent: "tent", rocket: "rocket",
    house: "house", home: "house", bed: "bed", sofa: "sofa", lamp: "lamp", armchair: "armchair", chair: "armchair", door: "door-open", key: "key", bath: "bath", bathtub: "bath", "saucepan": "cooking-pot", pot: "cooking-pot", fridge: "refrigerator", refrigerator: "refrigerator", tv: "tv", television: "tv", phone: "phone", telephone: "phone", smartphone: "smartphone", "mobile phone": "smartphone", laptop: "laptop", computer: "monitor", camera: "camera", clock: "clock", book: "book", pen: "pen", pencil: "pencil", notebook: "notebook", scissors: "scissors", newspaper: "newspaper", letter: "mail", envelope: "mail", gift: "gift", present: "gift", money: "banknote", banknote: "banknote", wallet: "wallet", coin: "coins", coins: "coins", "credit card": "credit-card", bank: "landmark", school: "school", university: "graduation-cap", hospital: "hospital", shop: "store", store: "store", church: "church", castle: "castle", factory: "factory",
    sun: "sun", moon: "moon", star: "star", cloud: "cloud", rain: "cloud-rain", snow: "snowflake", wind: "wind", tree: "tree-pine", forest: "trees", flower: "flower", leaf: "leaf", mountain: "mountain", sea: "waves", ocean: "waves", fire: "flame", rainbow: "rainbow", storm: "cloud-lightning", lightning: "cloud-lightning", globe: "globe",
    dog: "dog", cat: "cat", bird: "bird", rabbit: "rabbit", turtle: "turtle", squirrel: "squirrel", snail: "snail", bug: "bug", insect: "bug", rat: "rat",
    heart: "heart", eye: "eye", ear: "ear", hand: "hand", brain: "brain", bone: "bone", pill: "pill", tablet: "pill", syringe: "syringe", injection: "syringe", stethoscope: "stethoscope", thermometer: "thermometer",
    trophy: "trophy", cup: "trophy", medal: "medal", dumbbell: "dumbbell", baby: "baby", music: "music", guitar: "guitar", headphones: "headphones", microphone: "mic", lock: "lock", crown: "crown", palette: "palette", brush: "brush" };

  /** returns {html, kind:"color"|"number"|"icon"} or null */
  function picture(w, size) {
    if (!w || !w.en) return null;
    size = size || 96;
    const k = String(w.en).toLowerCase().trim();
    if ((w.cat === "colors" || w.pos === "adj") && COLORS[k]) {
      return { kind: "color", id: "c:" + COLORS[k], html: `<span class="fc-swatch" style="width:${size}px;height:${size}px;background:${COLORS[k]}" role="img" aria-label="colour"></span>` };
    }
    if ((w.cat === "numbers" || w.pos === "num") && NUMBERS[k]) {
      return { kind: "number", id: "n:" + NUMBERS[k], html: `<span class="fc-digit" style="font-size:${Math.round(size * 0.7)}px">${esc(NUMBERS[k])}</span>` };
    }
    if (ICONS[k] && (!w.pos || w.pos === "noun") && w.cat !== "colors" && w.cat !== "numbers") {
      return { kind: "icon", id: "i:" + ICONS[k], html: `<span class="fc-pic" style="width:${size}px;height:${size}px">${PK.icon(ICONS[k])}</span>` };
    }
    return null;
  }
  PK.wordPicture = PK.wordPicture || picture;
  PK.hasPicture = PK.hasPicture || ((w) => !!picture(w));

  function injectCss() {
    if (document.getElementById("pk-css-flashcards")) return;
    const st = document.createElement("style");
    st.id = "pk-css-flashcards";
    st.textContent = `
      .fc-swatch{display:inline-block;border-radius:20px;border:1px solid var(--line-2);box-shadow:inset 0 0 0 4px rgba(255,255,255,.35)}
      .fc-digit{font-family:var(--font-display);font-weight:600;line-height:1;color:var(--pink-700);font-variant-numeric:tabular-nums}
      .fc-pic{display:inline-grid;place-items:center;color:var(--pink-700)}
      .fc-pic .ic{width:100%;height:100%;stroke-width:1.3}
      .fc-deck{text-align:left;width:100%;cursor:pointer}
      .fc-deck.on{border-color:var(--pink-700);background:var(--pink-50)}
      .fc-big{font-family:var(--font-display);font-weight:600;font-size:clamp(24px,5.5vw,40px);line-height:1.2;word-break:break-word}
      .fc-mid{font-size:clamp(16px,3.6vw,22px);font-weight:600;line-height:1.35;word-break:break-word}
      .fc-grades{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;max-width:620px;margin:20px auto 0}
      .fc-grades .btn{height:auto;min-height:48px;padding:8px;white-space:normal;flex-direction:column;gap:2px;line-height:1.2}
      .fc-grades .btn .kbd{margin-top:2px}
      @media (max-width:640px){.fc-grades{grid-template-columns:repeat(2,minmax(0,1fr))}.flip{aspect-ratio:4/3}}
      .fc-legend{display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center}
      .flip-face{overflow:hidden}
    `;
    document.head.appendChild(st);
  }

  const MODES = [
    { id: "en-ru", label: () => "EN → RU" },
    { id: "ru-en", label: () => "RU → EN" },
    { id: "en-kk", label: () => "EN → KK", need: (w) => !!w.kk },
    { id: "kk-en", label: () => "KK → EN", need: (w) => !!w.kk },
    { id: "audio", label: () => PK.t("fc.m.audio") },
    { id: "pic-word", label: () => PK.t("fc.m.picWord"), need: (w) => !!picture(w), pic: true },
    { id: "word-pic", label: () => PK.t("fc.m.wordPic"), need: (w) => !!picture(w), pic: true },
    { id: "word-pron", label: () => PK.t("fc.m.wordPron"), need: (w) => !!(w.ipa || w.pr) },
  ];

  PK.page("flashcards", {
    render(el, params) {
      injectCss();
      const me = PK.me();
      const words = PK.words || [];
      const cats = Array.from(new Set(words.map((w) => w.cat).filter(Boolean))).sort((a, b) => PK.t("cat." + a).localeCompare(PK.t("cat." + b)));
      const p0 = params && params[0];
      const cfg = { deck: p0 === "due" ? "due" : p0 === "my" ? "my" : "my", lvl: (me && me.level) || "A1", cat: cats[0] || "", mode: "en-ru", size: 20 };
      if (!p0 && !PK.P().myWords.length) cfg.deck = PK.srs.due().length ? "due" : "lvl";
      if (!PK.LEVEL_IDS.includes(cfg.lvl)) cfg.lvl = "A1";

      let onKey = null;
      const keyHandler = (e) => {
        if (!onKey || !document.body.contains(el)) return;
        if (document.querySelector(".overlay")) return;
        const tg = e.target && e.target.tagName;
        if (tg === "INPUT" || tg === "TEXTAREA" || tg === "SELECT") return;
        onKey(e);
      };
      document.addEventListener("keydown", keyHandler);

      const myWords = () => PK.P().myWords.map((k) => { const w = PK.findWord(k); if (!w) return null; return w.ru || !w.kk ? w : Object.assign({}, w, { ru: w.kk }); }).filter((w) => w && w.en);
      const dueWords = () => PK.srs.due().map((k) => PK.findWord(k)).filter((w) => w && w.en);
      function deckWords(kind) {
        kind = kind || cfg.deck;
        if (kind === "my") return myWords();
        if (kind === "due") return dueWords();
        if (kind === "lvl") return PK.wordsBy(cfg.lvl);
        if (kind === "cat") return cfg.cat ? PK.wordsBy(null, cfg.cat) : [];
        return [];
      }
      const modeDef = () => MODES.find((m) => m.id === cfg.mode) || MODES[0];
      const usable = (list) => { const m = modeDef(); return m.need ? list.filter(m.need) : list; };

      function legend() {
        return `<div class="fc-legend small muted"><span>${esc(PK.t("fc.legend"))}:</span>${PK.SRS_DAYS.map((d) => `<span class="badge">${esc(PK.t("fc.days", { n: d }))}</span>`).join("")}</div>`;
      }

      /* ---------- chooser ---------- */
      function drawChooser() {
        onKey = null;
        const dCount = (k) => deckWords(k).length;
        const deckBtn = (id, icon, title, extra) => `<div class="card flat fc-deck ${cfg.deck === id ? "on" : ""}" data-deck="${id}" role="button" tabindex="0">
            <div class="row nowrap"><span class="ic-box" style="width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:var(--surface-2);color:var(--pink-700)">${PK.icon(icon)}</span>
            <div class="grow"><b>${esc(title)}</b><div class="small muted" data-count="${id}">${esc(PK.t("fc.cards", { n: dCount(id) }))}</div></div></div>${extra || ""}</div>`;
        el.innerHTML = `
          <div class="page-head"><div><h1>${esc(PK.t("fc.titleA"))} <span class="hl">${esc(PK.t("fc.titleB"))}</span></h1><p>${esc(PK.t("fc.sub"))}</p></div></div>
          <div class="card mb16">
            <div class="card-head"><h3>${PK.icon("layers")} ${esc(PK.t("fc.deck"))}</h3></div>
            <div class="grid g2" data-decks>
              ${deckBtn("my", "bookmark-heart", PK.t("nav.mywords"))}
              ${deckBtn("due", "history", PK.t("fc.dDue"))}
              ${deckBtn("lvl", "layers", PK.t("fc.dLvl"), `<select class="select mt12" data-lvl aria-label="${PK.attr(PK.t("ui.level"))}">${PK.LEVEL_IDS.map((l) => `<option value="${l}"${cfg.lvl === l ? " selected" : ""}>${l} · ${esc(PK.level(l).name)}</option>`).join("")}</select>`)}
              ${deckBtn("cat", "folder-open", PK.t("fc.dCat"), `<select class="select mt12" data-cat aria-label="${PK.attr(PK.t("ui.category"))}">${cats.length ? cats.map((c) => `<option value="${PK.attr(c)}"${cfg.cat === c ? " selected" : ""}>${esc(PK.t("cat." + c))}</option>`).join("") : `<option value="">—</option>`}</select>`)}
            </div>
          </div>
          <div class="card mb16">
            <div class="card-head"><h3>${PK.icon("shuffle")} ${esc(PK.t("fc.mode"))}</h3></div>
            <div class="chips" data-modes>${MODES.map((m) => `<button class="chip ${cfg.mode === m.id ? "on" : ""}" data-mode="${m.id}">${m.pic ? PK.icon("image") : ""}${esc(m.label())}</button>`).join("")}</div>
            <p class="small muted mt12">${esc(PK.t("fc.picNote"))}</p>
          </div>
          <div class="card">
            <div class="row between">
              <div class="field" style="min-width:180px"><label for="fc-size">${esc(PK.t("fc.size"))}</label>
                <select class="select" id="fc-size" data-size>${[10, 20, 30, 50, 0].map((n) => `<option value="${n}"${cfg.size === n ? " selected" : ""}>${n ? n : esc(PK.t("ui.all"))}</option>`).join("")}</select></div>
              <div class="stack" style="align-items:flex-end;gap:6px"><span class="small soft-text" data-avail></span><button class="btn btn-primary btn-lg" data-start>${PK.icon("play")}${esc(PK.t("ui.start"))}</button></div>
            </div>
            <div class="mt16">${legend()}</div>
          </div>`;
        PK.icons(el);
        const sync = () => {
          el.querySelectorAll("[data-deck]").forEach((d) => d.classList.toggle("on", d.dataset.deck === cfg.deck));
          el.querySelectorAll("[data-mode]").forEach((d) => d.classList.toggle("on", d.dataset.mode === cfg.mode));
          ["lvl", "cat"].forEach((k) => { const c = el.querySelector(`[data-count="${k}"]`); if (c) c.textContent = PK.t("fc.cards", { n: deckWords(k).length }); });
          const n = usable(deckWords()).length;
          const av = el.querySelector("[data-avail]");
          let msg = "";
          if (!n) msg = cfg.deck === "due" && !dueWords().length ? PK.t("fc.dueNone") : cfg.deck === "my" && !myWords().length ? PK.t("fc.myNone") : PK.t("fc.emptyDeck");
          else msg = PK.t("fc.cards", { n: cfg.size ? Math.min(cfg.size, n) : n });
          av.textContent = msg;
          el.querySelector("[data-start]").disabled = !n;
        };
        el.querySelector("[data-decks]").addEventListener("click", (e) => {
          if (e.target.closest("select")) return;
          const d = e.target.closest("[data-deck]"); if (!d) return;
          cfg.deck = d.dataset.deck; sync();
        });
        el.querySelector("[data-decks]").addEventListener("keydown", (e) => {
          if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-deck]")) { e.preventDefault(); cfg.deck = e.target.dataset.deck; sync(); }
        });
        el.querySelector("[data-lvl]").onchange = (e) => { cfg.lvl = e.target.value; cfg.deck = "lvl"; sync(); };
        el.querySelector("[data-cat]").onchange = (e) => { cfg.cat = e.target.value; cfg.deck = "cat"; sync(); };
        el.querySelector("[data-modes]").onclick = (e) => { const b = e.target.closest("[data-mode]"); if (!b) return; cfg.mode = b.dataset.mode; sync(); };
        el.querySelector("[data-size]").onchange = (e) => { cfg.size = +e.target.value; sync(); };
        el.querySelector("[data-start]").onclick = () => {
          let list = usable(deckWords());
          if (cfg.deck !== "due") list = PK.shuffle(list);
          if (cfg.size) list = list.slice(0, cfg.size);
          if (list.length) startSession(list);
        };
        sync();
      }

      /* ---------- session ---------- */
      function faces(w) {
        const tr = (field) => esc(String(w[field] || "").split(/;/)[0]);
        const enBlock = `<div class="fc-big">${esc(w.en)}</div>${w.ipa ? `<div class="ipa">${esc(w.ipa)}</div>` : ""}`;
        const trBlock = (f) => `<div class="fc-mid">${tr(f) || "—"}</div>`;
        const pic = picture(w, 110);
        const ruOrKk = PK.lang === "kk" && w.kk ? "kk" : "ru";
        switch (cfg.mode) {
          case "ru-en": return [trBlock("ru"), enBlock + PK.sayBtn(w.en, "en-US")];
          case "en-kk": return [enBlock, trBlock("kk")];
          case "kk-en": return [trBlock("kk"), enBlock + PK.sayBtn(w.en, "en-US")];
          case "audio": return [`<button class="btn btn-soft btn-lg" data-say="${PK.attr(w.en)}">${PK.icon("volume-2")}${esc(PK.t("fc.listen"))}</button><button class="btn btn-ghost btn-sm" data-say-slow="${PK.attr(w.en)}">${PK.icon("snail")}${esc(PK.t("ui.slow"))}</button>`, enBlock + trBlock(ruOrKk)];
          case "pic-word": return [(pic ? pic.html : "") + `<div class="small muted">${esc(PK.t("fc.whatIs"))}</div>`, enBlock + trBlock(ruOrKk)];
          case "word-pic": return [enBlock, (pic ? pic.html : "") + `<div class="small soft-text">${tr(ruOrKk)}</div>`];
          case "word-pron": return [enBlock.replace(/<div class="ipa">.*<\/div>/, ""), `<div class="fc-big">${esc(w.ipa || "")}</div>${w.pr ? `<div class="fc-mid soft-text">${esc(w.pr)}</div>` : ""}<div class="row" style="justify-content:center">${PK.sayBtn(w.en, "en-US")}<button class="say" type="button" data-say="${PK.attr(w.en)}" data-lang="en-GB" title="UK">${PK.icon("audio-lines")}</button></div>`];
          default: return [enBlock, trBlock("ru")];
        }
      }

      function startSession(list) {
        const queue = list.slice();
        const requeued = {};
        const res = { total: 0, known: 0, hard: new Map(), unique: new Set() };
        let cur = null, flipped = false;

        function next() {
          if (!queue.length) return summary();
          cur = queue.shift(); flipped = false;
          const [front, back] = faces(cur);
          el.innerHTML = `
            <div class="page-head"><div><h1>${esc(PK.t("fc.titleA"))} <span class="hl">${esc(PK.t("fc.titleB"))}</span></h1><p>${esc(modeDef().label())}</p></div>
              <div class="actions"><button class="btn btn-ghost" data-end>${PK.icon("x")}${esc(PK.t("fc.end"))}</button></div></div>
            <div class="row between mb16" style="max-width:620px;margin-left:auto;margin-right:auto"><span class="small muted num">${esc(PK.t("fc.left", { n: queue.length + 1 }))}</span><span class="small muted">${cur.lvl ? `<span class="lvl">${esc(cur.lvl)}</span>` : ""}</span></div>
            <div class="flip" data-flip tabindex="0" role="button" aria-label="${PK.attr(PK.t("fc.flipHint"))}">
              <div class="flip-inner"><div class="flip-face front">${front}</div><div class="flip-face back">${back}</div></div>
            </div>
            <p class="center small muted mt12">${esc(PK.t("fc.flipHint"))}</p>
            <div class="fc-grades" data-grades>
              ${[0, 1, 2, 3].map((g) => `<button class="btn ${g === 3 ? "btn-primary" : g === 2 ? "btn-soft" : ""}" data-g="${g}" disabled><span>${esc(PK.t("fc.g" + g))}</span><span class="kbd">${g + 1}</span></button>`).join("")}
            </div>
            <p class="center tiny muted mt12">${esc(PK.t("fc.requeue"))}</p>
            <div class="mt12">${legend()}</div>`;
          PK.icons(el);
          const card = el.querySelector("[data-flip]");
          card.addEventListener("click", (e) => {
            if (e.target.closest("[data-say]")) return;
            const slow = e.target.closest("[data-say-slow]");
            if (slow) { PK.speak(slow.dataset.saySlow, { rate: 0.6 }); return; }
            flip();
          });
          el.querySelector("[data-grades]").onclick = (e) => { const b = e.target.closest("[data-g]"); if (b && !b.disabled) grade(+b.dataset.g); };
          el.querySelector("[data-end]").onclick = () => (res.total ? summary() : drawChooser());
          if (cfg.mode === "audio") setTimeout(() => { if (cur && document.body.contains(card)) PK.speak(cur.en); }, 250);
        }

        function flip() {
          const card = el.querySelector("[data-flip]"); if (!card) return;
          flipped = !flipped;
          card.classList.toggle("flipped", flipped);
          if (flipped) {
            el.querySelectorAll("[data-g]").forEach((b) => (b.disabled = false));
            if (cfg.mode === "word-pron" || cfg.mode === "ru-en" || cfg.mode === "kk-en") PK.speak(cur.en);
          }
        }

        function grade(g) {
          if (!cur || !flipped) return;
          const w = cur; const key = PK.wordKey(w);
          PK.srs.grade(key, g);
          const ok = g >= 2;
          const mistake = g === 0 ? { cat: "words", q: w.en, given: PK.t("fc.g0"), correct: String(w.ru || w.kk || "").split(/[,;]/)[0].trim(), explain: "", example: w.ex || "", wordKey: key }
            : ok ? { q: w.en } : null;
          PK.answer("vocabulary", ok, mistake);
          res.total++; res.unique.add(key);
          if (ok) res.known++;
          else {
            res.hard.set(key, w);
            requeued[key] = (requeued[key] || 0) + 1;
            if (requeued[key] <= 3) queue.splice(Math.min(queue.length, g === 0 ? 2 : 4), 0, w);
          }
          next();
        }

        function summary() {
          onKey = null;
          PK.stopSpeak();
          const xp = res.known;
          if (xp > 0) PK.award(xp, "vocabulary");
          const pct = res.total ? Math.round((res.known / res.total) * 100) : 0;
          const hard = Array.from(res.hard.values());
          el.innerHTML = `
            <div class="page-head"><div><h1>${esc(PK.t("fc.titleA"))} <span class="hl">${esc(PK.t("fc.titleB"))}</span></h1><p>${esc(PK.t("fc.done"))}</p></div></div>
            <div class="card pad-lg">
              <div class="row" style="justify-content:center;gap:32px">
                ${PK.ring(pct, 132, pct + "%", res.known + " / " + res.total)}
                <div class="grid g3" style="min-width:240px;flex:1;max-width:460px">
                  <div class="stat"><div class="label">${esc(PK.t("fc.sReviewed"))}</div><div class="value">${res.total}</div></div>
                  <div class="stat"><div class="label">${esc(PK.t("fc.sKnown"))}</div><div class="value">${res.known}</div></div>
                  <div class="stat"><div class="label">${esc(PK.t("fc.sHard"))}</div><div class="value">${hard.length}</div></div>
                </div>
              </div>
              ${hard.length ? `<div class="divider"></div><h3 class="mb8">${esc(PK.t("fc.hardList"))}</h3><div class="chips">${hard.map((w) => `<button class="chip" data-word="${PK.attr(PK.wordKey(w))}">${esc(w.en)}</button>`).join("")}</div>` : ""}
              <p class="center soft-text mt16">${esc(PK.motivation())}</p>
              <div class="row mt16" style="justify-content:center">
                ${hard.length ? `<button class="btn btn-soft" data-hard>${PK.icon("rotate-ccw")}${esc(PK.t("fc.againHard"))}</button>` : ""}
                <button class="btn btn-primary" data-another>${PK.icon("layers")}${esc(PK.t("fc.another"))}</button>
              </div>
              <div class="mt16">${legend()}</div>
            </div>`;
          PK.icons(el);
          if (pct >= 80 && res.total >= 5) PK.confetti();
          const hb = el.querySelector("[data-hard]"); if (hb) hb.onclick = () => startSession(PK.shuffle(hard));
          el.querySelector("[data-another]").onclick = drawChooser;
          el.querySelectorAll("[data-word]").forEach((b) => (b.onclick = () => PK.wordModal(res.hard.get(b.dataset.word) || b.dataset.word)));
        }

        onKey = (e) => {
          if (!cur) return;
          if (e.key === " " || e.code === "Space" || e.key === "Enter") {
            if (e.target && e.target.closest && e.target.closest("button:not([data-flip])") && e.key === "Enter") return;
            e.preventDefault(); flip(); return;
          }
          const n = parseInt(e.key, 10);
          if (n >= 1 && n <= 4 && flipped) { e.preventDefault(); grade(n - 1); }
        };
        next();
      }

      drawChooser();
      return () => { onKey = null; document.removeEventListener("keydown", keyHandler); PK.stopSpeak(); };
    },
  });
})();
