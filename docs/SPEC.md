# Pinklish — internal build notes

Static site, no build step, no frameworks: classic `<script>` files sharing one global namespace `PK`,
so it opens from `file://` and from GitHub Pages.

Load order (index.html): lucide icons → jsPDF → `js/core.js` → `js/i18n.js` → `js/data/*.js` → `js/pages/*.js` → `js/app.js`.

- `js/core.js` — storage, demo accounts and roles, progress, spaced repetition (1·3·7·14·30 days), achievements,
  speech (Web Speech API), online services (MyMemory translation, LanguageTool checking), router, UI helpers,
  exercise engine (`PK.exercise`) and vocabulary task generator (`PK.wordItems`).
- `js/i18n.js` — base UI strings in ru / kk / en. Each page registers its own strings with `PK.addStrings`.
- `js/data/` — learning content: words (`PK.addWords` rows), topics → 5 lessons each, grammar + tenses,
  reading, listening, translator school, speaking scenarios, exam banks, pronunciation, real YouTube videos.
- `js/pages/` — one file per section, each calls `PK.page(id, { render(el, params) { … } })`.

Page rules: escape interpolated text with `PK.esc`, UI strings through `PK.t`, learning translations through `PK.T({ru, kk})`,
icons with `PK.icon("lucide-name")`, one `.hl` highlighted word per page title, no emoji, mobile at 375 px.
