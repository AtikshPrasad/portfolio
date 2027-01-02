import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const [slug, name] of [["bvconnect", "BVConnect"], ["global-trade-exchange", "Global Trade Exchange"], ["orbit", "Orbit"]]) {
  test(`case study ${slug}: renders, passes axe in both themes, and offers email`, async ({ page }) => {
    for (const scheme of ["dark", "light"] as const) {
      await page.emulateMedia({ reducedMotion: "reduce", colorScheme: scheme });
      await page.goto(`/work/${slug}`);
      await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
      await expect(page.getByRole("link", { name: "Email me about it" })).toHaveAttribute("href", /^mailto:/);
      const axe = await new AxeBuilder({ page }).analyze();
      expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    }
  });
}

test("the trade demo uses this site's own fonts and asks nobody else", async ({ page }) => {
  const outside: string[] = [];
  page.on("request", (r) => { if (!/^(http:\/\/localhost:3201|data:|blob:)/.test(r.url())) outside.push(r.url()); });
  await page.goto("/demos/global-trade-exchange/");
  await page.waitForLoadState("networkidle");
  expect(await page.evaluate(async () => { await document.fonts.ready; return ["Bricolage Grotesque", "IBM Plex Sans"].map((f) => [...document.fonts].some((x) => x.family.includes(f) && x.status === "loaded")); })).toEqual([true, true]);
  expect(outside).toEqual([]);
});

test("the live demo loads only when asked", async ({ page }) => {
  await page.goto("/work/orbit");
  await expect(page.locator("iframe")).toHaveCount(0);
  await page.getByRole("button", { name: "Try the live demo" }).click();
  await expect(page.locator("iframe")).toHaveAttribute("src", "/demos/orbit/index.html");
});

test("BVConnect links to both store pages", async ({ page }) => {
  await page.goto("/work/bvconnect");
  await expect(page.getByRole("link", { name: "App Store" })).toHaveAttribute("href", "https://apps.apple.com/app/id6843599298");
  await expect(page.getByRole("link", { name: "Google Play" })).toHaveAttribute("href", "https://play.google.com/store/apps/details?id=com.brandvistaconsulting.bvconnect");
});

test("an unknown project is a 404", async ({ page }) => {
  expect((await page.goto("/work/not-a-project"))!.status()).toBe(404);
});

test("every project on the home page opens its case study", async ({ page }) => {
  await page.goto("/");
  for (const name of ["BVConnect", "Global Trade Exchange", "Orbit"]) {
    const link = page.locator('[data-section="work"]').getByRole("link", { name: new RegExp(name) });
    const r = await page.request.get((await link.getAttribute("href"))!);
    expect(r.status()).toBe(200);
  }
});
