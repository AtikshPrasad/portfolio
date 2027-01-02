import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { me } from "../lib/content";

test.use({ storageState: { cookies: [], origins: [] } });

// Google is stubbed, so tests never add fake visits to the real reports.
async function stub(page: Page) {
  const calls: string[] = [];
  await page.route(/google/, (r) => { calls.push(r.request().url()); return r.fulfill({ contentType: "text/javascript", body: "" }); });
  return calls;
}
const events = (page: Page) => page.evaluate(() => (window.dataLayer ?? []).map((a) => [...(a as unknown[])]).filter((a) => a[0] === "event").map((a) => a[1]));

test("nothing reaches Google before a yes, or after a no", async ({ page }) => {
  const calls = await stub(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const ask = page.getByRole("region", { name: "Analytics choice" });
  await expect(ask).toBeVisible();
  expect((await new AxeBuilder({ page }).include('[aria-label="Analytics choice"]').analyze()).violations.map((v) => v.id)).toEqual([]);
  await ask.getByRole("button", { name: "No thanks" }).click();
  await expect(ask).toBeHidden();
  await page.reload();
  await page.getByRole("link", { name: "Privacy" }).last().waitFor();
  await expect(ask).toBeHidden();
  expect(calls).toEqual([]);
  expect(await page.evaluate(() => window.gtag)).toBeUndefined();
});

test("after a yes, the actions that matter are counted, and it can be turned off again", async ({ page }) => {
  const calls = await stub(page);
  const blocked: string[] = [];
  page.on("console", (m) => { if (/Content Security Policy/i.test(m.text())) blocked.push(m.text()); });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work/orbit");
  await page.getByRole("button", { name: "Allow" }).click();
  await expect.poll(() => calls.filter((u) => u.includes("/gtag/js?id=G-")).length).toBe(1);
  await page.evaluate(() => addEventListener("click", (e) => { if ((e.target as Element).closest("a[href^='mailto:']")) e.preventDefault(); }));
  await page.getByRole("button", { name: "Try the live demo" }).click();
  await page.locator("main a[href^='mailto:']").first().click();
  expect(await events(page)).toEqual(["demo_open", "email_click"]);
  // the privacy page is one client-side click away, and the script is not loaded twice
  await page.locator("footer").getByRole("link", { name: "Privacy" }).click();
  await expect(page.getByRole("status")).toHaveText("Analytics is on for you.");
  expect(calls.filter((u) => u.includes("/gtag/js"))).toHaveLength(1);
  await page.evaluate(() => { document.cookie = "_ga=test; path=/"; });
  await page.getByRole("button", { name: "Turn off" }).click();
  await expect(page.getByRole("status")).toHaveText("Analytics is off for you.");
  await expect.poll(() => page.evaluate(() => [typeof window.gtag, document.cookie])).toEqual(["undefined", ""]);
  expect(blocked).toEqual([]);
});

test("WhatsApp buttons stay hidden until a valid business number is set, and then count as a conversion", async ({ page }) => {
  await stub(page);
  await page.goto("/");
  const wa = page.locator("a[href^='https://wa.me/']");
  if (!me.whatsapp) return expect(wa).toHaveCount(0);
  expect(me.whatsapp.replace(/\D/g, "")).toMatch(/^91\d{10}$/); // country code, then 10 digits
  await expect(wa).toHaveCount(2);
  await page.context().route("https://wa.me/**", (r) => r.fulfill({ body: "" }));
  await page.evaluate(() => addEventListener("click", (e) => { if ((e.target as Element).closest("a[href*='wa.me']")) e.preventDefault(); }));
  await wa.first().click();
  expect(await events(page)).toEqual([]); // no answer yet, so nothing is counted
  await page.getByRole("button", { name: "Allow" }).click();
  await wa.first().click();
  await expect.poll(() => events(page)).toEqual(["whatsapp_click"]);
  expect(new URL((await wa.last().getAttribute("href"))!).searchParams.get("text")).toContain("My business:");
});

test("the privacy page is accessible in both themes", async ({ page }) => {
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto("/privacy");
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);
  }
});
