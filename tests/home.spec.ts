import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home renders the name, work and no console errors", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Atiksh Prasad" })).toBeVisible();
  for (const name of ["BVConnect", "Global Trade Exchange", "Orbit"]) await expect(page.getByRole("link", { name: new RegExp(`^0\\d.*${name}`) })).toBeVisible();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `test-results/home-${info.project.name}.png`, fullPage: true });
  // No horizontal scroll at any size.
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

for (const scheme of ["dark", "light"] as const) test(`reduced motion, ${scheme}: content is there and still, and passes axe`, async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: scheme });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Email me" }).first()).toBeVisible();
  const before = await page.locator("[data-l]").first().getAttribute("style");
  await page.mouse.move(100, 300);
  await page.waitForTimeout(300);
  expect(await page.locator("[data-l]").first().getAttribute("style")).toBe(before);
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe(scheme);
  await page.screenshot({ path: `test-results/home-${scheme}-${info.project.name}.png` });
  // Sections fade in as they arrive; judge contrast once they've landed, not mid-fade.
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running"));
  const axe = await new AxeBuilder({ page }).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test("keyboard reaches the actions and every project", async ({ page }) => {
  await page.goto("/");
  const seen: string[] = [];
  for (let i = 0; i < 13; i++) {
    await page.keyboard.press("Tab");
    // The name a screen reader hears: aria-hidden parts (the arrow, the hidden "Copied") don't count.
    seen.push(await page.evaluate(() => { const a = document.activeElement; if (!a) return ""; if (a.getAttribute("aria-label")) return a.getAttribute("aria-label")!; const c = a.cloneNode(true) as Element; c.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove()); return c.textContent?.trim() || ""; }));
  }
  expect(seen[0]).toBe("CV");
  expect(seen[1]).toMatch(/^Switch to/);
  expect(seen.slice(2, 6)).toEqual(["websites", "apps", "Email me", "Copy email"]);
  for (const name of ["BVConnect", "Global Trade Exchange", "Orbit"]) expect(seen.some((s) => s.includes(name))).toBe(true);
  expect(await page.getByRole("button", { name: /Switch to/ }).count()).toBe(1);
});

test("the theme switch flips the page and is remembered", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const body = page.locator("body");
  await expect(body).toHaveCSS("background-color", "rgb(15, 23, 42)");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  // The circle reveal runs as a view transition; wait for it to finish.
  await expect(body).toHaveCSS("background-color", "rgb(245, 245, 247)");
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.vt)).toBeUndefined();
  await page.reload();
  await expect(body).toHaveCSS("background-color", "rgb(245, 245, 247)");
  await expect(page.getByRole("button", { name: "Switch to dark mode" })).toBeVisible();
});

test("the name sweeps once on load, then rests", async ({ page }) => {
  await page.goto("/");
  const style = () => page.locator("[data-l]").nth(5).getAttribute("style");
  await page.waitForTimeout(3200);
  const settled = await style();
  await page.waitForTimeout(800);
  expect(await style()).toBe(settled);
});

test("the intro plays once per tab and lands the name in its place", async ({ page }, info) => {
  await page.goto("/");
  // Phones and tablets skip the intro.
  if (info.project.name !== "1440") { expect(await page.evaluate(() => "intro" in document.documentElement.dataset)).toBe(false); return; }
  expect(await page.evaluate(() => "intro" in document.documentElement.dataset)).toBe(true);
  await expect.poll(() => page.evaluate(() => "intro" in document.documentElement.dataset), { timeout: 5000 }).toBe(false);
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveCSS("transform", "none");
  await expect(h1).toHaveCSS("opacity", "1");
  const landed = await h1.boundingBox();
  await page.reload();
  expect(await page.evaluate(() => "intro" in document.documentElement.dataset)).toBe(false);
  expect(await h1.boundingBox()).toEqual(landed);
});

test("the island shows the current section and jumps from its menu", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const island = page.getByRole("navigation", { name: "Sections" });
  await island.getByRole("button").click();
  await island.getByRole("link", { name: /About/ }).click();
  await expect(page.locator('[data-section="about"]')).toBeInViewport();
  await expect(island.getByRole("button")).toContainText("About");
});

test("pointing at a kind of work in the hero dims the other kind", async ({ page }) => {
  await page.goto("/");
  const gte = page.locator('[data-kind="web"]');
  const orbit = page.locator('[data-kind="app"]').last();
  await page.getByText("apps", { exact: true }).focus();
  await expect(gte).toHaveCSS("opacity", "0.25");
  await expect(orbit).toHaveCSS("opacity", "1");
  await page.getByText("websites", { exact: true }).focus();
  await expect(orbit).toHaveCSS("opacity", "0.25");
  await page.getByText("websites", { exact: true }).blur();
  await expect(orbit).toHaveCSS("opacity", "1");
});

test("the lens replaces the system cursor on a mouse, and stays off under reduced motion", async ({ page }, info) => {
  test.skip(info.project.name !== "1440", "mouse-only feature");
  const own = () => page.evaluate(() => document.querySelector("[data-home]")!.hasAttribute("data-own-cursor"));
  await page.goto("/");
  // Keep moving until the page has hydrated and is listening.
  let n = 0;
  await expect.poll(async () => { await page.mouse.move(400 + (n++ % 2) * 20, 400); return own(); }).toBe(true);
  await expect(page.locator("h1")).toHaveCSS("cursor", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.mouse.move(420, 420);
  await page.waitForTimeout(300);
  expect(await own()).toBe(false);
});
