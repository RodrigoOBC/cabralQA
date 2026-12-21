import { expect, test } from "@playwright/test";
import { blogArticles as articles, projects, tags, tagSlug } from "../src/lib/content";
import { getPortfolioContent } from "../src/content/portfolio";
import { blogEnabled } from "../src/lib/feature-flags";

test("legacy paths redirect to Portuguese and invalid locales return 404", async ({ request }) => {
  const home = await request.get("/", { maxRedirects: 0 });
  expect(home.status()).toBe(308);
  expect(home.headers().location).toBe("/pt");
  const archive = await request.get("/arquivo", { maxRedirects: 0 });
  expect(archive.status()).toBe(308);
  expect(archive.headers().location).toBe("/pt/arquivo");
  expect((await request.get("/fr")).status()).toBe(404);
});

test("all content routes, redirects and missing paths return appropriate responses", async ({ request }) => {
  const routes = ["/", "/arquivo", "/curriculo", "/robots.txt", ...projects.map((p) => `/projetos/${p.slug}`), ...(blogEnabled ? ["/blog", "/blog/tags", ...articles.map((a) => `/blog/${a.slug}`), ...tags.map((tag) => `/blog/tags/${tagSlug(tag)}`)] : [])];
  for (const route of routes) expect((await request.get(route)).status(), route).toBe(200);
  expect((await request.get("/archive", { maxRedirects: 0 })).status()).toBe(308);
  expect((await request.get("/pensieve", { maxRedirects: 0 })).status()).toBe(308);
  for (const route of ["/pagina-inexistente", "/blog/nao-existe", "/blog/tags/nao-existe", "/projetos/nao-existe"]) {
    expect((await request.get(route)).status(), route).toBe(404);
  }
});

test("public article HTML is localized and excludes the subscriber-only counterpart", async ({ request }) => {
  test.skip(!blogEnabled, "Blog is disabled");
  for (const locale of ["pt", "en"] as const) {
    const response = await request.get(`/${locale}/blog`);
    expect(response.ok()).toBeTruthy();
    const html = await response.text();
    const posts = getPortfolioContent(locale).articles;
    const links = [...html.matchAll(/<a\b[^>]*class="stretched-link"[^>]*href="([^"]+)"[^>]*>/g)].map((match) => match[1]);
    expect(links).toEqual(posts.map((post) => post.source === "blog" ? `/${locale}/blog/${post.slug}` : post.url));
    expect(html).not.toContain("0a70b943404b"); // The English Playwright CLI publication is member-only.
  }
});
