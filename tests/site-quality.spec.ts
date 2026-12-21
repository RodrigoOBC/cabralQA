import { expect, test } from "./fixtures/portfolio";
import AxeBuilder from "@axe-core/playwright";
import { blogArticles as articles } from "../src/lib/content";

test("representative pages hydrate without browser errors or third-party requests", async ({ page, site, baseURL }) => {
  if (!baseURL) throw new Error("Playwright baseURL is required");
  const origin = new URL(baseURL).origin;
  const errors: string[] = [];
  const external: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    if (new URL(request.url()).origin !== origin && !request.url().startsWith("data:")) external.push(request.url());
  });
  for (const route of ["/", "/blog", `/blog/${articles[0].slug}`, "/arquivo", "/projetos/orbita", "/curriculo"]) {
    await page.goto(route);
    await expect(site.heading).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
  }
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});

test("no horizontal overflow across viewport boundaries and landscape", async ({ page }) => {
  const widths = [320, 375, 390, 480, 481, 600, 601, 768, 769, 1080, 1081, 1440, 1920];
  for (const route of ["/", "/arquivo", "/blog", `/blog/${articles[0].slug}`, "/projetos/orbita"]) {
    await page.goto(route);
    for (const width of widths) {
      await page.setViewportSize({ width, height: width === 768 ? 500 : 900 });
      const sizes = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
      expect(sizes.scroll, `${route} at ${width}px`).toBeLessThanOrEqual(sizes.client);
    }
  }
});

test("WCAG A/AA automated checks on representative page families", async ({ page, site, home }) => {
  for (const route of ["/", "/arquivo", "/blog", "/blog/tags", `/blog/${articles[0].slug}`, "/projetos/orbita", "/curriculo"]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(results.violations, `${route}: ${JSON.stringify(results.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })))}`).toEqual([]);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await home.open();
  await site.openMenu("Abrir menu");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(results.violations).toEqual([]);
});

test("capture responsive reference screenshots", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [width, height] of [[1440, 900], [768, 1024], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `docs/implementation/screenshots/home-${width}.png`, fullPage: true });
    if (width === 1440) await page.screenshot({ path: "docs/implementation/screenshots/hero-desktop.png" });
  }
  for (const route of ["/arquivo", "/blog", `/blog/${articles[0].slug}`, "/projetos/orbita", "/curriculo"]) {
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
      await page.goto(route);
      await page.screenshot({ path: `docs/implementation/screenshots/${route.slice(1).replaceAll("/", "-")}-${width}.png`, fullPage: true });
    }
  }
});
