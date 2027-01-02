import { expect, test } from "@playwright/test";
import { pages, site } from "../lib/seo";

test.beforeEach(({}, info) => { test.skip(info.project.name !== "1440", "sets its own sizes"); });

for (const width of [360, 390, 768, 1024, 1440, 1920])
  test(`every page fits and stays readable at ${width}px`, async ({ browser }) => {
    const page = await (await browser.newContext({ storageState: { cookies: [], origins: [] }, viewport: { width, height: 900 }, reducedMotion: "reduce", hasTouch: width < 1024 })).newPage(); // first visit: the banner shows too
    for (const { path } of pages) {
      await page.goto(`http://localhost:3201${path}`);
      await expect(page.getByRole("region", { name: "Analytics choice" })).toBeVisible();
      const bad = await page.evaluate(() => {
        const out: string[] = [];
        const root = document.documentElement;
        if (root.scrollWidth > root.clientWidth) out.push(`sideways scroll: ${root.scrollWidth} > ${root.clientWidth}`);
        for (const el of document.querySelectorAll<HTMLElement>("a, button")) {
          const r = el.getBoundingClientRect();
          // WCAG 2.5.8: 24 px targets, except links inside a sentence
          if (r.width && el.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !el.closest("p, h3, li") && (r.height < 24 || r.width < 24)) out.push(`small target ${Math.round(r.width)}x${Math.round(r.height)}: ${el.textContent}`);
        }
        for (const el of document.querySelectorAll<HTMLElement>("main *, [data-home] *")) {
          const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim());
          if (own && !el.closest("[aria-hidden]") && el.checkVisibility() && parseFloat(getComputedStyle(el).fontSize) < 12) out.push(`small text ${getComputedStyle(el).fontSize}: ${el.textContent}`);
        }
        return out;
      });
      expect.soft(bad, path).toEqual([]);
    }
  });

test("on a phone, every link and button can be pressed anywhere in a 44 px area", async ({ browser }) => {
  const page = await (await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: "reduce", hasTouch: true, isMobile: true, storageState: { cookies: [], origins: [{ origin: "http://localhost:3201", localStorage: [{ name: "analytics", value: "no" }] }] } })).newPage();
  const check = async (path: string, scope = "a, button") => expect.soft(await page.evaluate((sel) => {
    const out: string[] = [];
    const island = document.querySelector<HTMLElement>("nav[aria-label='Sections']")?.parentElement;
    for (const el of document.querySelectorAll<HTMLElement>(sel)) {
      const floating = !!island?.contains(el);
      if (island) island.style.visibility = floating ? "" : "hidden"; // it floats over whatever is scrolled beneath it
      // links inside a sentence are exempt, as in WCAG
      if (!el.checkVisibility({ visibilityProperty: true, opacityProperty: true }) || [...(el.closest("p")?.childNodes ?? [])].some((n) => n.nodeType === 3 && n.textContent!.trim())) continue;
      if (!floating) el.scrollIntoView({ block: "center", behavior: "instant" });
      const r = el.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
      for (const [dx, dy] of [[0, 0], [0, -21], [0, 21], [-21, 0], [21, 0]]) {
        if ((dy && r.height >= 44) || (dx && r.width >= 44)) continue; // already big enough as drawn
        const hit = document.elementFromPoint(x + dx, y + dy);
        if (!hit || !(el.contains(hit) || (floating && hit.parentElement === island))) out.push(`${el.textContent} (${Math.round(r.width)}x${Math.round(r.height)}) misses at ${dx},${dy}: ${hit?.tagName} ${hit?.textContent?.slice(0, 30)}`);
      }
    }
    return out;
  }, scope), path).toEqual([]);
  for (const path of [...pages.map((p) => p.path), "/no-such-page"]) { await page.goto(`http://localhost:3201${path}`); await page.waitForLoadState("networkidle"); await check(path); }
  await page.goto("http://localhost:3201/");
  await page.evaluate(() => scrollTo(0, 900)); // the floating menu sticks to the top from here
  await page.locator("nav[aria-label='Sections'] button").tap();
  await expect(page.locator("nav[aria-label='Sections'] li")).not.toHaveCount(0);
  await page.waitForTimeout(500); // opening animation
  await check("open menu", "nav[aria-label='Sections'] a");
});

test("every internal link and file on the site opens", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const { path } of pages) {
    await page.goto(path);
    const refs = await page.evaluate(() => [...document.querySelectorAll("a[href], img[src], link[href], script[src]")].map((e) => (e as HTMLAnchorElement).href || (e as HTMLImageElement).src));
    refs.forEach((r) => { const u = new URL(r); if (u.origin === "http://localhost:3201") seen.add(u.pathname); else if (r.startsWith(site)) seen.add(r.slice(site.length) || "/"); });
  }
  for (const path of seen) expect((await request.get(path)).status(), path).toBe(200);
});

test("each page works from the keyboard, with a visible focus ring", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const { path } of pages) {
    await page.goto(path);
    const total = await page.locator("a:visible, button:visible").count();
    const reached = new Set<string>();
    for (let i = 0; i < total + 5; i++) {
      await page.keyboard.press("Tab");
      const f = await page.evaluate(() => { const e = document.activeElement as HTMLElement; if (e === document.body) return null; const s = getComputedStyle(e); return { id: `${e.tagName}${e.textContent}`, ring: s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2 }; });
      if (!f) break;
      expect(f.ring, `${path} ${f.id}`).toBe(true);
      reached.add(f.id);
    }
    expect(reached.size, path).toBeGreaterThan(3);
  }
});
