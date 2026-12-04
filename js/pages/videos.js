/* Pinklish — video library and single video lesson (real videos from a public YouTube channel). */
(function () {
  "use strict";

  PK.addStrings({
    ru: {
      "vd.title": "Видеоуроки по *уровням*", "vd.sub": "Экспресс-курс с публичного YouTube-канала: смотрите, отмечайте просмотренное и закрепляйте заданиями.",
      "vd.search": "Поиск по названию", "vd.fav": "Избранное", "vd.watched": "Просмотрено", "vd.count": "{n} видео", "vd.progress": "Просмотрено {done} из {total}",
      "vd.source": "Видео взяты с публичного канала «{author}» и показываются через YouTube. Для уровня C2 у этого автора пока нет видео.", "vd.channel": "Открыть канал",
      "vd.c2empty": "Для уровня C2 у автора пока нет видеоуроков. Используйте материалы уровня C1, Школу переводчиков и аудирование.",
      "vd.none": "Ничего не найдено", "vd.noneFav": "В избранном пока пусто. Отмечайте видео сердечком.", "vd.course": "Экспресс-курс", "vd.lesson": "Урок", "vd.full": "Весь уровень",
      "vd.notFound": "Видео не найдено", "vd.back": "Все видео", "vd.youtube": "Смотреть на YouTube", "vd.ytNote": "Если видео не загружается, откройте его на YouTube.",
      "vd.author": "Автор", "vd.duration": "Длительность", "vd.markWatched": "Отметить просмотренным", "vd.isWatched": "Просмотрено", "vd.addFav": "В избранное", "vd.inFav": "В избранном",
      "vd.notes": "Мои заметки", "vd.notesPh": "Новые слова, правила, вопросы к преподавателю…", "vd.saved": "Сохранено", "vd.next": "Следующий урок", "vd.prev": "Предыдущий урок",
      "vd.practice": "Практика по уровню", "vd.practiceSub": "6 случайных заданий из тем уровня {level}", "vd.newSet": "Новые задания", "vd.noPractice": "Задания для этого уровня появятся вместе с уроками",
    },
    kk: {
      "vd.title": "Деңгейлер бойынша *бейнесабақтар*", "vd.sub": "Ашық YouTube-арнадағы жедел курс: көріңіз, көргеніңізді белгілеңіз және тапсырмалармен бекітіңіз.",
      "vd.search": "Атауы бойынша іздеу", "vd.fav": "Таңдаулылар", "vd.watched": "Көрілді", "vd.count": "{n} бейне", "vd.progress": "{total} ішінен {done} көрілді",
      "vd.source": "Бейнелер «{author}» ашық арнасынан алынған және YouTube арқылы көрсетіледі. Бұл автордың C2 деңгейіне әзірге бейнесі жоқ.", "vd.channel": "Арнаны ашу",
      "vd.c2empty": "Автордың C2 деңгейіне әзірге бейнесабағы жоқ. C1 деңгейінің материалдарын, Аудармашылар мектебін және тыңдалымды пайдаланыңыз.",
      "vd.none": "Ештеңе табылмады", "vd.noneFav": "Таңдаулылар әзірге бос. Бейнелерді жүрекшемен белгілеңіз.", "vd.course": "Жедел курс", "vd.lesson": "Сабақ", "vd.full": "Бүкіл деңгей",
      "vd.notFound": "Бейне табылмады", "vd.back": "Барлық бейне", "vd.youtube": "YouTube-та көру", "vd.ytNote": "Бейне жүктелмесе, оны YouTube-та ашыңыз.",
      "vd.author": "Авторы", "vd.duration": "Ұзақтығы", "vd.markWatched": "Көрілді деп белгілеу", "vd.isWatched": "Көрілді", "vd.addFav": "Таңдаулыларға", "vd.inFav": "Таңдаулыларда",
      "vd.notes": "Менің жазбаларым", "vd.notesPh": "Жаңа сөздер, ережелер, оқытушыға сұрақтар…", "vd.saved": "Сақталды", "vd.next": "Келесі сабақ", "vd.prev": "Алдыңғы сабақ",
      "vd.practice": "Деңгей бойынша жаттығу", "vd.practiceSub": "{level} деңгейі тақырыптарынан кездейсоқ 6 тапсырма", "vd.newSet": "Жаңа тапсырмалар", "vd.noPractice": "Бұл деңгейдің тапсырмалары сабақтармен бірге қосылады",
    },
    en: {
      "vd.title": "Video lessons by *level*", "vd.sub": "An express course from a public YouTube channel: watch, mark what you've seen and practise.",
      "vd.search": "Search by title", "vd.fav": "Favourites", "vd.watched": "Watched", "vd.count": "{n} videos", "vd.progress": "Watched {done} of {total}",
      "vd.source": "Videos come from the public channel “{author}” and play via YouTube. This author has no C2 videos yet.", "vd.channel": "Open channel",
      "vd.c2empty": "This author has no C2 video lessons yet. Use C1 materials, the translator school and listening practice.",
      "vd.none": "Nothing found", "vd.noneFav": "No favourites yet. Tap the heart on a video.", "vd.course": "Express course", "vd.lesson": "Lesson", "vd.full": "Whole level",
      "vd.notFound": "Video not found", "vd.back": "All videos", "vd.youtube": "Watch on YouTube", "vd.ytNote": "If the video doesn't load, open it on YouTube.",
      "vd.author": "Author", "vd.duration": "Duration", "vd.markWatched": "Mark as watched", "vd.isWatched": "Watched", "vd.addFav": "Add to favourites", "vd.inFav": "In favourites",
      "vd.notes": "My notes", "vd.notesPh": "New words, rules, questions for the teacher…", "vd.saved": "Saved", "vd.next": "Next lesson", "vd.prev": "Previous lesson",
      "vd.practice": "Level practice", "vd.practiceSub": "6 random tasks from level {level} topics", "vd.newSet": "New set", "vd.noPractice": "Tasks for this level will appear with the lessons",
    },
  });

  const hl = (s) => PK.esc(s).replace(/\*(.+?)\*/, '<span class="hl">$1</span>');
  const vstate = (id) => { const p = PK.P(); p.videos = p.videos || {}; return p.videos[id] || {}; };
  const vset = (id, patch) => { const p = PK.P(); p.videos = p.videos || {}; p.videos[id] = Object.assign({}, p.videos[id] || {}, patch); PK.save(); };
  const lessonLabel = (v) => `${PK.t("vd.course")} · ${v.n ? PK.t("vd.lesson") + " " + v.n : PK.t("vd.full")}`;
  const all = () => (PK.videos || []).slice().sort((a, b) => PK.levelIdx(a.level) - PK.levelIdx(b.level) || (a.n || 0) - (b.n || 0));

  /* =============== library =============== */
  PK.page("videos", {
    render(el) {
      const vids = all();
      let lvl = "all", q = "", fav = false;
      const watchedN = vids.filter((v) => vstate(v.id).watched).length;
      el.innerHTML = `
        <div class="page-head"><div><h1>${hl(PK.t("vd.title"))}</h1><p>${PK.esc(PK.t("vd.sub"))}</p></div><div class="actions"><span class="badge pink num" style="height:32px;padding:0 12px">${PK.icon("circle-play")}${PK.esc(PK.t("vd.progress", { done: watchedN, total: vids.length }))}</span></div></div>
        <div class="callout mb16">${PK.icon("info")}<div class="grow">${PK.esc(PK.t("vd.source", { author: PK.VIDEO_AUTHOR || "YouTube" }))}${PK.VIDEO_CHANNEL ? ` <a href="${PK.attr(PK.VIDEO_CHANNEL)}" target="_blank" rel="noopener">${PK.esc(PK.t("vd.channel"))}</a>` : ""}</div></div>
        <div class="row mb16"><label class="search grow" style="min-width:220px">${PK.icon("search")}<input class="input" type="search" data-q placeholder="${PK.attr(PK.t("vd.search"))}" aria-label="${PK.attr(PK.t("vd.search"))}"/></label></div>
        <div class="chips scroll mb24" data-chips>
          <button class="chip on" data-l="all">${PK.esc(PK.t("ui.all"))}</button>
          ${PK.LEVEL_IDS.map((l) => `<button class="chip" data-l="${l}">${l}</button>`).join("")}
          <button class="chip" data-fav>${PK.icon("heart")}${PK.esc(PK.t("vd.fav"))}</button>
        </div>
        <div class="stack-lg" data-list></div>`;
      const list = el.querySelector("[data-list]");
      const card = (v) => {
        const s = vstate(v.id);
        return `<div class="card flat" style="padding:10px;position:relative">
          <a href="#/video/${PK.attr(v.id)}" style="color:inherit;display:block"><div class="thumb"><img loading="lazy" src="https://i.ytimg.com/vi/${PK.attr(v.id)}/mqdefault.jpg" alt=""/><span class="dur">${PK.esc(PK.fmtDur(v.dur))}</span>${s.watched ? `<span class="seen badge ok">${PK.icon("check")}${PK.esc(PK.t("vd.watched"))}</span>` : ""}</div>
          <div class="row nowrap mt8" style="gap:8px"><span class="lvl">${PK.esc(v.level)}</span><span class="tiny muted">${PK.esc(lessonLabel(v))}</span></div>
          <div class="small mt8" style="font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${PK.esc(v.title)}</div></a>
          <div class="row between mt8"><span class="tiny muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:75%">${PK.esc(PK.VIDEO_AUTHOR || "")}</span><button class="btn btn-ghost btn-sm btn-icon" data-heart="${PK.attr(v.id)}" aria-pressed="${s.fav ? "true" : "false"}" title="${PK.attr(PK.t(s.fav ? "vd.inFav" : "vd.addFav"))}" style="${s.fav ? "color:var(--pink-700)" : ""}">${PK.icon("heart")}</button></div>
        </div>`;
      };
      function draw() {
        const nq = PK.norm(q);
        const levels = lvl === "all" ? PK.LEVEL_IDS : [lvl];
        let html = "";
        levels.forEach((l) => {
          const L = PK.level(l);
          const vs = vids.filter((v) => v.level === l && (!nq || PK.norm(v.title).includes(nq) || PK.norm(lessonLabel(v)).includes(nq)) && (!fav || vstate(v.id).fav));
          if (l === "C2" && !nq && !fav && !vids.some((v) => v.level === "C2")) {
            html += `<section><div class="row mb16"><span class="lvl">C2</span><h2>${PK.esc(L.name)}</h2></div><div class="card"><div class="empty">${PK.icon("circle-play")}<p>${PK.esc(PK.t("vd.c2empty"))}</p></div></div></section>`;
            return;
          }
          if (!vs.length) return;
          html += `<section><div class="row mb16"><span class="lvl">${l}</span><h2>${PK.esc(L.name)}</h2><span class="small muted">${PK.esc(PK.t("vd.count", { n: vs.length }))}</span></div><div class="grid gauto">${vs.map(card).join("")}</div></section>`;
        });
        list.innerHTML = html || `<div class="card"><div class="empty">${PK.icon(fav ? "heart" : "search")}<p>${PK.esc(fav ? PK.t("vd.noneFav") : PK.t("vd.none"))}</p></div></div>`;
        PK.icons(list);
      }
      el.querySelector("[data-chips]").onclick = (e) => {
        const c = e.target.closest(".chip"); if (!c) return;
        if (c.hasAttribute("data-fav")) { fav = !fav; c.classList.toggle("on", fav); }
        else { lvl = c.dataset.l; el.querySelectorAll("[data-l]").forEach((x) => x.classList.toggle("on", x === c)); }
        draw();
      };
      el.querySelector("[data-q]").addEventListener("input", PK.debounce((e) => { q = e.target.value; draw(); }, 150));
      list.addEventListener("click", (e) => {
        const h = e.target.closest("[data-heart]"); if (!h) return;
        e.preventDefault(); const id = h.dataset.heart; const on = !vstate(id).fav; vset(id, { fav: on });
        PK.toast(PK.t(on ? "vd.inFav" : "vd.fav"), "heart");
        draw();
      });
      draw();
    },
  });

  /* =============== single video =============== */
  PK.page("video", {
    hidden: true,
    render(el, params) {
      const id = String(params[0] || "");
      const v = (PK.videos || []).find((x) => x.id === id);
      if (!v) { el.innerHTML = `<div class="empty">${PK.icon("circle-play")}<h2>${PK.esc(PK.t("vd.notFound"))}</h2><a class="btn mt16" href="#/videos">${PK.icon("arrow-left")}${PK.esc(PK.t("vd.back"))}</a></div>`; return; }
      const same = all().filter((x) => x.level === v.level);
      const i = same.findIndex((x) => x.id === v.id);
      const next = same[i + 1] || null, prev = i > 0 ? same[i - 1] : null;
      const s = vstate(id);
      const L = PK.level(v.level);
      const yt = "https://www.youtube.com/watch?v=" + encodeURIComponent(v.id);
      const pool = (PK.topics || []).filter((t) => t.level === v.level).flatMap((t) => t.tasks || []);
      el.innerHTML = `
        <div class="page-head"><div><div class="row small muted mb8"><span class="lvl">${PK.esc(v.level)}</span><span>${PK.esc(L.name)}</span></div><h1>${PK.esc(PK.t("vd.course"))} · <span class="hl">${PK.esc(v.n ? PK.t("vd.lesson") + " " + v.n : PK.t("vd.full"))}</span></h1></div><div class="actions"><a class="btn" href="#/videos">${PK.icon("arrow-left")}${PK.esc(PK.t("vd.back"))}</a></div></div>
        <div class="grid" style="grid-template-columns:minmax(0,1.7fr) minmax(0,1fr)" data-cols>
          <div class="stack">
            <div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${PK.attr(encodeURIComponent(v.id))}?rel=0" title="${PK.attr(v.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
            <div class="row between"><a class="btn" href="${PK.attr(yt)}" target="_blank" rel="noopener">${PK.icon("external-link")}${PK.esc(PK.t("vd.youtube"))}</a><span class="tiny muted">${PK.esc(PK.t("vd.ytNote"))}</span></div>
            <div class="card"><h2 style="font-size:18px">${PK.esc(v.title)}</h2>
              <div class="row mt12 small soft-text"><span>${PK.icon("user-round")} </span><span>${PK.esc(PK.t("vd.author"))}: ${PK.esc(PK.VIDEO_AUTHOR || "—")}</span></div>
              <div class="row mt8"><span class="badge">${PK.icon("timer")}${PK.esc(PK.fmtDur(v.dur))}</span><span class="lvl">${PK.esc(v.level)}</span><span class="badge pink">${PK.esc(lessonLabel(v))}</span></div>
              <div class="row mt16" data-acts></div>
            </div>
            <div class="card pad-lg"><div class="card-head"><h3>${PK.icon("dumbbell")}${PK.esc(PK.t("vd.practice"))}</h3>${pool.length ? `<button class="btn btn-sm btn-ghost" data-newset>${PK.icon("shuffle")}${PK.esc(PK.t("vd.newSet"))}</button>` : ""}</div>
              ${pool.length ? `<p class="small muted">${PK.esc(PK.t("vd.practiceSub", { level: v.level }))}</p><div data-ex></div>` : `<p class="small muted">${PK.esc(PK.t("vd.noPractice"))}</p>`}</div>
          </div>
          <div class="stack">
            <div class="card"><div class="card-head"><h3>${PK.icon("square-pen")}${PK.esc(PK.t("vd.notes"))}</h3><span class="tiny muted" data-saved></span></div>
              <textarea class="textarea" data-note rows="8" placeholder="${PK.attr(PK.t("vd.notesPh"))}" aria-label="${PK.attr(PK.t("vd.notes"))}">${PK.esc(s.note || "")}</textarea></div>
            <div class="card stack">
              ${next ? `<a class="btn btn-primary btn-block" href="#/video/${PK.attr(next.id)}">${PK.esc(PK.t("vd.next"))}${PK.icon("arrow-right")}</a>` : ""}
              ${prev ? `<a class="btn btn-block" href="#/video/${PK.attr(prev.id)}">${PK.icon("arrow-left")}${PK.esc(PK.t("vd.prev"))}</a>` : ""}
              ${PK.canLevel(v.level) ? `<a class="btn btn-ghost btn-block" href="#/level/${PK.attr(v.level)}">${PK.icon("layers")}${PK.esc(PK.t("nav.level"))} ${PK.esc(v.level)}</a>` : ""}
            </div>
          </div>
        </div>`;
      if (!document.getElementById("pk-levels-css")) { const st = document.createElement("style"); st.id = "pk-levels-css"; st.textContent = "@media (max-width:900px){[data-cols]{grid-template-columns:1fr !important}}"; document.head.appendChild(st); }

      const acts = el.querySelector("[data-acts]");
      function drawActs() {
        const st = vstate(id);
        acts.innerHTML = `<button class="btn ${st.watched ? "btn-soft" : "btn-primary"}" data-w>${PK.icon(st.watched ? "circle-check" : "eye")}${PK.esc(PK.t(st.watched ? "vd.isWatched" : "vd.markWatched"))}</button><button class="btn ${st.fav ? "btn-soft" : ""}" data-f aria-pressed="${st.fav ? "true" : "false"}">${PK.icon("heart")}${PK.esc(PK.t(st.fav ? "vd.inFav" : "vd.addFav"))}</button>`;
        PK.icons(acts);
        acts.querySelector("[data-w]").onclick = () => {
          const cur = vstate(id);
          if (!cur.watched) { vset(id, { watched: true, watchedAt: new Date().toISOString() }); if (!cur.awarded) { vset(id, { awarded: true }); PK.award(15, "listening"); } }
          else vset(id, { watched: false });
          drawActs();
        };
        acts.querySelector("[data-f]").onclick = () => { vset(id, { fav: !vstate(id).fav }); drawActs(); };
      }
      drawActs();

      const ta = el.querySelector("[data-note]"); const saved = el.querySelector("[data-saved]");
      let savedT = null;
      const flush = () => { if ((vstate(id).note || "") !== ta.value) vset(id, { note: ta.value }); };
      const save = PK.debounce(() => { if (!document.body.contains(ta)) return; flush(); saved.textContent = PK.t("vd.saved"); clearTimeout(savedT); savedT = setTimeout(() => (saved.textContent = ""), 1500); }, 500);
      ta.addEventListener("input", () => { saved.textContent = ""; save(); });

      const exEl = el.querySelector("[data-ex]");
      const runEx = () => { if (exEl) PK.exercise(exEl, PK.sample(pool, 6), { skill: "grammar" }); };
      runEx();
      const ns = el.querySelector("[data-newset]"); if (ns) ns.onclick = runEx;

      return () => { flush(); clearTimeout(savedT); PK.stopSpeak(); };
    },
  });
})();
