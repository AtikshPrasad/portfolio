// Makes the link-preview images (public/og) and site icons from the site's own fonts and colours.
// Run `npm run preview`, then: node scripts/og.mjs
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3202";
const cards = {
  home: ["Atiksh Prasad", "I build websites for small businesses and launch apps for startups."],
  cv: ["Atiksh Prasad", "CV: full-stack and mobile developer, VIT Bhopal"],
  bvconnect: ["BVConnect", "Event networking app and backend, live on the App Store and Google Play", "/work/bvconnect-events.jpg", "/work/bvconnect-agenda.jpg"],
  "global-trade-exchange": ["Global Trade Exchange", "B2B import and export marketplace", "/work/global-trade-exchange-cover.jpg"],
  orbit: ["Orbit", "Student productivity app: schedules, tasks, focus", "/work/orbit-cover.jpg"],
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
await page.goto(`${base}/resume`);
const draw = async (html) => {
  await page.evaluate(async (h) => {
    document.documentElement.dataset.theme = "dark";
    document.body.innerHTML = h;
    await Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]);
  }, html);
  await page.waitForTimeout(200);
};

mkdirSync("public/og", { recursive: true });
for (const [file, [title, line, ...shots]] of Object.entries(cards)) {
  const phones = shots.length === 2;
  const art = phones
    ? shots.map((s, i) => `<img src="${s}" style="position:absolute;width:250px;border-radius:26px;left:${660 + i * 270}px;top:${70 + i * 70}px">`).join("")
    : shots.length ? `<img src="${shots[0]}" style="position:absolute;left:640px;top:0;width:560px;height:630px;object-fit:cover;object-position:right">` : "";
  await draw(`<div style="position:fixed;inset:0;overflow:hidden;background:var(--bg);color:var(--fg)">${art}
    <div style="position:absolute;left:72px;top:72px;bottom:72px;width:${shots.length ? 520 : 1000}px;display:flex;flex-direction:column">
      <p style="font:500 24px var(--font-code);color:var(--accent)">${shots.length ? "Case study" : "Full-stack and mobile developer"}</p>
      <h1 style="margin:auto 0 0;font:600 ${shots.length ? 80 : 132}px/0.95 var(--font-display);letter-spacing:-0.02em">${title}</h1>
      <p style="margin:28px 0 auto;font:400 ${shots.length ? 32 : 40}px/1.3 var(--font-body);color:var(--fg-2)">${line}</p>
      <p style="font:500 24px var(--font-code);color:var(--muted)">${shots.length ? "Atiksh Prasad" : "atiksh-prasad.pages.dev"}</p>
    </div></div>`);
  await page.screenshot({ path: `public/og/${file}.jpg`, type: "jpeg", quality: 88 });
}
for (const [file, size, radius] of [["icon", 192, 40], ["apple-icon", 180, 0]]) {
  await page.setViewportSize({ width: size, height: size });
  await draw(`<div style="position:fixed;inset:0;display:grid;place-items:center;border-radius:${radius}px;background:#0f172a;color:#eef0fb;font:700 ${size * 0.72}px/1 var(--font-display)">A<i style="position:absolute;left:26%;right:26%;bottom:11%;height:6%;background:#4a86f0"></i></div>`);
  await page.addStyleTag({ content: "html,body{background:transparent!important}" });
  await page.screenshot({ path: `app/${file}.png`, omitBackground: true });
}
await browser.close();
