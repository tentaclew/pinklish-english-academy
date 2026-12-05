# Pinklish 1609-редизайн — план реализации

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Добавить публичный лендинг уровня 1609sat.com/app и перевести всю оболочку Pinklish на тёмную тему с розовым акцентом, не ломая 30 существующих страниц.

**Architecture:** Токены темы остаются в `:root` внутри `css/styles.css` — переключаем их значения на тёмные и правим места с захардкоженными светлыми цветами. Эффекты MagicUI портируются в пару `css/fx.css` + `js/ui/fx.js` и инициализируются одной функцией `PK.fx.mount(root)` после каждого рендера. Лендинг — обычная страница `js/pages/landing.js`, которую рисует новый публичный роутер `PK.renderPublic()` при отсутствии сессии.

**Tech Stack:** ванильный ES5+/ES2017 JS в глобальном namespace `PK`, CSS с custom properties, lucide-иконки через UMD, никакой сборки. Верификация: `node --check` для синтаксиса, Chrome через скилл `claude-in-chrome` для роутов и скриншотов.

**Spec:** `docs/superpowers/specs/2026-12-05-pinklish-1609-redesign-design.md`

## Global Constraints

- Никакой сборки, никаких npm-зависимостей: сайт должен открываться с `file://` и с GitHub Pages.
- Весь интерполируемый текст — через `PK.esc` / `PK.attr`; строки интерфейса — через `PK.t`; учебные переводы — через `PK.T({ru, kk})`.
- Иконки — только `PK.icon("lucide-name")`. Эмодзи запрещены.
- Один `.hl` на заголовок страницы.
- Мобильная проверка на 375 px обязательна.
- Все строки лендинга регистрируются в трёх языках: `ru`, `kk`, `en`.
- Числа контента вычисляются из `PK.*` на рантайме, не вписываются литералами.
- Каждый эффект уважает `prefers-reduced-motion`; при выключенном JS контент остаётся видимым.
- Акцент — `#EC4899`; фиолетовые градиенты, свечения, градиентный текст, пульсации запрещены.
- Отзывы помечены как демонстрационные и в заголовке секции, и на каждой карточке.
- После изменений — поднять `?v=` у всех css/js в `index.html`.

---

### Task 1: Тёмный токен-слой

**Files:**
- Modify: `css/styles.css:6-62` (блок `:root`)
- Modify: `css/styles.css` — места с захардкоженными светлыми цветами: `.topbar`, `.overlay`, `.toast`, `.idcard`, `.medal.got`, `.heat i`, `.feedback`, `.video-frame`, `.thumb .dur`, `.uni-logo`, `.uni-fallback`, `.flip-face.back`, `.callout.warn`, `@media print`
- Test: ручная проверка в Chrome + `scripts/check-contrast.mjs`

**Interfaces:**
- Produces: токены `--bg --surface --surface-2 --surface-3 --ink --ink-2 --ink-3 --line --line-2 --accent --accent-ink --hl --ok --ok-bg --bad --bad-bg --warn --warn-bg --glass --ring-col`, используемые всеми последующими задачами.

- [ ] **Step 1: Написать проверку контраста**

Create `scripts/check-contrast.mjs`:

```js
// Контраст WCAG для пар токенов, значения парсятся из css/styles.css :root.
import { readFileSync } from "node:fs";
const css = readFileSync("css/styles.css", "utf8");
const root = css.slice(css.indexOf(":root"), css.indexOf("}", css.indexOf(":root")));
const vars = {};
for (const m of root.matchAll(/--([\w-]+):\s*([^;]+);/g)) vars[m[1]] = m[2].trim();
const hex = (h) => { const s = h.replace("#", ""); const n = s.length === 3 ? s.split("").map((c) => c + c).join("") : s; return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16)); };
const lin = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const L = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairs = [["ink", "bg"], ["ink", "surface"], ["ink-2", "bg"], ["ink-2", "surface"], ["ink-3", "bg"], ["ink-3", "surface"], ["accent", "surface"], ["ok", "surface"], ["bad", "surface"], ["warn", "surface"]];
let bad = 0;
for (const [fg, bgk] of pairs) {
  const r = ratio(vars["" + fg], vars["" + bgk]);
  const min = fg === "ink-3" || fg === "accent" ? 3 : 4.5;
  const pass = r >= min;
  if (!pass) bad++;
  console.log(`${pass ? "ok  " : "FAIL"} --${fg} on --${bgk}: ${r.toFixed(2)} (min ${min})`);
}
process.exit(bad ? 1 : 0);
```

- [ ] **Step 2: Запустить проверку на текущей светлой теме**

Run: `node scripts/check-contrast.mjs`
Expected: проходит (светлая тема валидна) — скрипт работает и парсит токены.

- [ ] **Step 3: Переключить `:root` на тёмные значения**

Значения берутся из таблицы палитры в спеке; добавить `--glass: rgba(11, 6, 9, 0.78)`, `--ring-col: rgba(236, 72, 153, 0.22)`, `color-scheme: dark`.

- [ ] **Step 4: Прогнать проверку контраста**

Run: `node scripts/check-contrast.mjs`
Expected: все строки `ok`. Если `--ink-2`/`--ink-3` не добирают — осветлять до прохождения.

- [ ] **Step 5: Починить захардкоженные светлые цвета**

Точки правки и их новое поведение:
`--topbar` фон → `var(--glass)`; `.overlay` → `rgba(5, 2, 4, 0.66)`; `.toast` → `--surface-2` с границей `--line-2` и текстом `--ink`; `.medal` неактивный → `--surface-3`; `.heat i` уровни → розовая шкала от 16% до 100% акцента; `.feedback.ok/.bad` → `--ok-bg/--bad-bg` (полупрозрачные); `.thumb .dur` остаётся тёмным; `.uni-logo`/`.uni-fallback` → белая подложка под PNG университета (логотип на прозрачном фоне тёмный, иначе исчезнет); `.flip-face.back` → `--surface-2` с розовой границей; `@media print` → принудительно светлые фон и текст, чтобы сертификат печатался.

- [ ] **Step 6: Проверить в браузере**

Открыть `index.html`, войти демо-аккаунтом студента, пройти по `#/dashboard`, `#/dictionary`, `#/flashcards`, `#/practice`, `#/progress`, `#/exams`, `#/profile`. Expected: нет белых «дыр», текст читается, кнопки видны, консоль чистая.

- [ ] **Step 7: Commit**

```bash
git add css/styles.css scripts/check-contrast.mjs
git commit -m "Switch the design tokens to a dark Pinklish theme"
```

---

### Task 2: Библиотека эффектов

**Files:**
- Create: `css/fx.css`
- Create: `js/ui/fx.js`
- Modify: `index.html` (подключить `css/fx.css` и `js/ui/fx.js` перед `js/core.js`)
- Modify: `js/core.js` — вызвать `PK.fx.mount(el)` в конце `PK.router.render` и в `PK.renderShell`

**Interfaces:**
- Consumes: токены из Task 1.
- Produces:
  - `PK.fx.mount(root)` — идемпотентно инициализирует все эффекты внутри `root`, помечая обработанные узлы `data-fx-done`.
  - `PK.fx.reduced()` → `boolean` — активен ли `prefers-reduced-motion`.
  - CSS-классы: `.fx-marquee`, `.fx-marquee.rev`, `.fx-marquee.pause-hover`, `.fx-beam`, `.fx-grid`, `.fx-dots`, `.fx-spot`, `.bento`, `.acc`.
  - Атрибуты: `data-ticker="<число>"`, `data-ticker-suffix`, `data-reveal`, `style="--d:<мс>"` для stagger.

- [ ] **Step 1: Написать `css/fx.css`**

Содержит: keyframes `fx-scroll` для marquee (две дорожки по 50% ширины, `--speed` по умолчанию 32s), `.fx-beam::after` с `conic-gradient` и `mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)` + `mask-composite: xor` (вариант `-webkit-mask-composite: xor` тоже прописать), `.fx-grid` и `.fx-dots` на градиентах с радиальной маской затухания, `.fx-spot::before` с `radial-gradient(240px at var(--mx) var(--my), ...)` и `opacity` по hover, `.bento` на `grid-template-columns: repeat(12, 1fr)` с классами `.t4/.t6/.t8/.t12` и `.r2`, `.acc` на `details[open]`, `[data-reveal]` стартовое состояние. В конце — блок `@media (prefers-reduced-motion: reduce)`, который гасит marquee (`animation: none`), луч и reveal (`opacity: 1; transform: none`).

- [ ] **Step 2: Написать `js/ui/fx.js`**

```js
/* Pinklish — portable UI effects (MagicUI behaviour, no dependencies). */
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  var PK = (G.PK = G.PK || {});
  var fx = (PK.fx = PK.fx || {});
  var DONE = "fxDone";

  fx.reduced = function () {
    return !!(G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  /* NumberTicker: counts up once, when scrolled into view. */
  function ticker(el) {
    var target = parseFloat(el.getAttribute("data-ticker"));
    if (!isFinite(target)) return;
    var dec = parseInt(el.getAttribute("data-ticker-dec") || "0", 10);
    var fmt = function (v) { return new Intl.NumberFormat(PK.lang === "en" ? "en-US" : "ru-RU", { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(v); };
    if (fx.reduced() || !G.IntersectionObserver) { el.textContent = fmt(target); return; }
    el.textContent = fmt(0);
    var run = function () {
      var t0 = performance.now(), dur = 1400;
      var step = function (t) {
        var p = Math.min(1, (t - t0) / dur);
        el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step); else el.textContent = fmt(target);
      };
      requestAnimationFrame(step);
    };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); run(); } });
    }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
  }

  /* BlurFade: reveal on scroll, stagger via --d. */
  function reveal(el) {
    if (fx.reduced() || !G.IntersectionObserver) { el.classList.add("in"); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
  }

  /* MagicCard: pointer spotlight. */
  function spot(el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }

  /* Marquee: duplicate the track so the loop is seamless. */
  function marquee(el) {
    var track = el.firstElementChild;
    if (!track) return;
    var copy = track.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    el.appendChild(copy);
  }

  var kinds = [
    ["[data-ticker]", ticker],
    ["[data-reveal]", reveal],
    [".fx-spot", spot],
    [".fx-marquee", marquee],
  ];

  fx.mount = function (root) {
    var scope = root || document;
    kinds.forEach(function (k) {
      PK.$$(k[0], scope).forEach(function (el) {
        if (el.dataset[DONE]) return;
        el.dataset[DONE] = "1";
        try { k[1](el); } catch (err) { console.error("fx", k[0], err); }
      });
    });
  };
})();
```

- [ ] **Step 3: Проверить синтаксис**

Run: `node --check js/ui/fx.js`
Expected: без вывода (успех).

- [ ] **Step 4: Подключить и вызвать**

В `index.html` добавить `<link rel="stylesheet" href="css/fx.css?v=...">` после `styles.css` и `<script src="js/ui/fx.js?v=...">` сразу после `js/core.js`. В `js/core.js` в `PK.router.render` после `PK.icons(el)` добавить `if (PK.fx) PK.fx.mount(el);`, в `PK.renderShell` после `PK.icons(root)` — то же для `root`.

- [ ] **Step 5: Проверить на живой странице**

Временно вставить в `#/dashboard` элемент `<span data-ticker="1307"></span>`, открыть страницу: число досчитывает до 1 307 один раз. Включить reduced-motion в DevTools (Rendering → Emulate CSS prefers-reduced-motion) — число показывается сразу. Убрать временный элемент.

- [ ] **Step 6: Commit**

```bash
git add css/fx.css js/ui/fx.js index.html js/core.js
git commit -m "Add a dependency-free port of the MagicUI effects we use"
```

---

### Task 3: Публичный роутинг и каркас лендинга

**Files:**
- Modify: `js/core.js` — `PK.boot`, `hashchange`, `PK.logout`, новый `PK.renderPublic`
- Create: `js/pages/landing.js` (на этом шаге — навбар, hero, финальный CTA, подвал)
- Create: `css/landing.css`
- Modify: `index.html` — подключить `css/landing.css` и `js/pages/landing.js`

**Interfaces:**
- Consumes: `PK.fx.mount`, токены, `PK.NAV`.
- Produces:
  - `PK.renderPublic()` — рисует лендинг либо экран входа по текущему хешу;
  - `PK.renderLanding()` — рисует лендинг в `#root`;
  - `PK.landingSections` — массив функций `() => string`, по одной на секцию; последующие задачи дописывают в него секции, а не правят разметку hero;
  - `PK.publicNavHTML()` и `PK.publicFootHTML()` — общие навбар и подвал публичных страниц (использует и `auth.js`).

- [ ] **Step 1: Ввести публичный роутинг в `js/core.js`**

```js
PK.renderPublic = function () {
  var hash = location.hash.replace(/^#\/?/, "");
  if (hash === "login" && PK.renderAuth) { PK.renderAuth(); return; }
  if (PK.renderLanding) PK.renderLanding(); else if (PK.renderAuth) PK.renderAuth();
};
```

`PK.boot`: вместо `if (!PK.me()) { PK.renderAuth(); return; }` → `if (!PK.me()) { PK.renderPublic(); return; }`.
`hashchange`-слушатель: `if (!PK.me()) PK.renderPublic(); else PK.router.render();`.
`PK.logout` после очистки сессии ведёт на `#/` и вызывает `PK.renderPublic()`.

- [ ] **Step 2: Проверить синтаксис и поведение**

Run: `node --check js/core.js`
Затем в браузере: выйти из аккаунта → показывается экран входа (лендинга ещё нет, фолбэк работает); `#/login` → экран входа. Консоль чистая.

- [ ] **Step 3: Написать каркас `js/pages/landing.js`**

Регистрирует строки в ru/kk/en (`land.*`), экспортирует `PK.landingSections = [heroSection]` и:

```js
PK.renderLanding = function () {
  document.title = PK.t("land.title") + " · Pinklish";
  document.getElementById("root").innerHTML =
    '<div class="lp">' + PK.publicNavHTML() +
    PK.landingSections.map(function (f) { return f(); }).join("") +
    PK.publicFootHTML() + "</div>";
  var root = document.getElementById("root");
  PK.icons(root);
  PK.fx.mount(root);
  PK.wireLanding(root);
};
```

`PK.wireLanding` навешивает переключатель языка (перерисовка через `PK.renderLanding`), плавный скролл по внутренним якорям и класс `scrolled` на навбаре при `scrollY > 8`.

Hero: бейдж «CEFR A0–C2 · перевод на русский и казахский», `h1` с `.hl` на «C2», лид, две кнопки («Начать бесплатно» → `#/login`, «Посмотреть разделы» → `#sections`), под ним `.fx-grid`.

- [ ] **Step 4: Проверить**

Run: `node --check js/pages/landing.js`
В браузере без сессии: открывается лендинг, навбар липкий, кнопка «Войти» ведёт на экран входа, язык переключается, на 375 px навбар сворачивается, консоль чистая.

- [ ] **Step 5: Commit**

```bash
git add js/core.js js/pages/landing.js css/landing.css index.html
git commit -m "Serve a public landing page when there is no session"
```

---

### Task 4: Секции лендинга — продукт

**Files:**
- Modify: `js/pages/landing.js` (добавить секции в `PK.landingSections`)
- Modify: `css/landing.css`

**Interfaces:**
- Consumes: `PK.landingSections`, `PK.NAV`, `PK.NAV_ICONS`, `PK.words`, `PK.topics`, `PK.videos`, `PK.grammar`, `PK.tenses`, `PK.examBank`, `PK.readings`, `PK.listening`, `PK.scenarios`, `PK.fx`.
- Produces: секции `sectionsMap`, `demoDash`, `counters`, `steps` в том же массиве.

- [ ] **Step 1: Карта платформы**

Строится из `PK.NAV`: 6 карточек-групп, внутри — пункты с иконками `PK.NAV_ICONS`. Ссылки ведут на `#/login` (без сессии раздел недоступен), подпись «Доступно после входа». Класс `.fx-spot` на карточках групп, `data-reveal` со stagger `--d`.

- [ ] **Step 2: Демо-дашборд**

Карточка `.lp-dash.fx-beam` с шестью плитками: уровень B1 с прогресс-кольцом, «дней подряд» (ticker), «слов на повтор сегодня» (ticker), план дня (4 строки с прогрессом), слабые темы (3 строки с процентами), heatmap активности (`.heat`, 91 ячейка, детерминированный псевдослучайный паттерн — не `Math.random`, чтобы вид был стабильным между рендерами). Над карточкой — подпись, что это демонстрация интерфейса.

- [ ] **Step 3: Счётчики**

Пять чисел из данных: `PK.words.length`, `PK.topics.length` и `PK.topics.length * 5` уроков, `PK.videos.length`, `PK.grammar.length + PK.tenses.length`, `Object.keys(PK.examBank).length`. Все — через `data-ticker`. Если массив не загружен, ячейка не выводится (защита от `undefined.length`).

- [ ] **Step 4: Пять шагов**

Диагностика → уровень → уроки → интервальное повторение 1·3·7·14·30 → экзамен. Нумерованные плитки, соединённые SVG-линией `.fx-line` (на мобильном линия скрыта).

- [ ] **Step 5: Проверить**

Run: `node --check js/pages/landing.js && node scripts/check-contrast.mjs`
В браузере: числа совпадают с реальными (`PK.words.length` в консоли), счётчики досчитывают один раз, heatmap одинаковая после перерисовки, на 375 px секции в одну колонку, консоль чистая.

- [ ] **Step 6: Commit**

```bash
git add js/pages/landing.js css/landing.css
git commit -m "Add the platform map, demo dashboard, counters and steps sections"
```

---

### Task 5: Секции лендинга — доказательства

**Files:**
- Modify: `js/pages/landing.js`
- Modify: `css/landing.css`

**Interfaces:**
- Consumes: то же плюс `PK.pron`, `PK.T`.
- Produces: секции `exerciseDemo`, `marquee`, `vocabDemo`, `labs`, `reviews`, `faq`, `plans`, `finalCta`.

- [ ] **Step 1: Демо упражнения**

Берёт первый вопрос из `PK.examBank.A2.vocab` (с фолбэком на `PK.diagnostic[0]`), рисует вопрос и варианты как статичную неинтерактивную карточку в виде нашего движка упражнений, с подписью «так выглядит задание».

- [ ] **Step 2: Marquee**

Две дорожки: уровни A0…C2 и названия разделов из `PK.NAV`; вторая — `rev`. `pause-hover` включён. Логотип университета через `PK.uniLogoWide()` слева от первой дорожки.

- [ ] **Step 3: Демо словарной карточки**

Выбирает слово уровня B1 из `PK.words` по фиксированному индексу (детерминированно): английское слово, IPA, русская транскрипция, ru/kk переводы, определение, пример с выделенным словом, синонимы. Разметка повторяет настоящую карточку словаря.

- [ ] **Step 4: Три лаборатории**

Грамматика (правило из `PK.grammar[0]`), аудирование (`PK.listening[0]`), произношение (звук из `PK.pron.sounds[0]`) — по карточке с реальным содержимым и подписью, сколько всего материала в разделе.

- [ ] **Step 5: Демонстрационные отзывы**

Заголовок секции: «Как выглядят отзывы студентов» + подзаголовок «Демонстрационные примеры интерфейса: имена и цифры вымышленные». На каждой из трёх карточек — бейдж «Демо-пример». Никаких ссылок на внешние «официальные отчёты», никаких утверждений о реальных результатах.

- [ ] **Step 6: FAQ, тарифы, финальный CTA**

FAQ — 8 вопросов на `<details class="acc">` (что это за проект, какие уровни, чем помогает казахский перевод, как работает повторение, нужен ли интернет, бесплатно ли, кто автор, как получить аккаунт). Тарифы — Free/Pro плитки, повторяющие `#/pricing`. Финальный CTA — одна кнопка на `#/login` и строка про университет.

- [ ] **Step 7: Проверить**

Run: `node --check js/pages/landing.js`
В браузере: лендинг прокручивается без дёрганий, marquee бесшовный и встаёт при hover, аккордеон раскрывается с клавиатуры (Enter/Space на `summary`), на 375 px ничего не вылезает за экран (`document.documentElement.scrollWidth === window.innerWidth`), консоль чистая.

- [ ] **Step 8: Commit**

```bash
git add js/pages/landing.js css/landing.css
git commit -m "Add exercise, vocabulary, labs, demo reviews, FAQ and pricing sections"
```

---

### Task 6: Оболочка, вход и дашборд

**Files:**
- Modify: `js/core.js` — `PK.renderShell` (сайдбар, топбар, подвал)
- Modify: `js/pages/auth.js` — экран входа на тёмной теме + возврат на лендинг
- Modify: `js/pages/dashboard.js` — bento-раскладка
- Modify: `css/styles.css` — стили сайдбара/топбара под тёмную тему, `.bento`

**Interfaces:**
- Consumes: `PK.fx`, токены, `PK.publicNavHTML`.
- Produces: обновлённую оболочку; классы `.bento`, `.tile`, используемые дашбордом.

- [ ] **Step 1: Сайдбар и топбар**

Активный пункт: подложка `color-mix(in srgb, var(--accent) 14%, transparent)`, левый индикатор 2 px, цвет `--ink`. Топбар — `var(--glass)` + `backdrop-filter`. Стрик и XP — `data-ticker`. Кнопка «Выйти» ведёт на лендинг.

- [ ] **Step 2: Экран входа**

Левая колонка — тёмная с `.fx-grid` и hero-типографикой лендинга; добавить ссылку «← На главную» (`#/`). Демо-аккаунты — карточки `.fx-spot`.

- [ ] **Step 3: Дашборд**

Bento: крупная плитка «твой уровень + прогресс» (`.t8.r2`), «слова на повтор» (`.t4`), «стрик» (`.t4`), план дня (`.t6`), слабые темы (`.t6`), heatmap (`.t12`). Существующая логика данных не меняется — меняется только раскладка и обёртки.

- [ ] **Step 4: Проверить**

Run: `node --check js/core.js js/pages/auth.js js/pages/dashboard.js`
В браузере: вход студентом и учителем, сайдбар на 375 px открывается и закрывается, дашборд не теряет ни одного блока по сравнению с прежней версией, выход ведёт на лендинг, консоль чистая.

- [ ] **Step 5: Commit**

```bash
git add js/core.js js/pages/auth.js js/pages/dashboard.js css/styles.css
git commit -m "Rebuild the app shell, sign-in screen and dashboard on the dark theme"
```

---

### Task 7: unslop-проход и финальная проверка

**Files:**
- Modify: любые файлы по результатам прохода
- Modify: `index.html` — поднять `?v=`

**Interfaces:**
- Consumes: всё выше.

- [ ] **Step 1: Пройти скилл unslop по лендингу и дашборду**

Порядок скилла: отступы → цвет → иконки → копирайтинг → типографика → раскладка → детали → визуал → анимация. Фиксировать правки по ходу.

- [ ] **Step 2: Прогон всех роутов**

В консоли браузера:

```js
for (const id of Object.keys(PK.PAGES)) { location.hash = "#/" + id; await new Promise(r => setTimeout(r, 120)); }
```

Expected: ни одной ошибки в консоли. Повторить в роли учителя и на языках `kk`, `en`.

- [ ] **Step 3: Проверка горизонтального скролла на 375 px**

```js
document.documentElement.scrollWidth <= window.innerWidth + 1
```

Expected: `true` на лендинге, входе и дашборде.

- [ ] **Step 4: Контраст и reduced-motion**

Run: `node scripts/check-contrast.mjs`
Expected: все `ok`. В DevTools включить reduced-motion: marquee стоит, счётчики показывают финальные значения, луч не движется.

- [ ] **Step 5: Поднять `?v=` и закоммитить**

```bash
git add -A
git commit -m "Polish the redesign and bump the asset cache keys"
```

---

## Self-Review

- Покрытие спеки: палитра и захардкоженные цвета — Task 1; порты компонентов — Task 2 (marquee, ticker, beam, grid/dots, spotlight, blur-fade, bento, accordion) и Task 4 (`.fx-line`); публичный роутинг — Task 3; 15 секций лендинга — Task 3 (1–3, 15), Task 4 (4–7), Task 5 (8–14); оболочка, вход, дашборд, подвал — Task 6; проверка — Task 1 Step 6, Task 7 целиком.
- Имена сквозные и совпадают между задачами: `PK.fx.mount`, `PK.fx.reduced`, `PK.renderPublic`, `PK.renderLanding`, `PK.landingSections`, `PK.publicNavHTML`, `PK.publicFootHTML`, `data-ticker`, `data-reveal`, `.fx-spot`, `.fx-marquee`, `.fx-beam`, `.fx-grid`, `.fx-line`, `.bento`, `.acc`.
- Плейсхолдеров нет: единственный «TODO» в проекте — намеренный маркер в разметке отзывов, и он описан как требование.
