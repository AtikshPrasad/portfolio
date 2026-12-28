// Screenshots and short clips of every design-lab option: node scripts/lab-shots.mjs <step> <id,id,id> [base]  (page: /design-lab/<step>)
import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, renameSync, rmSync } from "node:fs";

const [step, ids, base = "http://localhost:3200"] = process.argv.slice(2);
const path = `/design-lab/${step}`;
const out = `lab-shots/step-${step}`;
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const errors = [];

for (const id of ids.split(",")) {
  // Desktop clip: a fresh context per option so entrance animations play from the start.
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: `${out}/raw`, size: { width: 1440, height: 900 } } });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && errors.push(`${id}: ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`${id}: ${e.message}`));
  await page.goto(`${base}${path}#${id}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  // A pointer pass so cursor-driven effects show in the clip.
  for (let i = 0; i <= 60; i++) { const t = i / 60; await page.mouse.move(60 + Math.sin(t * Math.PI) * 1100, 260 + t * 260); await page.waitForTimeout(40); }
  await page.waitForTimeout(600);
  await page.locator(`#${id}`).screenshot({ path: `${out}/${id}-1440.png` });
  // A theme switch in the section gets flipped on camera, then flipped back.
  const sw = page.locator(`#${id} button[aria-label^="Switch to"]`);
  if (await sw.count()) {
    await sw.click(); await page.waitForTimeout(1500);
    await sw.click(); await page.waitForTimeout(1000);
  }
  const video = page.video();
  await ctx.close();
  renameSync(await video.path(), `${out}/raw/${id}.webm`);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", `${out}/raw/${id}.webm`, "-vf", "fps=15,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse", `${out}/${id}.gif`]);

  // Phone still.
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const p2 = await phone.newPage();
  p2.on("pageerror", (e) => errors.push(`${id} 390: ${e.message}`));
  await p2.goto(`${base}${path}#${id}`, { waitUntil: "networkidle" });
  await p2.waitForTimeout(2500);
  await p2.screenshot({ path: `${out}/${id}-390.png` });
  await phone.close();
}
await browser.close();
rmSync(`${out}/raw`, { recursive: true, force: true });
console.log(readdirSync(out).join("\n"));
console.log(errors.length ? `Console errors:\n${errors.join("\n")}` : "No console errors");
