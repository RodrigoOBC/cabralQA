import { expect, test } from "./fixtures/portfolio";
import { blogArticles as articles, tags } from "../src/lib/content";
import { formatLocalizedDate } from "../src/lib/i18n";
import { getContent } from "../src/lib/localized-content";
import { getPortfolioContent } from "../src/content/portfolio";
import { blogEnabled } from "../src/lib/feature-flags";

test("blog feature flag controls navigation, preview and direct routes", async ({ page, site, home, request }) => {
  for (const locale of ["pt", "en"] as const) {
    await home.open(locale);
    await expect(home.blogPreview).toHaveCount(blogEnabled ? 1 : 0);
    await expect(site.desktopBlogLink(locale)).toHaveCount(blogEnabled ? 1 : 0);
    await expect(site.footerBlogLink(locale)).toHaveCount(blogEnabled ? 1 : 0);
    for (const path of ["/blog", `/blog/${articles[0].slug}`, "/blog/tags", "/blog/tags/acessibilidade"]) {
      expect((await request.get(`/${locale}${path}`)).status(), `/${locale}${path}`).toBe(blogEnabled ? 200 : 404);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await site.openMenu(getContent(locale).navigation.openMenu);
    await expect(site.menuLink(getContent(locale).navigation.blog, false)).toHaveCount(blogEnabled ? 1 : 0);
    await site.closeMenu(getContent(locale).navigation.closeMenu);
    await page.setViewportSize({ width: 1280, height: 720 });
  }
});

test("articles preserve Medium, DEV.to and local blog sources in both locales", async ({ site, blogIndex, request }) => {
  test.skip(!blogEnabled, "Blog is disabled");
  for (const locale of ["pt", "en"] as const) {
    await blogIndex.open(locale);
    await expect(site.heading).toHaveText(locale === "pt" ? "Artigos" : "Articles");
    const { blog } = getContent(locale);
    const { articles: posts } = getPortfolioContent(locale);
    expect(new Set(posts.map(({ slug }) => slug)).size).toBe(posts.length);
    const basic = posts.find(({ slug }) => slug === "playwright-basico");
    const cli = posts.find(({ slug }) => slug === "playwright-cli-ia");
    expect(basic).toMatchObject({ language: locale, source: "medium" });
    expect(cli).toMatchObject({ language: locale, source: locale === "pt" ? "medium" : "devto" });
    const cards = blogIndex.cards;
    await expect(cards).toHaveCount(posts.length);
    for (const [index, post] of posts.entries()) {
      const link = blogIndex.articleLink(index);
      await expect(blogIndex.articleTitle(index)).toContainText(post.title);
      if (post.source === "blog") {
        await expect(blogIndex.articleSource(index)).toHaveText(`Blog · ${blog.demo}`);
        await expect(link).toHaveAttribute("href", `/${locale}/blog/${post.slug}`);
        continue;
      }
      await expect(blogIndex.articleSource(index)).toHaveText(`${post.source === "medium" ? "Medium" : "DEV.to"} · ${blog.articleLanguages[post.language]}`);
      await expect(link).toHaveAttribute("href", post.url);
      await expect(link).toHaveAttribute("hrefLang", post.language === "pt" ? "pt-BR" : "en");
      await expect(link).toHaveAttribute("target", "_blank");
      for (const edition of post.alternates) {
        const alternate = blogIndex.alternateEdition(index, blog.otherEditions, edition.title);
        await expect(alternate).toHaveAttribute("href", edition.url);
        await expect(alternate).toHaveAttribute("hrefLang", edition.language === "pt" ? "pt-BR" : "en");
      }
    }
    expect((await request.get(`/${locale}/blog/playwright-basico`)).status()).toBe(404);
    await expect(blogIndex.alternateLinks(blog.otherEditions, /DEV\.to/)).toHaveCount(locale === "pt" ? 2 : 0);
    await blogIndex.openTopic("#Playwright");
    await expect(blogIndex.cards).toHaveCount(posts.filter((post) => post.tags.includes("Playwright")).length);
  }
});

test("English pages display localized content and metadata", async ({ page, site, blogIndex, article }) => {
  const english = getPortfolioContent("en");
  if (blogEnabled) {
    await blogIndex.open("en");
    const post = english.articles.find((article) => article.source === "blog")!;
    await expect(page).toHaveTitle(/Articles/i);
    await article.open(post.slug, "en");
    await expect(site.heading).toHaveText(post.title);
    await expect(article.date).toContainText(formatLocalizedDate(post.date, "en"));
  }
  await page.goto(`/en/projetos/${english.projects[0].slug}`);
  await expect(site.heading).toHaveText(english.projects[0].title);
  await expect(page).toHaveTitle(new RegExp(english.projects[0].title));
});

test("English topic pages preserve topic URLs and localize content and errors", async ({ page, site, blogIndex, article }) => {
  test.skip(!blogEnabled, "Blog is disabled");
  await blogIndex.openTopics("en");
  await expect(site.heading).toHaveText("By topic.");
  await expect(blogIndex.topicLink(/#Playwright/i)).toBeVisible();
  await blogIndex.openTopic(/#Accessibility/i);
  await expect(page).toHaveURL(/\/en\/blog\/tags\/acessibilidade$/);
  await expect(site.heading).toHaveText("#Accessibility");
  const post = getPortfolioContent("en").articles.find((article) => article.tags.includes("Acessibilidade"))!;
  await expect(blogIndex.postLink(post.title)).toBeVisible();
  await article.open("unknown-article", "en");
  await expect(site.heading).toHaveText("This page does not exist yet.");
});

test("blog, tags and reading links navigate correctly", async ({ page, site, blogIndex, article }) => {
  test.skip(!blogEnabled, "Blog is disabled");
  await article.open(articles[0].slug);
  await expect(page).toHaveURL(`/pt/blog/${articles[0].slug}`);
  await expect(site.heading).toHaveText(articles[0].title);
  await article.openTopic("#Acessibilidade");
  await expect(page).toHaveURL("/pt/blog/tags/acessibilidade");
  await blogIndex.openAllTopics("Todos os assuntos");
  await expect(blogIndex.topics).toHaveCount(tags.length);
});
