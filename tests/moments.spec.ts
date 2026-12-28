import { expect, test } from "@playwright/test";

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

test("the self-measure card shows real numbers", async ({ page }) => {
  await page.goto("/");
  const card = page.getByText("Measured just now, in your browser").locator("..");
  await card.scrollIntoViewIfNeeded();
  await expect(card.locator("dd").nth(4)).not.toHaveText(/^–/, { timeout: 5000 }); // downloaded KB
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
