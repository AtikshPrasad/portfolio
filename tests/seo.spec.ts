import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { pages, site } from "../lib/seo";

const jsonLd = (html: string) => [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

test("the sitemap lists every page once, and each page points to itself", async ({ page, request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  expect(locs).toHaveLength(pages.length);
  const titles = new Set<string>(), descriptions = new Set<string>();
  for (const loc of locs) {
    await page.goto(loc.replace(site, "") || "/");
    expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(loc);
    const title = await page.title(), description = (await page.locator('meta[name="description"]').getAttribute("content"))!;
    expect(title.length, title).toBeLessThanOrEqual(62);
    expect(description.length, description).toBeLessThanOrEqual(160);
    titles.add(title); descriptions.add(description);
    const image = (await page.locator('meta[property="og:image"]').getAttribute("content"))!;
    expect(image.startsWith(site)).toBe(true);
    const img = await request.get(image.replace(site, ""));
    expect(img.headers()["content-type"]).toBe("image/jpeg");
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    // headings: one h1, and no level skipped on the way down
    const levels = await page.locator("h1,h2,h3,h4,h5,h6").evaluateAll((hs) => hs.map((h) => +h.tagName[1]));
    expect(levels.filter((l) => l === 1)).toHaveLength(1);
    levels.forEach((l, i) => i && expect(l - levels[i - 1], `${loc} ${levels}`).toBeLessThanOrEqual(1));
    await expect(page.locator("img:not([alt])")).toHaveCount(0);
  }
  expect(titles.size).toBe(pages.length);
  expect(descriptions.size).toBe(pages.length);
});

test("robots.txt welcomes search, refuses AI training bots, and names the sitemap", async ({ request }) => {
  const txt = await (await request.get("/robots.txt")).text();
  const [training, everyone] = txt.split("\n\n");
  for (const bot of ["GPTBot", "ClaudeBot", "Google-Extended"]) expect(training).toContain(bot);
  expect(training).toMatch(/Disallow: \/$/m);
  for (const bot of ["OAI-SearchBot", "PerplexityBot", "Claude-SearchBot", "Googlebot"]) expect(txt).not.toContain(bot);
  expect(everyone).toContain("User-Agent: *\nAllow: /");
  expect(txt).toContain(`Sitemap: ${site}/sitemap.xml`);
});

test("structured data names the person and each project", async ({ request }) => {
  const [home] = jsonLd(await (await request.get("/")).text());
  expect(home["@graph"].map((x: { "@type": string }) => x["@type"])).toEqual(["WebSite", "Person"]);
  const [work] = jsonLd(await (await request.get("/work/bvconnect")).text());
  expect(work).toMatchObject({ "@type": "CreativeWork", name: "BVConnect", creator: { name: "Atiksh Prasad" } });
  expect(work.sameAs).toHaveLength(2);
});

test("copies and samples stay out of search, and the site has an icon", async ({ page, request }) => {
  expect((await request.get("/demos/orbit/")).headers()["x-robots-tag"]).toBe("noindex");
  expect((await request.get("/resume.pdf")).headers()["link"]).toContain(`<${site}/resume>; rel="canonical"`);
  await page.goto("/");
  expect((await page.request.get((await page.locator('link[rel="icon"]').getAttribute("href"))!)).headers()["content-type"]).toBe("image/png");
});

test("a wrong address shows the site's own 404 page", async ({ page }) => {
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    expect((await page.goto("/nope"))!.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);
  }
  await page.getByRole("link", { name: "Orbit" }).click();
  await expect(page).toHaveURL(/\/work\/orbit$/);
});

test("llms.txt sums up the site from the same content", async ({ request }) => {
  const res = await request.get("/llms.txt");
  expect(res.headers()["content-type"]).toContain("text/plain");
  const txt = await res.text();
  expect(txt).toContain("# Atiksh Prasad");
  for (const path of ["/work/bvconnect", "/work/global-trade-exchange", "/work/orbit", "/resume"]) expect(txt).toContain(`(${site}${path})`);
});
