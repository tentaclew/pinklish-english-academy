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

## Dark theme, landing and effects (2026-12-05)

Theme tokens live in the `:root` block of `css/styles.css` and are dark; `scripts/check-contrast.mjs`
asserts the WCAG ratios of every text/surface pair and must pass before a release.

- `css/fx.css` + `js/ui/fx.js` — hand-ported MagicUI effects with no dependencies: `[data-ticker]`
  (number ticker), `[data-reveal]` (blur fade), `.fx-marquee`, `.fx-beam`, `.fx-grid`, `.fx-dots`,
  `.fx-spot` (magic card), `.bento`, `.acc`. `PK.fx.mount(root)` is idempotent and runs after every
  render (`PK.router.render`, `PK.renderShell`, `PK.renderLanding`, `PK.renderAuth`).
- `js/pages/landing.js` + `css/landing.css` — the public landing. Sections are functions in
  `PK.landingSections`; every number comes from `PK.words/topics/videos/grammar/examBank` at runtime.
  The reviews section is deliberately marked as a demonstration — never present it as real feedback.
- Without a session `PK.renderPublic()` routes `#/login` to the sign-in screen and everything else
  to the landing; `PK.publicNavHTML()` / `PK.publicFootHTML()` are shared by both.

### Verification

`node scripts/smoke.mjs` drives headless Chrome over CDP: it opens every route in `PK.PAGES` as
student and teacher in ru/kk/en, plus the landing in three languages, and fails on console errors,
page exceptions, horizontal overflow and content spilling out of a card. Run all three before pushing:

```
node scripts/check-contrast.mjs
node scripts/smoke.mjs
node scripts/smoke.mjs --width=375
node scripts/smoke.mjs --reduced
```

`--shots` also writes screenshots to the scratchpad.
