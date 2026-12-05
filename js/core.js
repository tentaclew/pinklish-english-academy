/* Pinklish — core: storage, accounts, progress, i18n, speech, router, UI helpers, exercise engine.
   Everything is a global namespace `PK` so the site works from file:// and from GitHub Pages. */
(function () {
  "use strict";
  const PK = (window.PK = window.PK || {});

  /* ================= utils ================= */
  PK.esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  PK.attr = PK.esc;
  PK.uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  PK.shuffle = (a) => { const r = (a || []).slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  PK.sample = (a, n) => PK.shuffle(a).slice(0, n);
  PK.pick = (a) => a[Math.floor(Math.random() * a.length)];
  PK.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  PK.dayKey = (d) => { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  PK.today = () => PK.dayKey();
  PK.addDays = (n, from) => { const d = from ? new Date(from) : new Date(); d.setDate(d.getDate() + n); return d; };
  PK.fmtDur = (sec) => { sec = Math.round(sec || 0); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return h ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`; };
  PK.fmtDate = (iso) => { try { return new Date(iso).toLocaleDateString(PK.lang === "en" ? "en-GB" : PK.lang === "kk" ? "kk-KZ" : "ru-RU", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return iso; } };
  PK.fmtNum = (n) => Number(n || 0).toLocaleString("ru-RU");
  /** normalise an answer for comparison */
  PK.norm = (s) => String(s || "").toLowerCase().replace(/ё/g, "е").replace(/[’‘`´]/g, "'").replace(/[.,!?;:"«»()\-–—]/g, " ").replace(/\s+/g, " ").trim();
  PK.same = (a, b) => { const A = PK.norm(a); return (Array.isArray(b) ? b : [b]).some((x) => PK.norm(x) === A); };
  /** Levenshtein distance — used to forgive one-letter typos */
  PK.lev = (a, b) => { a = PK.norm(a); b = PK.norm(b); const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let prev = Array.from({ length: n + 1 }, (_, i) => i); for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; } return prev[n]; };
  PK.debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  PK.$ = (sel, root) => (root || document).querySelector(sel);
  PK.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ================= storage ================= */
  const mem = {};
  PK.store = {
    get(key, def) { try { const v = localStorage.getItem("pk_" + key); return v == null ? (mem[key] !== undefined ? mem[key] : def) : JSON.parse(v); } catch (e) { return mem[key] !== undefined ? mem[key] : def; } },
    set(key, val) { mem[key] = val; try { localStorage.setItem("pk_" + key, JSON.stringify(val)); } catch (e) { /* private mode: keep in memory */ } },
    del(key) { delete mem[key]; try { localStorage.removeItem("pk_" + key); } catch (e) {} },
  };

  /* ================= i18n ================= */
  PK.I18N = PK.I18N || { ru: {}, kk: {}, en: {} };
  PK.addStrings = (obj) => { ["ru", "kk", "en"].forEach((l) => Object.assign((PK.I18N[l] = PK.I18N[l] || {}), obj[l] || {})); };
  PK.lang = PK.store.get("lang", "ru");
  /** UI string by key, with {name} placeholders */
  PK.t = (key, vars) => {
    let s = (PK.I18N[PK.lang] && PK.I18N[PK.lang][key]) || PK.I18N.ru[key] || key;
    if (vars) Object.keys(vars).forEach((k) => (s = s.split("{" + k + "}").join(vars[k])));
    return s;
  };
  /** pick a title-like string from {ru, kk, en} by UI language */
  PK.L = (o) => { if (o == null) return ""; if (typeof o === "string") return o; if (PK.lang === "kk") return o.kk || o.ru || o.en || ""; if (PK.lang === "en") return o.en || o.ru || ""; return o.ru || o.en || o.kk || ""; };
  /** translation of learning material into the learner's support language (never English) */
  PK.T = (o) => { if (o == null) return ""; if (typeof o === "string") return o; return PK.lang === "kk" ? (o.kk || o.ru || "") : (o.ru || o.kk || o.en || ""); };
  PK.setLang = (l) => { PK.lang = l; PK.store.set("lang", l); document.documentElement.lang = l; PK.renderShell(); PK.router.render(); };

  /* ================= levels ================= */
  PK.LEVEL_IDS = ["A0", "A1", "A2", "B1", "B2", "C1", "C2"];
  PK.LEVELS = [
    { id: "A0", name: "Starter", ru: "Начальный старт", kk: "Бастапқы деңгей" },
    { id: "A1", name: "Beginner", ru: "Начинающий", kk: "Бастаушы" },
    { id: "A2", name: "Elementary", ru: "Элементарный", kk: "Қарапайым" },
    { id: "B1", name: "Intermediate", ru: "Средний", kk: "Орта" },
    { id: "B2", name: "Upper Intermediate", ru: "Выше среднего", kk: "Ортадан жоғары" },
    { id: "C1", name: "Advanced", ru: "Продвинутый", kk: "Жоғары" },
    { id: "C2", name: "Proficiency", ru: "Профессиональный", kk: "Кәсіби" },
  ];
  PK.levelIdx = (id) => Math.max(0, PK.LEVEL_IDS.indexOf(id));
  PK.level = (id) => PK.LEVELS[PK.levelIdx(id)];

  /* ================= accounts (demo, stored in this browser) ================= */
  const SEED_VERSION = 3;
  function seedUsers() {
    const now = new Date().toISOString();
    return [
      { id: "t1", role: "teacher", login: "teacher", password: "teacher123", name: "Преподаватель группы ШТҚ-222", group: "ШТҚ-222", level: "C2", plan: "premium", color: "#9D174D", createdAt: now },
      { id: "s1", role: "student", login: "akbota", password: "akbota2026", name: "Кенжеғұл Ақбота", group: "ШТҚ-222", level: "B2", plan: "premium", color: "#BE185D", founder: true, createdAt: now },
      { id: "s2", role: "student", login: "aruzhan", password: "student123", name: "Аружан Серікқызы", group: "ШТҚ-222", level: "A1", plan: "free", color: "#DB2777", createdAt: now },
      { id: "s3", role: "student", login: "dana", password: "student123", name: "Дана Ермекова", group: "ШТҚ-222", level: "A2", plan: "plus", color: "#C026D3", createdAt: now },
      { id: "s4", role: "student", login: "madina", password: "student123", name: "Мадина Әлібекова", group: "ШТҚ-222", level: "B1", plan: "plus", color: "#E11D48", createdAt: now },
      { id: "s5", role: "student", login: "aigerim", password: "student123", name: "Айгерім Нұрланқызы", group: "ШТҚ-222", level: "A0", plan: "free", color: "#9333EA", createdAt: now },
      { id: "s6", role: "student", login: "tomiris", password: "student123", name: "Томирис Бекболатова", group: "ШТҚ-222", level: "C1", plan: "premium", color: "#BE123C", createdAt: now },
    ];
  }
  function seedProgress(u) {
    // plausible history so the teacher dashboard is not empty in a demo
    if (u.role !== "student" || u.id === "s5") return;
    const p = blankProgress();
    const lvl = PK.levelIdx(u.level);
    const days = 6 + lvl * 4;
    for (let i = days; i >= 0; i--) {
      if (Math.random() < 0.18 && i > 1) continue;
      const k = PK.dayKey(PK.addDays(-i));
      const min = 8 + Math.round(Math.random() * 30);
      p.days[k] = { min, xp: min * 6, tasks: Math.round(min / 2) };
      p.xp += min * 6; p.tasks += Math.round(min / 2);
    }
    p.streak = 3 + lvl; p.lastDay = PK.today();
    p.stats = { vocabulary: { ok: 40 + lvl * 30, total: 52 + lvl * 34 }, grammar: { ok: 20 + lvl * 15, total: 30 + lvl * 18 }, reading: { ok: 8 + lvl * 6, total: 11 + lvl * 7 }, listening: { ok: 6 + lvl * 5, total: 10 + lvl * 6 }, writing: { ok: 3 + lvl * 2, total: 5 + lvl * 3 }, speaking: { ok: 4 + lvl * 3, total: 7 + lvl * 4 }, translation: { ok: 2 + lvl * 4, total: 4 + lvl * 5 } };
    for (let i = 0; i < lvl; i++) p.exams.push({ id: PK.uid(), level: PK.LEVEL_IDS[i], score: 82 + Math.round(Math.random() * 15), date: PK.addDays(-(lvl - i) * 9).toISOString(), passed: true });
    p.achievements = { first_step: PK.addDays(-days).toISOString() };
    p.seedLearned = 30 + lvl * 60;
    PK.store.set("prog_" + u.id, p);
  }
  PK.users = () => {
    let list = PK.store.get("users", null);
    if (!list || PK.store.get("seed_v", 0) < SEED_VERSION) {
      list = seedUsers();
      PK.store.set("users", list);
      PK.store.set("seed_v", SEED_VERSION);
      list.forEach(seedProgress);
    }
    return list;
  };
  PK.saveUsers = (list) => PK.store.set("users", list);
  PK.userById = (id) => PK.users().find((u) => u.id === id);
  PK.me = () => { const id = PK.store.get("session", null); return id ? PK.userById(id) || null : null; };
  PK.isTeacher = () => { const m = PK.me(); return !!m && m.role === "teacher"; };
  PK.login = (login, password) => {
    const u = PK.users().find((x) => x.login.toLowerCase() === String(login).trim().toLowerCase());
    if (!u || u.password !== password) return null;
    PK.store.set("session", u.id);
    return u;
  };
  PK.logout = () => { PK.store.del("session"); PK.resetCache(); location.hash = "#/"; PK.boot(); };
  PK.createUser = (data) => {
    const list = PK.users();
    if (list.some((u) => u.login.toLowerCase() === String(data.login).toLowerCase())) throw new Error(PK.t("err.loginTaken"));
    const colors = ["#BE185D", "#DB2777", "#C026D3", "#E11D48", "#9333EA", "#BE123C", "#A21CAF"];
    const u = Object.assign({ id: "u" + PK.uid(), role: "student", group: "ШТҚ-222", level: "A0", plan: "free", color: PK.pick(colors), createdAt: new Date().toISOString() }, data);
    list.push(u); PK.saveUsers(list); return u;
  };
  PK.updateUser = (id, patch) => { const list = PK.users(); const u = list.find((x) => x.id === id); if (!u) return null; Object.assign(u, patch); PK.saveUsers(list); return u; };
  PK.deleteUser = (id) => { PK.saveUsers(PK.users().filter((u) => u.id !== id)); PK.store.del("prog_" + id); };
  PK.teacher = () => PK.users().find((u) => u.role === "teacher");
  PK.initials = (name) => String(name || "?").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  PK.avatar = (u, cls) => `<span class="avatar ${cls || ""}" style="background:${PK.attr((u && u.color) || "#BE185D")}">${PK.esc(PK.initials(u && u.name))}</span>`;

  /* plans (demo subscription) */
  PK.PLANS = [
    { id: "free", name: "Free", price: 0 },
    { id: "plus", name: "Plus", price: 2990 },
    { id: "premium", name: "Premium", price: 4990 },
  ];
  PK.planRank = (id) => ({ free: 0, plus: 1, premium: 2 }[id] || 0);
  PK.hasPlan = (id) => { const m = PK.me(); if (!m) return false; if (m.role === "teacher") return true; return PK.planRank(m.plan) >= PK.planRank(id); };
  /** may the current user open this CEFR level? (teacher: all; student: up to assigned level) */
  PK.canLevel = (lid) => { const m = PK.me(); if (!m) return false; if (m.role === "teacher") return true; return PK.levelIdx(lid) <= PK.levelIdx(m.level); };

  /* ================= progress ================= */
  function blankProgress() {
    return {
      xp: 0, tasks: 0, streak: 0, lastDay: null, goal: 15,
      days: {}, words: {}, myWords: [], custom: [], lessons: {}, videos: {}, stats: {}, skillXp: {},
      exams: [], mistakes: [], achievements: {}, games: {}, translations: [], favTranslations: [], terms: [], notes: {}, diagnostic: null,
    };
  }
  PK.blankProgress = blankProgress;
  let progCache = null, progFor = null;
  PK.P = () => {
    const m = PK.me(); if (!m) return blankProgress();
    if (progFor !== m.id || !progCache) { progCache = Object.assign(blankProgress(), PK.store.get("prog_" + m.id, {})); progFor = m.id; }
    return progCache;
  };
  PK.progressOf = (id) => Object.assign(blankProgress(), PK.store.get("prog_" + id, {}));
  PK.save = () => { const m = PK.me(); if (m && progCache && progFor === m.id) PK.store.set("prog_" + m.id, progCache); };
  PK.resetCache = () => { progCache = null; progFor = null; };

  function touchDay() {
    const p = PK.P(); const k = PK.today();
    if (!p.days[k]) p.days[k] = { min: 0, xp: 0, tasks: 0 };
    if (p.lastDay !== k) {
      const y = PK.dayKey(PK.addDays(-1));
      p.streak = p.lastDay === y ? (p.streak || 0) + 1 : 1;
      p.lastDay = k;
    }
    return p.days[k];
  }
  PK.SKILLS = ["reading", "writing", "speaking", "listening", "grammar", "vocabulary", "translation"];
  /** give XP for a skill */
  PK.award = (xp, skill, quiet) => {
    if (!PK.me()) return;
    const p = PK.P(); const d = touchDay();
    xp = Math.max(0, Math.round(xp || 0));
    p.xp += xp; d.xp += xp;
    if (skill) p.skillXp[skill] = (p.skillXp[skill] || 0) + xp;
    PK.save(); PK.checkAchievements();
    if (!quiet && xp > 0) PK.toast(`+${xp} XP`, "sparkles");
    PK.refreshTopbar && PK.refreshTopbar();
  };
  /** record an answer (accuracy stats). mistake: optional object for "работа над ошибками" */
  PK.answer = (skill, ok, mistake) => {
    if (!PK.me()) return;
    const p = PK.P(); const d = touchDay();
    const s = (p.stats[skill] = p.stats[skill] || { ok: 0, total: 0 });
    s.total++; if (ok) s.ok++;
    p.tasks++; d.tasks++;
    if (!ok && mistake) PK.addMistake(mistake);
    if (ok && mistake && mistake.q) PK.mistakeHit(mistake.q);
    PK.save(); PK.checkAchievements();
  };
  PK.MISTAKE_CATS = ["words", "translation", "grammar", "spelling", "listening", "pronunciation"];
  PK.addMistake = (m) => {
    const p = PK.P();
    const ex = p.mistakes.find((x) => !x.fixed && x.q === m.q);
    if (ex) { ex.count = (ex.count || 1) + 1; ex.date = new Date().toISOString(); ex.streak = 0; ex.given = m.given; }
    else p.mistakes.unshift(Object.assign({ id: PK.uid(), date: new Date().toISOString(), count: 1, streak: 0, fixed: false, cat: "words" }, m));
    if (p.mistakes.length > 400) p.mistakes.length = 400;
    PK.save();
  };
  /** a correct answer on a question that was once a mistake: 2 in a row marks it fixed */
  PK.mistakeHit = (q) => { const p = PK.P(); const ex = p.mistakes.find((x) => !x.fixed && x.q === q); if (ex) { ex.streak = (ex.streak || 0) + 1; if (ex.streak >= 2) ex.fixed = true; } };

  PK.lessonDone = (id) => { const p = PK.P(); if (!p.lessons[id]) { p.lessons[id] = new Date().toISOString(); PK.save(); PK.award(20, null, true); PK.toast(PK.t("ui.lessonDone"), "circle-check"); } };

  /* ---- spaced repetition: 1, 3, 7, 14, 30 days ---- */
  PK.SRS_DAYS = [1, 3, 7, 14, 30];
  PK.srs = {
    /** grade: 0 = не знаю, 1 = сложно, 2 = почти знаю, 3 = знаю отлично */
    grade(key, grade) {
      const p = PK.P();
      const w = (p.words[key] = p.words[key] || { box: 0, ok: 0, bad: 0 });
      if (grade === 0) { w.box = 0; w.bad++; w.due = Date.now() + 60 * 1000; }
      else if (grade === 1) { w.box = Math.max(0, w.box - 1); w.bad++; w.due = Date.now() + 10 * 60 * 1000; }
      else if (grade === 2) { w.ok++; w.due = PK.addDays(PK.SRS_DAYS[Math.min(w.box, 4)]).getTime(); w.box = Math.min(w.box + 1, 5); }
      else { w.ok++; w.box = Math.min(w.box + 2, 5); w.due = PK.addDays(PK.SRS_DAYS[Math.min(w.box - 1, 4)]).getTime(); }
      w.last = Date.now();
      PK.save(); PK.checkAchievements();
      return w;
    },
    /** keys that are due now (hard words first) */
    due() { const p = PK.P(); const now = Date.now(); return Object.keys(p.words).filter((k) => (p.words[k].due || 0) <= now).sort((a, b) => (p.words[b].bad - p.words[b].ok) - (p.words[a].bad - p.words[a].ok)); },
    info(key) { return PK.P().words[key] || null; },
  };
  PK.wordKey = (w) => (w.id || w.en);
  /** words counted as learned: box ≥ 2 */
  PK.learnedCount = (p) => { p = p || PK.P(); return Object.values(p.words).filter((w) => w.box >= 2).length + (p.seedLearned || 0); };

  /* ---- personal dictionary ---- */
  PK.isSaved = (key) => PK.P().myWords.includes(key);
  PK.toggleSave = (key) => { const p = PK.P(); const i = p.myWords.indexOf(key); if (i >= 0) p.myWords.splice(i, 1); else { p.myWords.unshift(key); if (!p.words[key]) p.words[key] = { box: 0, ok: 0, bad: 0, due: Date.now() }; } PK.save(); PK.checkAchievements(); return i < 0; };
  PK.addCustomWord = (w) => { const p = PK.P(); const item = Object.assign({ id: "c_" + PK.uid() }, w); p.custom.unshift(item); p.myWords.unshift(item.id); p.words[item.id] = { box: 0, ok: 0, bad: 0, due: Date.now() }; PK.save(); return item; };
  /** look up a word object by key (dictionary id/en or custom id) */
  PK.findWord = (key) => {
    if (!key) return null;
    const k = String(key).toLowerCase();
    return (PK._wordIndex && PK._wordIndex[k]) || PK.P().custom.find((c) => c.id === key || String(c.en || "").toLowerCase() === k) || null;
  };
  PK.savedWordBtn = (key) => { const on = PK.isSaved(key); return `<button class="btn btn-sm ${on ? "btn-soft" : ""}" data-save-word="${PK.attr(key)}" title="${PK.attr(PK.t("dict.save"))}">${PK.icon(on ? "bookmark-check" : "bookmark-plus")}<span>${PK.esc(on ? PK.t("dict.saved") : PK.t("dict.save"))}</span></button>`; };

  /* ---- active minutes ---- */
  setInterval(() => {
    if (document.visibilityState !== "visible" || !PK.me()) return;
    if (Date.now() - (PK._lastInput || 0) > 120000) return; // idle > 2 min
    const d = touchDay(); d.min = (d.min || 0) + 1; PK.save(); PK.checkAchievements();
  }, 60000);
  ["pointerdown", "keydown", "scroll"].forEach((e) => window.addEventListener(e, () => (PK._lastInput = Date.now()), { passive: true }));
  PK.todayMinutes = () => (PK.P().days[PK.today()] || {}).min || 0;
  PK.totalMinutes = (p) => Object.values((p || PK.P()).days).reduce((s, d) => s + (d.min || 0), 0);
  PK.accuracy = (p) => { p = p || PK.P(); let ok = 0, t = 0; Object.values(p.stats).forEach((s) => { ok += s.ok; t += s.total; }); return t ? Math.round((ok / t) * 100) : 0; };
  PK.skillPct = (p, skill) => { const s = (p || PK.P()).stats[skill]; return s && s.total ? Math.round((s.ok / s.total) * 100) : 0; };
  /** overall course completion % across all generated lessons and exams */
  PK.overallPct = (p) => { p = p || PK.P(); const total = (PK.lessonsAll ? PK.lessonsAll().length : 0) || 210; const done = Object.keys(p.lessons).length; const exams = new Set(p.exams.filter((e) => e.passed).map((e) => e.level)).size; return Math.min(100, Math.round(((done + exams * 10) / (total + 70)) * 100)); };

  /* ---- achievements ---- */
  PK.ACHIEVEMENTS = [
    { id: "first_step", icon: "footprints", name: "First Step", ru: "Первое задание выполнено", kk: "Алғашқы тапсырма орындалды", goal: 1, val: (p) => p.tasks },
    { id: "vocab_queen", icon: "crown", name: "Vocabulary Queen", ru: "100 изученных слов", kk: "100 сөз үйренілді", goal: 100, val: (p) => PK.learnedCount(p) },
    { id: "english_princess", icon: "gem", name: "English Princess", ru: "Набрано 1000 XP", kk: "1000 XP жиналды", goal: 1000, val: (p) => p.xp },
    { id: "speaking_star", icon: "mic", name: "Speaking Star", ru: "20 упражнений на произношение и речь", kk: "Айтылым мен сөйлеуге 20 жаттығу", goal: 20, val: (p) => (p.stats.speaking || {}).total || 0 },
    { id: "grammar_queen", icon: "book-open-check", name: "Grammar Queen", ru: "50 верных ответов по грамматике", kk: "Грамматикадан 50 дұрыс жауап", goal: 50, val: (p) => (p.stats.grammar || {}).ok || 0 },
    { id: "translation_expert", icon: "languages", name: "Translation Expert", ru: "15 переводов в Школе переводчиков", kk: "Аудармашылар мектебінде 15 аударма", goal: 15, val: (p) => (p.stats.translation || {}).total || 0 },
    { id: "unstoppable", icon: "flame", name: "Unstoppable Girl", ru: "7 дней подряд", kk: "Қатарынан 7 күн", goal: 7, val: (p) => p.streak || 0 },
    { id: "english_master", icon: "graduation-cap", name: "English Master", ru: "Сдан экзамен C2", kk: "C2 емтиханы тапсырылды", goal: 1, val: (p) => (p.exams.some((e) => e.level === "C2" && e.passed) ? 1 : 0) },
    { id: "bookworm", icon: "library", name: "Bookworm", ru: "10 пройденных уроков", kk: "10 сабақ өтілді", goal: 10, val: (p) => Object.keys(p.lessons).length },
    { id: "collector", icon: "bookmark", name: "Word Collector", ru: "30 слов в личном словаре", kk: "Жеке сөздікте 30 сөз", goal: 30, val: (p) => p.myWords.length },
  ];
  PK.ACHIEVEMENTS.forEach((a) => (a.check = (p) => a.val(p) >= a.goal));
  PK.checkAchievements = () => {
    const m = PK.me(); if (!m || m.role === "teacher") return;
    const p = PK.P(); let got = null;
    PK.ACHIEVEMENTS.forEach((a) => { if (!p.achievements[a.id] && a.check(p)) { p.achievements[a.id] = new Date().toISOString(); got = a; } });
    if (got) { PK.save(); PK.toast(PK.t("ach.unlocked") + ": " + got.name, "award"); PK.confetti(); }
  };

  /* ================= speech ================= */
  let voices = [];
  function loadVoices() { try { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) { voices = []; } }
  loadVoices();
  try { if (window.speechSynthesis && "onvoiceschanged" in speechSynthesis) speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {}
  PK.ttsSupported = () => !!window.speechSynthesis;
  PK.voiceFor = (lang) => { if (!voices.length) loadVoices(); const L = lang.toLowerCase(); const exact = voices.filter((v) => v.lang && v.lang.replace("_", "-").toLowerCase() === L); const pref = exact.find((v) => /Samantha|Google US|Daniel|Google UK|Serena|Karen|Natural|Premium|Enhanced/i.test(v.name)); return pref || exact[0] || voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(L.slice(0, 2))) || null; };
  PK.prefs = () => Object.assign({ accent: "en-US", rate: 0.9 }, PK.store.get("speech", {}));
  PK.setPrefs = (patch) => PK.store.set("speech", Object.assign(PK.prefs(), patch));
  /** speak text; opts: {lang:'en-US'|'en-GB'|'ru-RU'|'kk-KZ', rate} → Promise */
  PK.speak = (text, opts) => new Promise((resolve) => {
    if (!window.speechSynthesis || !text) return resolve(false);
    opts = Object.assign({}, PK.prefs(), opts || {});
    const lang = opts.lang || opts.accent || "en-US";
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = lang; u.rate = opts.rate || 0.9; u.pitch = 1;
      const v = PK.voiceFor(lang); if (v) u.voice = v;
      u.onend = () => resolve(true); u.onerror = () => resolve(false);
      speechSynthesis.speak(u);
    } catch (e) { resolve(false); }
  });
  PK.stopSpeak = () => { try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} };
  /** small round play button; any element with [data-say] speaks its text on click */
  PK.sayBtn = (text, lang) => `<button class="say" type="button" data-say="${PK.attr(text)}"${lang ? ` data-lang="${PK.attr(lang)}"` : ""} title="${PK.attr(PK.t("ui.listen"))}" aria-label="${PK.attr(PK.t("ui.listen"))}">${PK.icon("volume-2")}</button>`;
  PK.SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  /** one-shot speech recognition → Promise<{text, alternatives, confidence}> */
  PK.listen = (lang) => new Promise((resolve, reject) => {
    if (!PK.SR) return reject(new Error("unsupported"));
    const r = new PK.SR(); r.lang = lang || "en-US"; r.interimResults = false; r.maxAlternatives = 3;
    let done = false;
    r.onresult = (e) => { done = true; const res = e.results[0]; resolve({ text: res[0].transcript, confidence: res[0].confidence, alternatives: Array.from(res).map((a) => a.transcript) }); };
    r.onerror = (e) => { if (!done) { done = true; reject(new Error(e.error || "error")); } };
    r.onend = () => { if (!done) { done = true; reject(new Error("no-speech")); } };
    try { r.start(); } catch (e) { reject(e); }
    PK._recognizer = r;
  });
  PK.stopListen = () => { try { PK._recognizer && PK._recognizer.abort(); } catch (e) {} };

  /* ================= online services ================= */
  /** detect language by script: kk (Kazakh letters), ru (Cyrillic), en (Latin) */
  PK.detectLang = (text) => { const t = String(text || ""); if (/[әғқңөұүһіӘҒҚҢӨҰҮҺІ]/.test(t)) return "kk"; if (/[а-яё]/i.test(t)) return "ru"; return "en"; };
  PK.api = {
    /** MyMemory translation API (free, no key). Returns {text, alternatives[]} */
    async translate(text, from, to) {
      const url = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(String(text).slice(0, 480)) + "&langpair=" + from + "|" + to;
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const j = await res.json();
      if (j.responseStatus && Number(j.responseStatus) !== 200) throw new Error(j.responseDetails || "API error");
      const main = (j.responseData && j.responseData.translatedText) || "";
      const alts = (j.matches || []).map((m) => m.translation).filter((t) => t && PK.norm(t) !== PK.norm(main));
      return { text: main, alternatives: Array.from(new Set(alts)).slice(0, 4) };
    },
    /** long texts: split into sentences ≤ 450 chars and translate in sequence */
    async translateLong(text, from, to) {
      const parts = String(text).match(/[^.!?\n]+[.!?]*\s*|\n+/g) || [text];
      const chunks = []; let cur = "";
      parts.forEach((s) => { if ((cur + s).length > 450) { if (cur) chunks.push(cur); cur = s; } else cur += s; });
      if (cur) chunks.push(cur);
      const out = [];
      for (const c of chunks) { if (!c.trim()) { out.push(c); continue; } const r = await PK.api.translate(c.trim(), from, to); out.push(r.text + (/\n$/.test(c) ? "\n" : " ")); }
      return { text: out.join("").trim(), alternatives: [] };
    },
    /** LanguageTool public API: grammar / spelling / punctuation / style check */
    async check(text, lang) {
      const body = new URLSearchParams({ text: String(text), language: lang || "en-US" });
      const res = await fetch("https://api.languagetool.org/v2/check", { method: "POST", body, headers: { "Content-Type": "application/x-www-form-urlencoded" } });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const j = await res.json();
      return j.matches || [];
    },
    /** apply LanguageTool matches (first suggestion each) → corrected text */
    applyFixes(text, matches) {
      let out = String(text); const ms = matches.filter((m) => m.replacements && m.replacements.length).sort((a, b) => b.offset - a.offset);
      ms.forEach((m) => { out = out.slice(0, m.offset) + m.replacements[0].value + out.slice(m.offset + m.length); });
      return out;
    },
    /** classify a LanguageTool match into our categories */
    category(m) { const id = ((m.rule && m.rule.issueType) || "") + " " + ((m.rule && m.rule.category && m.rule.category.id) || ""); if (/misspelling|TYPOS/i.test(id)) return "spelling"; if (/PUNCTUATION|TYPOGRAPHY/i.test(id)) return "punctuation"; if (/style|STYLE|REDUNDANCY|PLAIN_ENGLISH|COLLOQUIALISMS/i.test(id)) return "style"; return "grammar"; },
  };

  /* ================= UI helpers ================= */
  PK.icon = (name, cls) => `<i data-lucide="${PK.attr(name)}" class="ic ${cls || ""}"></i>`;
  PK.icons = (root) => { try { if (window.lucide && lucide.createIcons) lucide.createIcons({ attrs: { "stroke-width": 1.6 }, nameAttr: "data-lucide", root: root || document }); } catch (e) { try { lucide.createIcons(); } catch (e2) {} } };
  PK.toast = (msg, icon) => {
    let box = PK.$(".toasts"); if (!box) { box = document.createElement("div"); box.className = "toasts"; box.setAttribute("aria-live", "polite"); document.body.appendChild(box); }
    const t = document.createElement("div"); t.className = "toast"; t.innerHTML = `${PK.icon(icon || "check")}<span>${PK.esc(msg)}</span>`;
    box.appendChild(t); PK.icons(t);
    setTimeout(() => { t.style.transition = "opacity 300ms"; t.style.opacity = "0"; setTimeout(() => t.remove(), 320); }, 2600);
  };
  /** modal({title, body, wide, actions:[{label, primary, onClick(close) -> false keeps open}] , onOpen(el, close)}) */
  PK.modal = (o) => {
    const ov = document.createElement("div"); ov.className = "overlay";
    ov.innerHTML = `<div class="modal ${o.wide ? "wide" : ""}" role="dialog" aria-modal="true"><div class="modal-head"><h2>${PK.esc(o.title || "")}</h2><button class="btn btn-ghost btn-icon btn-sm" data-close aria-label="close">${PK.icon("x")}</button></div><div class="modal-body">${o.body || ""}</div>${o.actions && o.actions.length ? `<div class="modal-actions">${o.actions.map((a, i) => `<button class="btn ${a.primary ? "btn-primary" : ""} ${a.cls || ""}" data-act="${i}">${a.icon ? PK.icon(a.icon) : ""}${PK.esc(a.label)}</button>`).join("")}</div>` : ""}</div>`;
    const close = () => { ov.remove(); document.removeEventListener("keydown", onKey); if (o.onClose) o.onClose(); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    ov.addEventListener("click", (e) => { if (e.target === ov || e.target.closest("[data-close]")) return close(); const b = e.target.closest("[data-act]"); if (b && b.closest(".modal-actions")) { const a = o.actions[+b.dataset.act]; const r = a.onClick ? a.onClick(close, ov) : undefined; if (r !== false) close(); } });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(ov); PK.icons(ov);
    if (o.onOpen) o.onOpen(ov.querySelector(".modal"), close);
    return close;
  };
  PK.confirm = (title, text) => new Promise((res) => PK.modal({ title, body: `<p class="soft-text">${PK.esc(text)}</p>`, actions: [{ label: PK.t("ui.cancel"), onClick: () => res(false) }, { label: PK.t("ui.confirm"), primary: true, onClick: () => res(true) }], onClose: () => res(false) }));
  /** progress ring svg */
  PK.ring = (pct, size, label, sub, color) => {
    size = size || 120; const sw = Math.max(6, Math.round(size / 12)); const r = (size - sw) / 2; const c = 2 * Math.PI * r; pct = PK.clamp(Math.round(pct || 0), 0, 100);
    return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="${sw}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color || "var(--pink-700)"}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}" style="transition:stroke-dashoffset 800ms var(--ease)"/></svg><div class="ring-label" style="font-size:${Math.round(size / 5)}px"><div>${label != null ? PK.esc(label) : pct + "%"}${sub ? `<small>${PK.esc(sub)}</small>` : ""}</div></div></div>`;
  };
  PK.bar = (pct, cls) => `<div class="bar ${cls || ""}"><i style="width:${PK.clamp(pct || 0, 0, 100)}%"></i></div>`;
  /** simple line/area chart. series: [{values:[], color, label}], labels: [] */
  PK.lineChart = (labels, series, opts) => {
    opts = opts || {}; const W = opts.w || 640, H = opts.h || 200, pl = 32, pr = 8, pt = 12, pb = 24;
    const max = Math.max(1, ...series.flatMap((s) => s.values)); const n = labels.length; const x = (i) => pl + (n <= 1 ? 0 : (i * (W - pl - pr)) / (n - 1)); const y = (v) => pt + (H - pt - pb) * (1 - v / max);
    let g = ""; for (let k = 0; k <= 3; k++) { const v = Math.round((max * k) / 3); g += `<line class="grid-line" x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`; }
    const step = Math.ceil(n / 8); labels.forEach((l, i) => { if (i % step === 0 || i === n - 1) g += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${PK.esc(l)}</text>`; });
    series.forEach((s, si) => {
      const pts = s.values.map((v, i) => [x(i), y(v)]);
      const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
      if (si === 0 && !opts.noArea) g += `<path d="${d} L${x(n - 1)} ${y(0)} L${x(0)} ${y(0)} Z" fill="${s.color || "var(--pink-500)"}" opacity="0.1"/>`;
      g += `<path d="${d}" fill="none" stroke="${s.color || "var(--pink-700)"}" stroke-width="${si === 0 ? 2.25 : 1.5}" stroke-linejoin="round" stroke-linecap="round"${s.dash ? ' stroke-dasharray="4 4"' : ""}/>`;
      if (si === 0) pts.forEach((p, i) => { if (i === n - 1) g += `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${s.color || "var(--pink-700)"}" stroke="var(--surface)" stroke-width="2"/>`; });
    });
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">${g}</svg>`;
  };
  /** confetti burst with hearts, stars and dots */
  PK.confetti = () => {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas"); c.className = "confetti"; document.body.appendChild(c);
    const ctx = c.getContext("2d"); const dpr = window.devicePixelRatio || 1; c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.scale(dpr, dpr);
    const colors = ["#EC4899", "#F9A8D4", "#BE185D", "#FFD6E7", "#C4B5FD", "#FBCFE8"];
    const parts = Array.from({ length: 140 }, () => ({ x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4, r: 4 + Math.random() * 6, c: PK.pick(colors), s: PK.pick(["heart", "star", "dot", "dot"]), a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3 }));
    const heart = (x, y, r) => { ctx.beginPath(); ctx.moveTo(x, y + r * 0.3); ctx.bezierCurveTo(x, y - r * 0.3, x - r, y - r * 0.3, x - r, y + r * 0.2); ctx.bezierCurveTo(x - r, y + r * 0.7, x, y + r, x, y + r * 1.2); ctx.bezierCurveTo(x, y + r, x + r, y + r * 0.7, x + r, y + r * 0.2); ctx.bezierCurveTo(x + r, y - r * 0.3, x, y - r * 0.3, x, y + r * 0.3); ctx.fill(); };
    const star = (x, y, r) => { ctx.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.45 : r; const ang = (Math.PI / 5) * i - Math.PI / 2; ctx.lineTo(x + rr * Math.cos(ang), y + rr * Math.sin(ang)); } ctx.closePath(); ctx.fill(); };
    let t = 0; (function frame() { t++; ctx.clearRect(0, 0, innerWidth, innerHeight); parts.forEach((p) => { p.vy += 0.32; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.globalAlpha = Math.max(0, 1 - t / 150); ctx.fillStyle = p.c; ctx.translate(p.x, p.y); ctx.rotate(p.a); if (p.s === "heart") heart(0, 0, p.r); else if (p.s === "star") star(0, 0, p.r); else { ctx.beginPath(); ctx.arc(0, 0, p.r / 2, 0, 7); ctx.fill(); } ctx.restore(); }); if (t < 150) requestAnimationFrame(frame); else c.remove(); })();
  };
  PK.MOTIVATION = ["You are doing amazing!", "Small steps, big dreams.", "Practice makes progress.", "Every word counts.", "Believe in your English.", "One lesson closer to fluency."];
  PK.motivation = () => PK.pick(PK.MOTIVATION);

  /* global click delegation: speak, save word */
  document.addEventListener("click", (e) => {
    const s = e.target.closest("[data-say]");
    if (s) { e.preventDefault(); s.classList.add("speaking"); PK.speak(s.dataset.say, s.dataset.lang ? { lang: s.dataset.lang } : (s.hasAttribute("data-slow") ? { rate: 0.6 } : null)).then(() => s.classList.remove("speaking")); return; }
    const sv = e.target.closest("[data-save-word]");
    if (sv) { e.preventDefault(); const k = sv.dataset.saveWord; const on = PK.toggleSave(k); const tmp = document.createElement("div"); tmp.innerHTML = PK.savedWordBtn(k); const nb = tmp.firstElementChild; sv.replaceWith(nb); PK.icons(nb.parentNode || document); PK.toast(on ? PK.t("dict.addedToast") : PK.t("dict.removedToast"), on ? "bookmark-check" : "bookmark-minus"); }
  });

  /** word details modal (used by dictionary, reading, translator) */
  PK.wordModal = (keyOrWord) => {
    const w = typeof keyOrWord === "object" ? keyOrWord : PK.findWord(keyOrWord);
    if (!w) return;
    const key = PK.wordKey(w);
    const body = `
      <div class="row nowrap"><div class="grow"><div class="word-en" style="font-size:26px">${PK.esc(w.en)}</div><div class="ipa">${PK.esc(w.ipa || "")}${w.pr ? ` · <span class="soft-text">${PK.esc(w.pr)}</span>` : ""}</div></div>${PK.sayBtn(w.en, "en-US")}<button class="say" data-say="${PK.attr(w.en)}" data-lang="en-GB" title="UK">${PK.icon("audio-lines")}</button></div>
      <div class="row mt12">${w.lvl ? `<span class="lvl">${PK.esc(w.lvl)}</span>` : ""}${w.pos ? `<span class="badge">${PK.esc(PK.t("pos." + w.pos))}</span>` : ""}${w.cat ? `<span class="badge pink">${PK.esc(PK.t("cat." + w.cat))}</span>` : ""}</div>
      <div class="grid g2 mt16"><div class="card soft"><div class="tiny muted">Русский</div><b>${PK.esc(w.ru || "")}</b></div><div class="card soft"><div class="tiny muted">Қазақша</div><b>${PK.esc(w.kk || "—")}</b></div></div>
      ${w.forms ? `<p class="mt12"><span class="muted small">Forms:</span> <b>${PK.esc(w.forms)}</b></p>` : ""}
      ${w.def ? `<p class="mt16"><span class="muted small">${PK.esc(PK.t("dict.meaning"))}:</span> ${PK.esc(w.def)}</p>` : ""}
      ${w.ex ? `<div class="card flat mt12"><div class="row nowrap"><div class="grow"><b>${PK.esc(w.ex)}</b><div class="soft-text small">${PK.esc(PK.lang === "kk" && w.exKk ? w.exKk : w.exRu || "")}</div></div>${PK.sayBtn(w.ex)}</div></div>` : ""}
      ${(w.syn && w.syn.length) || (w.ant && w.ant.length) ? `<div class="grid g2 mt12">${w.syn && w.syn.length ? `<div><div class="tiny muted">${PK.esc(PK.t("dict.syn"))}</div>${PK.esc(w.syn.join(", "))}</div>` : "<div></div>"}${w.ant && w.ant.length ? `<div><div class="tiny muted">${PK.esc(PK.t("dict.ant"))}</div>${PK.esc(w.ant.join(", "))}</div>` : ""}</div>` : ""}
      <div class="mt16">${PK.savedWordBtn(key)}</div>`;
    PK.modal({ title: PK.t("dict.word"), body });
  };

  /* ================= exercise engine =================
     items: [
       {type:'choice', q, options:[...], answer:'text'|index, explain, example, say, kind, cat, skill, hint},
       {type:'input',  q, answer:'text'|['alt1','alt2'], explain, example, say, kind, cat, skill, placeholder},
       {type:'order',  q, words:[...] (optional, else from answer), answer:'Full sentence.', explain, kind},
       {type:'match',  q, pairs:[[left,right],...], kind}
     ]  (text fields may be {ru,kk} objects)
     opts: {skill:'vocabulary', xp:10, title, onFinish(score,total,results), next, nextLabel}
  */
  PK.exercise = (el, items, opts) => {
    opts = Object.assign({ skill: "vocabulary", xp: 10 }, opts || {});
    items = (items || []).filter(Boolean).map((it) => {
      const c = Object.assign({}, it);
      if (!c.type) c.type = c.pairs ? "match" : c.options ? "choice" : "input";
      ["q", "explain", "kind", "hint", "placeholder", "example"].forEach((f) => { if (c[f] && typeof c[f] === "object" && !Array.isArray(c[f])) c[f] = PK.T(c[f]) || PK.L(c[f]); });
      if (c.type === "match" && !c.q) c.q = PK.t("ex.k.match");
      if (c.type === "order" && !c.q) c.q = PK.t("ex.k.order");
      return c;
    }).filter((c) => (c.type !== "choice" || (c.options && c.options.length)) && (c.type !== "match" || (c.pairs && c.pairs.length)));
    let i = 0, score = 0; const results = [];
    if (!items.length) { el.innerHTML = `<div class="empty">${PK.icon("inbox")}<p>${PK.esc(PK.t("ex.empty"))}</p></div>`; PK.icons(el); return; }
    const head = () => `<div class="ex-top"><span class="small muted num">${i + 1} / ${items.length}</span>${PK.bar((i / items.length) * 100)}<span class="small num" style="color:var(--pink-700);font-weight:700">${score}</span></div>`;
    const stripTags = (s) => String(s || "").replace(/<[^>]+>/g, "").trim();
    function finish() {
      const pct = Math.round((score / items.length) * 100);
      if (score > 0) PK.award(Math.round(score * (opts.xp / 2)), opts.skill, false);
      el.innerHTML = `<div class="ex"><div class="result">${PK.ring(pct, 140, pct + "%", score + " / " + items.length)}<h2 class="mt16">${pct >= 80 ? PK.esc(PK.t("ex.great")) : pct >= 50 ? PK.esc(PK.t("ex.good")) : PK.esc(PK.t("ex.keep"))}</h2><p class="soft-text mt8">${PK.esc(PK.motivation())}</p><div class="row mt16" style="justify-content:center"><button class="btn" data-again>${PK.icon("rotate-ccw")}${PK.esc(PK.t("ex.again"))}</button>${results.some((r) => !r.ok) ? `<button class="btn btn-soft" data-wrong>${PK.icon("target")}${PK.esc(PK.t("ex.retryWrong"))}</button>` : ""}${opts.next ? `<button class="btn btn-primary" data-next-step>${PK.esc(opts.nextLabel || PK.t("ui.next"))}${PK.icon("arrow-right")}</button>` : ""}</div></div></div>`;
      PK.icons(el);
      if (pct >= 80) PK.confetti();
      el.querySelector("[data-again]").onclick = () => PK.exercise(el, PK.shuffle(items), opts);
      const w = el.querySelector("[data-wrong]"); if (w) w.onclick = () => PK.exercise(el, results.filter((r) => !r.ok).map((r) => r.item), opts);
      const nx = el.querySelector("[data-next-step]"); if (nx) nx.onclick = opts.next;
      if (opts.onFinish) opts.onFinish(score, items.length, results);
    }
    function feedback(ok, item, given) {
      const correctTxt = item.type === "choice" ? (typeof item.answer === "number" ? item.options[item.answer] : item.answer) : item.type === "match" ? item.pairs.map((p) => p[0] + " — " + p[1]).join("; ") : Array.isArray(item.answer) ? item.answer[0] : item.answer;
      const skill = item.skill || opts.skill;
      const qText = stripTags(item.q) + (item.say ? " — " + item.say : "");
      PK.answer(skill, ok, { cat: item.cat || (skill === "grammar" ? "grammar" : skill === "listening" ? "listening" : skill === "translation" ? "translation" : "words"), q: qText, given: given, correct: correctTxt, explain: stripTags(item.explain || ""), example: item.example || "", wordKey: item.wordKey || null });
      if (ok) score++;
      results.push({ item, ok, given });
      const box = el.querySelector(".fb-slot");
      box.innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}"><h4>${PK.icon(ok ? "circle-check" : "circle-x")}${PK.esc(ok ? PK.t("ex.correct") : PK.t("ex.wrong"))}</h4>${!ok ? `<p><span class="muted">${PK.esc(PK.t("ex.rightAnswer"))}:</span> <b>${PK.esc(correctTxt)}</b></p>` : ""}${item.explain ? `<p>${item.explain}</p>` : ""}${item.example ? `<p class="soft-text"><span class="muted">${PK.esc(PK.t("ex.example"))}:</span> ${PK.esc(item.example)}</p>` : ""}</div><div class="ex-actions">${!ok ? `<button class="btn" data-retry>${PK.icon("rotate-ccw")}${PK.esc(PK.t("ex.retry"))}</button>` : ""}<button class="btn btn-primary" data-next>${PK.esc(i + 1 < items.length ? PK.t("ui.next") : PK.t("ex.finish"))}${PK.icon("arrow-right")}</button></div>`;
      PK.icons(box);
      const nb = box.querySelector("[data-next]"); try { nb.focus({ preventScroll: true }); } catch (e) {}
      nb.onclick = () => { i++; i < items.length ? show() : finish(); };
      const rb = box.querySelector("[data-retry]"); if (rb) rb.onclick = () => { results.pop(); show(); };
    }
    function show() {
      const it = items[i];
      el._keys = null;
      const kind = it.kind ? `<div class="ex-kind">${PK.esc(it.kind)}</div>` : "";
      const sayB = it.say ? `<div class="row mb16"><button class="btn btn-soft" data-say="${PK.attr(it.say)}">${PK.icon("volume-2")}${PK.esc(PK.t("ui.listen"))}</button><button class="btn btn-ghost btn-sm" data-say="${PK.attr(it.say)}" data-slow>${PK.icon("snail")}${PK.esc(PK.t("ui.slow"))}</button></div>` : "";
      let body = "";
      if (it.type === "choice") {
        const opts2 = it.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${k + 1}</span><span>${PK.esc(o)}</span></button>`).join("");
        body = `<div class="opts ${it.options.length === 4 && it.options.every((o) => String(o).length < 22) ? "two" : ""}">${opts2}</div>`;
      } else if (it.type === "input") {
        body = `<form class="row nowrap" data-form><input class="input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${PK.attr(it.placeholder || PK.t("ex.typeAnswer"))}" aria-label="answer"/><button class="btn btn-primary">${PK.esc(PK.t("ex.check"))}</button></form>${it.hint ? `<p class="small muted mt8">${PK.esc(it.hint)}</p>` : ""}`;
      } else if (it.type === "order") {
        const words = it.words || String(it.answer).replace(/[.!?]$/, "").split(/\s+/);
        body = `<div class="tokens" data-built></div><div class="tokens pool" data-pool>${PK.shuffle(words.map((w, k) => ({ w, k }))).map((o) => `<button class="token" data-t="${o.k}">${PK.esc(o.w)}</button>`).join("")}</div><div class="ex-actions" style="justify-content:space-between"><button class="btn btn-ghost btn-sm" data-clear>${PK.icon("eraser")}${PK.esc(PK.t("ex.clear"))}</button><button class="btn btn-primary" data-check>${PK.esc(PK.t("ex.check"))}</button></div>`;
      } else if (it.type === "match") {
        const L = PK.shuffle(it.pairs.map((p, k) => ({ t: p[0], k }))), R = PK.shuffle(it.pairs.map((p, k) => ({ t: p[1], k })));
        body = `<div class="match-grid"><div class="stack">${L.map((o) => `<button class="opt" data-l="${o.k}">${PK.esc(o.t)}</button>`).join("")}</div><div class="stack">${R.map((o) => `<button class="opt" data-r="${o.k}">${PK.esc(o.t)}</button>`).join("")}</div></div>`;
      }
      el.innerHTML = `<div class="ex">${opts.title ? `<h2 class="mb16">${PK.esc(opts.title)}</h2>` : ""}${head()}${kind}<div class="ex-q">${/<[a-z]/i.test(it.q || "") ? it.q : PK.esc(it.q || "")}</div>${sayB}${body}<div class="fb-slot"></div></div>`;
      PK.icons(el);
      if (it.say && opts.autoSay !== false) setTimeout(() => PK.speak(it.say), 250);
      if (it.type === "choice") {
        let ansIdx = typeof it.answer === "number" ? it.answer : it.options.findIndex((o) => PK.norm(o) === PK.norm(it.answer));
        if (ansIdx < 0) ansIdx = 0;
        el.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
          const k = +b.dataset.k; el.querySelectorAll(".opt").forEach((x) => (x.disabled = true));
          el.querySelector(`.opt[data-k="${ansIdx}"]`).classList.add("ok"); if (k !== ansIdx) b.classList.add("bad");
          el._keys = null;
          feedback(k === ansIdx, it, it.options[k]);
        }));
        el._keys = (e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= it.options.length) { const b = el.querySelector(`.opt[data-k="${n - 1}"]`); if (b && !b.disabled) b.click(); } };
      } else if (it.type === "input") {
        const inp = el.querySelector("input"); setTimeout(() => { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 50);
        el.querySelector("[data-form]").onsubmit = (e) => {
          e.preventDefault(); if (!inp.value.trim() || inp.disabled) return;
          const accepted = (Array.isArray(it.answer) ? it.answer : [it.answer]).filter((a) => a != null).map(String);
          let ok = PK.same(inp.value, accepted);
          if (!ok && it.typos !== false) ok = accepted.some((a) => PK.norm(a).length > 5 && PK.lev(inp.value, a) === 1);
          inp.disabled = true; inp.classList.add(ok ? "ok" : "bad"); e.target.querySelector("button").disabled = true;
          feedback(ok, it, inp.value);
        };
      } else if (it.type === "order") {
        const built = el.querySelector("[data-built]"), pool = el.querySelector("[data-pool]"); const seq = [];
        const words = it.words || String(it.answer).replace(/[.!?]$/, "").split(/\s+/);
        pool.onclick = (e) => { const b = e.target.closest(".token"); if (!b || b.classList.contains("used")) return; b.classList.add("used"); seq.push(+b.dataset.t); const t = document.createElement("button"); t.className = "token"; t.textContent = b.textContent; t.dataset.t = b.dataset.t; built.appendChild(t); };
        built.onclick = (e) => { const b = e.target.closest(".token"); if (!b) return; const k = +b.dataset.t; seq.splice(seq.indexOf(k), 1); b.remove(); pool.querySelector(`.token[data-t="${k}"]`).classList.remove("used"); };
        el.querySelector("[data-clear]").onclick = () => { seq.length = 0; built.innerHTML = ""; pool.querySelectorAll(".token").forEach((t) => t.classList.remove("used")); };
        el.querySelector("[data-check]").onclick = (e) => { if (!seq.length) return; const sentence = seq.map((k) => words[k]).join(" "); const ok = PK.same(sentence, it.answer) || (it.alt && PK.same(sentence, it.alt)); e.currentTarget.disabled = true; el.querySelector("[data-clear]").disabled = true; built.style.pointerEvents = pool.style.pointerEvents = "none"; feedback(ok, it, sentence); };
      } else if (it.type === "match") {
        let sel = null, errors = 0, left = it.pairs.length;
        el.querySelector(".match-grid").onclick = (e) => {
          const b = e.target.closest(".opt"); if (!b || b.classList.contains("done")) return;
          if (b.dataset.l != null) { el.querySelectorAll("[data-l]").forEach((x) => x.classList.remove("sel")); b.classList.add("sel"); sel = b; return; }
          if (!sel) return;
          if (sel.dataset.l === b.dataset.r) { sel.classList.remove("sel"); sel.classList.add("done"); b.classList.add("done"); sel.disabled = b.disabled = true; sel = null; left--; if (left === 0) feedback(errors <= 1, it, errors ? `${errors} ✕` : "✓"); }
          else { errors++; b.classList.add("bad"); setTimeout(() => b.classList.remove("bad"), 450); }
        };
      }
    }
    if (el._keyHandler) document.removeEventListener("keydown", el._keyHandler);
    el._keyHandler = (e) => { if (!document.body.contains(el)) { document.removeEventListener("keydown", el._keyHandler); return; } if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return; if (PK.$(".overlay")) return; if (el._keys) el._keys(e); if (e.key === "Enter") { const n = el.querySelector("[data-next]"); if (n) { e.preventDefault(); n.click(); } } };
    document.addEventListener("keydown", el._keyHandler);
    show();
  };

  /** compact word loader: rows [en, ipa, pr, ru, kk, pos, lvl, cat, def, ex, exRu, exKk, "syn|syn", "ant|ant", forms?] */
  PK.words = PK.words || [];
  PK._wordIndex = PK._wordIndex || {};
  PK.addWords = (rows) => {
    (rows || []).forEach((r) => {
      if (!r || !r[0]) return;
      const en = String(r[0]).trim(); const key = en.toLowerCase();
      if (PK._wordIndex[key]) return; // keep the first definition of a duplicate
      const w = { id: en, en, ipa: r[1] || "", pr: r[2] || "", ru: r[3] || "", kk: r[4] || "", pos: r[5] || "noun", lvl: r[6] || "A1", cat: r[7] || "nouns", def: r[8] || "", ex: r[9] || "", exRu: r[10] || "", exKk: r[11] || "", syn: r[12] ? String(r[12]).split("|").map((s) => s.trim()).filter(Boolean) : [], ant: r[13] ? String(r[13]).split("|").map((s) => s.trim()).filter(Boolean) : [], forms: r[14] || "" };
      PK._wordIndex[key] = w; PK.words.push(w);
    });
  };

  /** generate vocabulary exercises from dictionary words.
      kinds: 'en-ru','ru-en','en-kk','kk-en','write-en','write-ru','audio','syn','ant','gap' */
  PK.wordItems = (words, n, kinds) => {
    words = (words || []).filter((w) => w && w.en && w.ru);
    const pool = (PK.words || []).length > 8 ? PK.words : words;
    kinds = kinds || ["en-ru", "ru-en", "write-en", "audio", "en-kk", "syn"];
    const out = [];
    const firstGloss = (s) => String(s || "").split(/[,;]/)[0].trim();
    const distract = (w, field, k) => { const cand = pool.filter((x) => x !== w && x.en !== w.en && x[field] && firstGloss(x[field]) !== firstGloss(w[field])); const same = cand.filter((x) => x.pos === w.pos); return PK.sample(same.length >= (k || 3) ? same : cand, k || 3).map((x) => (field === "en" ? x.en : firstGloss(x[field]))); };
    PK.shuffle(words).slice(0, n || 10).forEach((w, idx) => {
      let kind = kinds[idx % kinds.length];
      if (kind === "syn" && !(w.syn && w.syn.length)) kind = "en-ru";
      if (kind === "ant" && !(w.ant && w.ant.length)) kind = "ru-en";
      if ((kind === "en-kk" || kind === "kk-en") && !w.kk) kind = "en-ru";
      const ex = w.ex || ""; const key = PK.wordKey(w); const tr = PK.lang === "kk" && w.kk ? w.kk : w.ru;
      const explain = `<b>${PK.esc(w.en)}</b> ${w.ipa ? `<span class="ipa">${PK.esc(w.ipa)}</span>` : ""} — ${PK.esc(w.ru)}${w.kk ? " · " + PK.esc(w.kk) : ""}`;
      const base = { explain, example: ex, wordKey: key, cat: "words", skill: "vocabulary" };
      const choice = (extra) => out.push(Object.assign({}, base, { type: "choice" }, extra));
      if (kind === "en-ru") choice({ kind: PK.t("ex.k.chooseTr"), q: PK.esc(w.en), options: PK.shuffle([firstGloss(w.ru), ...distract(w, "ru")]), answer: firstGloss(w.ru) });
      else if (kind === "ru-en") choice({ kind: PK.t("ex.k.chooseEn"), q: PK.esc(firstGloss(tr)), options: PK.shuffle([w.en, ...distract(w, "en")]), answer: w.en });
      else if (kind === "en-kk") choice({ kind: PK.t("ex.k.chooseKk"), q: PK.esc(w.en), options: PK.shuffle([firstGloss(w.kk), ...distract(w, "kk")]), answer: firstGloss(w.kk) });
      else if (kind === "kk-en") choice({ kind: PK.t("ex.k.kkEn"), q: PK.esc(firstGloss(w.kk)), options: PK.shuffle([w.en, ...distract(w, "en")]), answer: w.en });
      else if (kind === "write-en") out.push(Object.assign({}, base, { type: "input", kind: PK.t("ex.k.writeEn"), q: PK.esc(firstGloss(tr)), answer: [w.en], cat: "spelling", hint: w.en.length > 3 ? PK.t("ex.firstLetter") + ": " + w.en[0] + "… (" + w.en.length + ")" : "" }));
      else if (kind === "write-ru") out.push(Object.assign({}, base, { type: "input", kind: PK.t("ex.k.writeTr"), q: PK.esc(w.en), answer: String(tr).split(/[,;]/).map((s) => s.trim()).filter(Boolean), cat: "translation" }));
      else if (kind === "audio") out.push(Object.assign({}, base, { type: "input", kind: PK.t("ex.k.audio"), q: PK.esc(PK.t("ex.writeHeard")), say: w.en, answer: [w.en], cat: "listening", skill: "listening" }));
      else if (kind === "syn") choice({ kind: PK.t("ex.k.syn"), q: PK.esc(w.en), options: PK.shuffle([w.syn[0], ...PK.sample(pool.filter((x) => x.en !== w.syn[0] && x.en !== w.en && !(w.syn || []).includes(x.en)), 3).map((x) => x.en)]), answer: w.syn[0] });
      else if (kind === "ant") choice({ kind: PK.t("ex.k.ant"), q: PK.esc(w.en), options: PK.shuffle([w.ant[0], ...PK.sample(pool.filter((x) => x.en !== w.ant[0] && x.en !== w.en && !(w.ant || []).includes(x.en)), 3).map((x) => x.en)]), answer: w.ant[0] });
      else if (kind === "gap" && ex && new RegExp("\\b" + w.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(ex)) choice({ kind: PK.t("ex.k.gap"), q: PK.esc(ex.replace(new RegExp("\\b" + w.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i"), "_____")), options: PK.shuffle([w.en, ...distract(w, "en")]), answer: w.en });
      else choice({ kind: PK.t("ex.k.chooseTr"), q: PK.esc(w.en), options: PK.shuffle([firstGloss(w.ru), ...distract(w, "ru")]), answer: firstGloss(w.ru) });
    });
    return out;
  };
  /** words of a level (and optionally category) */
  PK.wordsBy = (lvl, cat) => (PK.words || []).filter((w) => (!lvl || w.lvl === lvl) && (!cat || w.cat === cat));
  /** "adaptive": prefer the learner's level ±1 and words with mistakes */
  PK.adaptiveWords = (n) => {
    const m = PK.me(); const li = PK.levelIdx(m ? m.level : "A0"); const p = PK.P();
    let near = (PK.words || []).filter((w) => Math.abs(PK.levelIdx(w.lvl) - li) <= 1);
    if (near.length < n) near = PK.words || [];
    const weak = near.filter((w) => { const s = p.words[PK.wordKey(w)]; return s && s.bad > s.ok; });
    return PK.shuffle([...PK.sample(weak, Math.ceil(n / 3)), ...PK.sample(near, n)]).filter((w, i, a) => a.indexOf(w) === i).slice(0, n);
  };

  /* ================= router & pages ================= */
  PK.PAGES = {};
  /** register a page: PK.page(id, {render(el, params) -> optional cleanup fn, teacherOnly, hidden}) */
  PK.page = (id, def) => { PK.PAGES[id] = Object.assign({ id, group: "learn" }, def); };
  let cleanup = null;
  PK.go = (path) => { location.hash = "#/" + String(path).replace(/^#?\/?/, ""); };
  PK.router = {
    parse() { const h = (location.hash || "#/").replace(/^#\/?/, ""); const parts = h.split("/").filter(Boolean).map((s) => { try { return decodeURIComponent(s); } catch (e) { return s; } }); return { id: parts[0] || "dashboard", params: parts.slice(1) }; },
    render() {
      const me = PK.me(); if (!me) return PK.boot();
      const { id, params } = this.parse();
      const page = PK.PAGES[id] || PK.PAGES.notfound;
      const el = PK.$("#view"); if (!el || !page) return;
      if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
      PK.stopSpeak(); PK.stopListen();
      document.body.classList.remove("nav-open");
      PK.$$(".overlay").forEach((o) => o.remove());
      const navId = page.navAs || id;
      PK.$$(".nav-item").forEach((a) => a.classList.toggle("active", a.dataset.page === navId));
      const crumb = PK.$(".crumb"); if (crumb) crumb.textContent = PK.t("nav." + id);
      document.title = PK.t("nav." + id) + " · Pinklish";
      if (page.teacherOnly && me.role !== "teacher") { el.innerHTML = `<div class="empty">${PK.icon("lock")}<p>${PK.esc(PK.t("err.teacherOnly"))}</p></div>`; PK.icons(el); return; }
      el.innerHTML = "";
      try { const r = page.render(el, params); if (typeof r === "function") cleanup = r; }
      catch (err) { console.error(err); el.innerHTML = `<div class="callout warn">${PK.icon("triangle-alert")}<div>${PK.esc(PK.t("err.page"))}<div class="tiny mono mt8">${PK.esc(err.message)}</div></div></div>`; }
      PK.icons(el);
      if (PK.fx) PK.fx.mount(el);
      window.scrollTo(0, 0);
    },
  };
  window.addEventListener("hashchange", () => { if (!PK.me()) PK.renderPublic(); else PK.router.render(); });

  /* navigation groups (order = sidebar order) */
  PK.NAV = [
    { label: "nav.g.main", items: ["dashboard", "levels", "videos", "practice"] },
    { label: "nav.g.words", items: ["dictionary", "mywords", "flashcards"] },
    { label: "nav.g.skills", items: ["pronunciation", "writing", "eyes", "listening", "grammar", "speaking"] },
    { label: "nav.g.tools", items: ["translator", "school", "tutor", "games"] },
    { label: "nav.g.progress", items: ["mistakes", "progress", "exams", "achievements"] },
    { label: "nav.g.account", items: ["profile", "teacher", "pricing", "about"] },
  ];
  PK.NAV_ICONS = { dashboard: "house", levels: "layers", videos: "circle-play", practice: "dumbbell", dictionary: "book-a", mywords: "bookmark", flashcards: "gallery-vertical-end", pronunciation: "mic", writing: "pen-line", eyes: "eye", listening: "headphones", grammar: "book-open-check", speaking: "messages-square", translator: "languages", school: "briefcase", tutor: "sparkles", games: "gamepad-2", mistakes: "target", progress: "chart-line", exams: "file-check", achievements: "award", profile: "user-round", teacher: "users-round", pricing: "gem", about: "info" };

  let bodyClickWired = false;
  PK.renderShell = () => {
    const me = PK.me(); if (!me) return;
    const nav = PK.NAV.map((g) => {
      const items = g.items.filter((id) => PK.PAGES[id] && !(PK.PAGES[id].teacherOnly && me.role !== "teacher") && !PK.PAGES[id].hidden);
      if (!items.length) return "";
      return `<div class="nav-label">${PK.esc(PK.t(g.label))}</div>` + items.map((id) => `<a class="nav-item" href="#/${id}" data-page="${id}">${PK.icon(PK.NAV_ICONS[id] || "circle")}<span>${PK.esc(PK.t("nav." + id))}</span></a>`).join("");
    }).join("");
    const teacher = PK.teacher();
    document.getElementById("root").innerHTML = `
    <div class="app">
      <aside class="sidebar" aria-label="menu">
        <a class="brand" href="#/dashboard"><img src="assets/logo-mark.svg" alt=""/><div><b>Pinklish</b><small>English Academy</small></div></a>
        ${nav}
        <div class="nav-label">${PK.esc(PK.t("nav.g.session"))}</div>
        <a class="nav-item" href="#/" data-logout>${PK.icon("log-out")}<span>${PK.esc(PK.t("auth.logout"))}</span></a>
      </aside>
      <div class="main">
        <header class="topbar">
          <button class="btn btn-ghost btn-icon menu-btn" data-menu aria-label="menu">${PK.icon("menu")}</button>
          <span class="crumb"></span><span class="spacer"></span>
          ${me.role === "student" ? `<span class="badge pink num" data-xp title="XP">${PK.icon("sparkles")}<span></span></span><span class="badge num" data-streak title="streak">${PK.icon("flame")}<span></span></span>` : `<span class="badge pink">${PK.icon("users-round")}${PK.esc(PK.t("auth.teacher"))}</span>`}
          <div class="lang-switch" role="group" aria-label="language">${["ru", "kk", "en"].map((l) => `<button data-lang-set="${l}" class="${PK.lang === l ? "on" : ""}">${l === "ru" ? "RU" : l === "kk" ? "KZ" : "EN"}</button>`).join("")}</div>
          <a class="user-chip" href="#/profile">${PK.avatar(me)}<span class="uname">${PK.esc(me.name.split(" ")[0])}</span></a>
        </header>
        <main class="content" id="view"></main>
        ${PK.footerHTML(teacher)}
      </div>
    </div>`;
    const root = document.getElementById("root");
    root.querySelector("[data-menu]").onclick = (e) => { e.stopPropagation(); document.body.classList.toggle("nav-open"); };
    root.querySelector("[data-logout]").onclick = (e) => { e.preventDefault(); PK.logout(); };
    root.querySelectorAll("[data-lang-set]").forEach((b) => (b.onclick = () => PK.setLang(b.dataset.langSet)));
    if (!bodyClickWired) { bodyClickWired = true; document.addEventListener("click", (e) => { if (document.body.classList.contains("nav-open") && !e.target.closest(".sidebar") && !e.target.closest("[data-menu]")) document.body.classList.remove("nav-open"); }); }
    PK.refreshTopbar();
    PK.icons(root);
    if (PK.fx) PK.fx.mount(root);
  };
  PK.refreshTopbar = () => { const p = PK.P(); const x = PK.$("[data-xp] span"); if (x) x.textContent = PK.fmtNum(p.xp); const s = PK.$("[data-streak] span"); if (s) s.textContent = p.streak || 0; };
  PK.UNI = { kk: "І. Жансүгіров атындағы Жетісу университеті", short: "Талдықорған қаласы І.Жансүгіров университеті", ru: "Жетысуский университет имени И. Жансугурова", city: "Талдықорған" };
  PK.FOUNDER = { name: "Кенжеғұл Ақбота Мұратқызы", group: "ШТҚ-222" };
  PK.uniLogo = (cls) => `<img class="uni-logo ${cls || ""}" src="assets/university-mark.png" alt="${PK.attr(PK.UNI.short)}" onerror="this.outerHTML='<span class=&quot;uni-fallback&quot;>ZU</span>'"/>`;
  PK.uniLogoWide = (cls) => `<img class="uni-logo-wide ${cls || ""}" src="assets/university-logo.png" alt="${PK.attr(PK.UNI.short)}" onerror="this.remove()"/>`;
  PK.footerHTML = (teacher) => `
    <footer class="footer"><div class="footer-inner">
      <div class="stack" style="gap:10px">${PK.uniLogoWide()}<div><p style="color:var(--ink);font-weight:600">${PK.esc(PK.UNI.short)}</p><p>${PK.esc(PK.t("foot.project"))}</p></div></div>
      <div><h4>${PK.esc(PK.t("foot.founder"))}</h4><p style="color:var(--ink);font-weight:600">${PK.esc(PK.FOUNDER.name)}</p><p>${PK.esc(PK.t("foot.group"))}: ${PK.esc(PK.FOUNDER.group)}</p></div>
      <div><h4>${PK.esc(PK.t("foot.teacher"))}</h4><p style="color:var(--ink);font-weight:600">${PK.esc((teacher && teacher.name) || "—")}</p><p>Pinklish · English Academy · ${new Date().getFullYear()}</p></div>
    </div></footer>`;

  /* ================= публичные экраны (без сессии) ================= */
  PK.PUBLIC_LINKS = [
    { href: "#how", key: "land.nav.how" },
    { href: "#sections", key: "land.nav.sections" },
    { href: "#plans", key: "land.nav.plans" },
    { href: "#faq", key: "land.nav.faq" },
  ];

  PK.langSwitchHTML = () => `<div class="lang-switch" role="group" aria-label="language">${["ru", "kk", "en"]
    .map((l) => `<button type="button" data-lang-set="${l}" class="${PK.lang === l ? "on" : ""}">${l === "ru" ? "RU" : l === "kk" ? "KZ" : "EN"}</button>`)
    .join("")}</div>`;

  PK.publicNavHTML = (links) => `
    <header class="lp-nav" data-lp-nav>
      <div class="lp-nav-in">
        <a class="brand" href="#/"><img src="assets/logo-mark.svg" alt=""/><div><b>Pinklish</b><small>English Academy</small></div></a>
        <nav class="lp-links" aria-label="menu">${(links === false ? [] : PK.PUBLIC_LINKS).map((l) => `<a href="${l.href}">${PK.esc(PK.t(l.key))}</a>`).join("")}</nav>
        <span class="spacer"></span>
        ${PK.langSwitchHTML()}
        <a class="btn btn-primary btn-sm" href="#/login">${PK.esc(PK.t("auth.signin"))}</a>
      </div>
    </header>`;

  PK.publicFootHTML = () => `
    <div class="lp-foot">
      <div class="lp-foot-top">
        <a class="brand" href="#/"><img src="assets/logo-mark.svg" alt=""/><div><b>Pinklish</b><small>English Academy</small></div></a>
        <nav class="lp-foot-links" aria-label="menu">${PK.PUBLIC_LINKS.map((l) => `<a href="${l.href}">${PK.esc(PK.t(l.key))}</a>`).join("")}<a href="#/login">${PK.esc(PK.t("auth.signin"))}</a></nav>
      </div>
      ${PK.footerHTML(PK.teacher())}
    </div>`;

  /* Переключатель языка и подсветка навбара — общие для лендинга и входа. */
  PK.wirePublic = (root, rerender) => {
    PK.$$("[data-lang-set]", root).forEach((b) => (b.onclick = () => {
      PK.lang = b.dataset.langSet;
      PK.store.set("lang", PK.lang);
      document.documentElement.lang = PK.lang;
      rerender();
    }));
    const nav = PK.$("[data-lp-nav]", root);
    if (nav) {
      const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
      onScroll();
      window.removeEventListener("scroll", PK._lpScroll);
      PK._lpScroll = onScroll;
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  };

  PK.renderPublic = () => {
    const hash = location.hash.replace(/^#\/?/, "");
    if (hash === "login") { if (PK.renderAuth) PK.renderAuth(); return; }
    if (PK.renderLanding) PK.renderLanding();
    else if (PK.renderAuth) PK.renderAuth();
  };

  /* ================= boot ================= */
  PK.boot = () => {
    PK.users(); PK.resetCache();
    document.documentElement.lang = PK.lang;
    if (!PK.me()) { PK.renderPublic(); return; }
    PK.renderShell(); PK.router.render();
  };
})();
