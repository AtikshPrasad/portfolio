import { expect, test, type Page } from "@playwright/test";

test("the journey lights its stops as you scroll, and shows them all under reduced motion", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("introSeen", "1"));
  await page.goto("/");
  const j = page.locator("[data-journey]");
  const lit = () => j.locator("li").evaluateAll((ls) => ls.filter((l) => getComputedStyle(l).opacity === "1").length);
  await j.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 2000);
  await expect.poll(lit, { timeout: 5000 }).toBe(5);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(j.locator("li")).toHaveCount(5);
  await expect.poll(lit).toBe(5);
});

const measured = (page: Page) => {
  const card = page.getByText("Measured just now, in your browser").locator("..");
  return Object.fromEntries(["Largest paint", "Layout shift", "Downloaded"].map((k) => [k, card.locator("dl > div", { hasText: k })]));
};

test("the measured box shows what the browser measured", async ({ page }) => {
  await page.goto("/");
  const m = measured(page);
  await expect(m["Downloaded"]).toContainText("What this site sent to load the page");
  const lcp = await page.evaluate(() => new Promise<number>((ok) => new PerformanceObserver((l) => ok(l.getEntries().at(-1)!.startTime)).observe({ type: "largest-contentful-paint", buffered: true })));
  await expect(m["Largest paint"]).toContainText(`${(lcp / 1000).toFixed(2)}s`);
  await expect(m["Layout shift"]).toContainText(/0\.\d{3}/);
});

test("the measured box discards a paint timed in a background tab", async ({ page }) => {
  // Playwright always reports a visible page, so the hidden start is stubbed
  await page.addInitScript(() => Object.defineProperty(document, "hidden", { get: () => true }));
  await page.goto("/");
  const m = measured(page);
  await expect(m["Largest paint"]).toHaveText("Largest paintNot measuredThe tab was in the background");
  await expect(m["Downloaded"]).toContainText("KB");
});

test("the measured box keeps a paint from before the tab was hidden", async ({ page }) => {
  await page.goto("/");
  await expect(measured(page)["Largest paint"]).toContainText(/\d\.\d{2}s/);
  expect(await page.evaluate(() => { document.dispatchEvent(new Event("visibilitychange")); return window.hiddenAt! > 0; })).toBe(true);
  await expect(measured(page)["Largest paint"]).toContainText(/\d\.\d{2}s/);
});

test("the measured box never shows another page's numbers", async ({ page }) => {
  await page.goto("/privacy");
  await page.getByRole("link", { name: "← Atiksh Prasad" }).click();
  for (const k of ["Largest paint", "Layout shift"]) await expect(measured(page)[k]).toHaveText(`${k}Not measuredYou came from another page here`);
});

test("the measured box says so when the browser can't measure", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(PerformanceObserver, "supportedEntryTypes", { get: () => ["navigation", "resource"] }));
  await page.goto("/");
  for (const k of ["Largest paint", "Layout shift"]) await expect(measured(page)[k]).toHaveText(`${k}Not measuredYour browser doesn't report this`);
});

test("the measured box explains a small download on a repeat visit", async ({ page }) => {
  await page.goto("/", { waitUntil: "load" });
  await page.reload();
  await expect(measured(page)["Downloaded"]).toContainText("Most files were already saved on your device");
});

test("contact: picking what you need changes the email's subject", async ({ page }) => {
  await page.goto("/");
  const c = page.locator("#contact");
  const email = c.getByRole("link", { name: /Email me about/ });
  await expect(email).toHaveAttribute("href", /subject=Website%20enquiry/);
  await c.getByRole("radio", { name: "An app" }).click();
  await expect(email).toHaveAttribute("href", /subject=App%20enquiry/);
  await expect(email).toHaveText(/Email me about an app/);
});

test("back to top glides to the top and lands focus on the name", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await page.getByRole("link", { name: /Back to top/ }).click();
  await expect.poll(() => page.evaluate(() => scrollY), { timeout: 3000 }).toBe(0);
  await expect(page.locator("h1")).toBeFocused();
});
