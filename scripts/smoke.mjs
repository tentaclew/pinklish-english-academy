/* Прогон всех роутов Pinklish в headless Chrome через CDP.
   Ловит ошибки консоли и исключения, снимает скриншоты.
   Запуск: node scripts/smoke.mjs [--shots] [--width=375] */
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const ROOT = process.cwd();
const args = process.argv.slice(2);
const SHOTS = args.includes("--shots");
const REDUCED = args.includes("--reduced");
const WIDTH = Number((args.find((a) => a.startsWith("--width=")) || "--width=1440").split("=")[1]);
const HEIGHT = WIDTH < 700 ? 900 : 1000;
const OUT = process.env.SHOT_DIR || "/private/tmp/claude-501/-Users-ultra-Projects-pinklish-academy/af7ea223-5183-4299-b8b3-0c2726ba0115/scratchpad/shots";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };

const server = createServer(async (req, res) => {
  const path = decodeURIComponent(req.url.split("?")[0]);
  const file = join(ROOT, normalize(path === "/" ? "/index.html" : path));
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404).end("404"); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}/`;

const profile = join(OUT, "..", "chrome-profile");
await rm(profile, { recursive: true, force: true });
const chrome = spawn(CHROME, [
  "--headless=new", "--remote-debugging-port=9333", `--user-data-dir=${profile}`,
  "--no-first-run", "--no-default-browser-check", "--disable-gpu", "--mute-audio",
  `--window-size=${WIDTH},${HEIGHT}`, "about:blank",
], { stdio: "ignore" });

const until = async (fn, ms = 15000) => {
  const t0 = Date.now();
  for (;;) {
    try { const v = await fn(); if (v) return v; } catch {}
    if (Date.now() - t0 > ms) throw new Error("timeout");
    await new Promise((r) => setTimeout(r, 150));
  }
};
const version = await until(async () => (await fetch("http://127.0.0.1:9333/json/version")).json());

const target = await (await fetch(`http://127.0.0.1:9333/json/new?${encodeURIComponent(base)}`, { method: "PUT" })).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });

let id = 0;
const waiting = new Map();
const problems = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); return; }
  if (m.method === "Runtime.exceptionThrown") {
    const d = m.params.exceptionDetails;
    problems.push({ where: current, kind: "exception", text: (d.exception && (d.exception.description || d.exception.value)) || d.text });
  }
  if (m.method === "Runtime.consoleAPICalled" && (m.params.type === "error" || m.params.type === "assert")) {
    problems.push({ where: current, kind: "console." + m.params.type, text: m.params.args.map((a) => a.description || a.value || a.type).join(" ") });
  }
};
const send = (method, params = {}) => new Promise((res) => { const n = ++id; waiting.set(n, res); ws.send(JSON.stringify({ id: n, method, params })); });
const evaluate = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
  const d = r.result && r.result.exceptionDetails;
  if (d) throw new Error("evaluate: " + (d.exception && d.exception.description || d.text) + " :: " + expr.slice(0, 80));
  return r.result && r.result.result && r.result.result.value;
};

let current = "boot";
await send("Runtime.enable");
await send("Page.enable");
if (REDUCED) await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await send("Emulation.setDeviceMetricsOverride", { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: WIDTH < 700 });
await send("Page.navigate", { url: base });
await until(() => evaluate("!!(window.PK && PK.PAGES && PK.boot && document.querySelector('#root').children.length)"));

const shot = async (name) => {
  if (!SHOTS) return;
  await mkdir(OUT, { recursive: true });
  /* дожидаемся появления и счётчиков, иначе снимок ловит середину анимации */
  const pages = await evaluate("Math.ceil(document.body.scrollHeight / window.innerHeight)");
  for (let i = 0; i <= pages; i++) {
    await evaluate(`window.scrollTo(0, window.innerHeight * ${i}); 1`);
    await new Promise((r) => setTimeout(r, 160));
  }
  await evaluate("window.scrollTo(0, 0); document.querySelectorAll('[data-reveal]').forEach(function(e){e.classList.add('in')}); 1");
  await new Promise((r) => setTimeout(r, 1600));
  const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
  await writeFile(join(OUT, `${WIDTH}-${name}.png`), Buffer.from(r.result.data, "base64"));
};

const routes = await evaluate("Object.keys(PK.PAGES)");
const log = [];
const step = async (label, expr, { shotName } = {}) => {
  current = label;
  await evaluate(expr);
  await new Promise((r) => setTimeout(r, 220));
  const overflow = await evaluate("document.documentElement.scrollWidth - window.innerWidth");
  if (overflow > 1) {
    const who = await evaluate(`(function(){var w=window.innerWidth,out=[];document.querySelectorAll('*').forEach(function(el){var r=el.getBoundingClientRect();if(r.right>w+1&&r.width>0&&!el.closest('.fx-marquee'))out.push(el.tagName+'.'+String(el.className||'').slice(0,40)+' w='+Math.round(r.width)+' right='+Math.round(r.right)+' «'+(el.textContent||'').trim().slice(0,30)+'»')});return out.slice(0,4).join(' | ')})()`);
    problems.push({ where: label, kind: "overflow", text: `горизонтальный скролл +${overflow}px → ${who}` });
  }
  /* контент, вылезающий за пределы своей карточки (overflow:hidden прячет это от проверки выше) */
  const spill = await evaluate(`(function(){var out=[];document.querySelectorAll('.card,.idcard,.lp-dash,.plan,.lp-group,.lp-review,.lp-lab').forEach(function(el){if(el.scrollWidth>el.clientWidth+1)out.push(String(el.className||'').slice(0,40)+' scroll='+el.scrollWidth+' client='+el.clientWidth)});return out.slice(0,3).join(' | ')})()`);
  if (spill) problems.push({ where: label, kind: "spill", text: spill });
  if (REDUCED && label === "public:landing") {
    const zeros = await evaluate("Array.from(document.querySelectorAll('[data-ticker]')).filter(function(e){return e.getAttribute('data-ticker') !== '0' && /^0$/.test(e.textContent.replace(/\\s/g,''))}).length");
    if (zeros) problems.push({ where: label, kind: "reduced-motion", text: `счётчиков осталось на нуле: ${zeros}` });
    const anim = await evaluate("document.getAnimations().filter(function(a){return a.playState==='running'}).length");
    if (anim) problems.push({ where: label, kind: "reduced-motion", text: `работающих анимаций: ${anim}` });
  }
  if (shotName) await shot(shotName);
  log.push(label);
};

/* публичные экраны */
await step("public:landing", "PK.logout && PK.logout(); location.hash='#/'; 1", { shotName: "landing" });
await step("public:login", "location.hash='#/login'; 1", { shotName: "login" });
for (const lang of ["kk", "en", "ru"]) {
  await step(`public:landing/${lang}`, `PK.lang=${JSON.stringify(lang)}; PK.store.set("lang", ${JSON.stringify(lang)}); location.hash='#/'; PK.renderLanding(); 1`,
    { shotName: lang === "ru" ? null : "landing-" + lang });
}

for (const [who, login, pass] of [["student", "akbota", "akbota2026"], ["teacher", "teacher", "teacher123"]]) {
  await step(`login:${who}`, `PK.login(${JSON.stringify(login)}, ${JSON.stringify(pass)}); PK.resetCache(); PK.renderShell(); PK.router.render(); 1`);
  for (const lang of ["ru", "kk", "en"]) {
    await evaluate(`PK.setLang(${JSON.stringify(lang)}); 1`);
    for (const id of routes) {
      await step(`${who}/${lang}/${id}`, `location.hash='#/${id}'; PK.router.render(); 1`,
        { shotName: who === "student" && lang === "ru" && ["dashboard", "dictionary", "levels", "progress", "exams"].includes(id) ? id : null });
    }
  }
}

await evaluate("PK.logout(); 1");
ws.close();
chrome.kill();
server.close();

console.log(`проверено экранов: ${log.length}, Chrome ${version["Browser"]}, ширина ${WIDTH}px`);
if (!problems.length) { console.log("проблем не найдено"); process.exit(0); }
const seen = new Set();
for (const p of problems) {
  const key = p.kind + "|" + p.text;
  if (seen.has(key)) continue;
  seen.add(key);
  console.log(`\n[${p.kind}] ${p.where}\n  ${String(p.text).split("\n").slice(0, 4).join("\n  ")}`);
}
console.log(`\nвсего проблем: ${problems.length}, уникальных: ${seen.size}`);
process.exit(1);
