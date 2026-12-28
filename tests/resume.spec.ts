import { execSync } from "node:child_process";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the CV page renders, passes axe in both themes, and offers the PDF", async ({ page, request }) => {
  for (const scheme of ["dark", "light"] as const) {
    await page.emulateMedia({ reducedMotion: "reduce", colorScheme: scheme });
    await page.goto("/resume");
    await expect(page.getByRole("heading", { level: 1, name: "Atiksh Prasad" })).toBeVisible();
    for (const h of ["Experience", "Projects", "Skills", "Leadership", "Education"]) await expect(page.getByRole("heading", { level: 2, name: h })).toBeVisible();
    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  }
  const pdf = page.getByRole("link", { name: /Download PDF/ });
  await expect(pdf).toHaveAttribute("download", /\.pdf$/);
  expect((await request.get((await pdf.getAttribute("href"))!)).headers()["content-type"]).toContain("pdf");
  // censored on purpose: no phone number on the page
  expect(await page.locator("main").innerText()).not.toMatch(/\+?\d[\d\s-]{9,}\d/);
});

test("the CV link on the home page opens the CV page", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("introSeen", "1")); // on a first visit, a click only skips the intro
  await page.goto("/");
  await page.getByRole("link", { name: "CV", exact: true }).first().click();
  await expect(page).toHaveURL(/\/resume$/);
});

test("going to the CV plays the page transition", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("introSeen", "1"));
  await page.goto("/");
  await page.getByRole("link", { name: "CV", exact: true }).first().click();
  await expect(page).toHaveURL(/\/resume$/);
  expect(await page.evaluate(() => document.getAnimations().some((a) => a.id === "page-in"))).toBe(true);
});

test("the design lab is not public in production", async ({ page }) => {
  expect((await page.goto("/design-lab/16"))!.status()).toBe(404);
});

test("every public file is in git, so the live site gets it too", () => {
  const ignored = execSync("git ls-files --others --ignored --exclude-standard public", { encoding: "utf8" });
  expect(ignored.split("\n").filter((f) => f && !f.endsWith(".DS_Store"))).toEqual([]);
});
