import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { blogArticles as articles, experiences, projects, tags, tagSlug } from "../src/lib/content";
import { formatLocalizedDate, htmlLang, isLocale, switchLocale } from "../src/lib/i18n";
import { getContent } from "../src/lib/localized-content";
import { getPortfolioContent } from "../src/content/portfolio";
import { certifications, education } from "../src/content/education";
import { getFeaturedRepositories } from "../src/content/featured-repositories";
import { getOtherRepositories } from "../src/content/other-repositories";
import { blogEnabled } from "../src/lib/feature-flags";
import { EducationContent } from "../src/components/education-section";
import { ProjectArt } from "../src/components/project-art";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

test("localized portfolio content preserves stable identifiers", () => {
  const pt = getPortfolioContent("pt");
  const en = getPortfolioContent("en");
  expect(en.projects.map((project) => project.slug)).toEqual(pt.projects.map((project) => project.slug));
  expect(en.articles.map((article) => article.slug).sort()).toEqual(pt.articles.map((article) => article.slug).sort());
  expect(en.experiences).toHaveLength(pt.experiences.length);
  expect(en.experiences.map((experience) => experience.company)).toEqual(pt.experiences.map((experience) => experience.company));
  expect(en.experiences[0].role).toBe("Software Quality Technical Lead");
  expect(en.experiences[0].period).toBe("May 2023 — present");
  expect(en.projects[0].description).not.toBe(pt.projects[0].description);
  const englishPost = en.articles.find((article) => article.source === "blog")!;
  expect(englishPost.sections[0].paragraphs[0]).not.toBe(articles[0].sections[0].paragraphs[0]);
});

test("education translations preserve identifiers, institutions and periods", () => {
  expect(education.en.map(({ id, type, institution, period }) => ({ id, type, institution, period })))
    .toEqual(education.pt.map(({ id, type, institution, period }) => ({ id, type, institution, period })));
  expect(new Set(education.pt.map((entry) => entry.id)).size).toBe(education.pt.length);
  expect(education.en).toHaveLength(5);
});

test("English homepage presents translated biography, experience and education", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("#sobre")).toContainText("QA Tech Lead");
  await expect(page.locator("#sobre")).toContainText("MBA in Strategic IT Management");
  await expect(page.locator("#experiencia")).toContainText("Software Quality Technical Lead");
  await expect(page.locator("#formacao")).toContainText("MBA in Strategic IT Management");
  await expect(page.locator("#formacao")).toContainText("Playwright eXpress");
  await page.getByRole("tab", { name: "MOBI2BUY" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("Data Science Intern");
});

test("generic content is loaded from matching locale files", () => {
  expect(getContent("pt").site.name).toBeTruthy();
  expect(getContent("en").site.name).toBe("Rodrigo Cabral");
  const ptKeys = new Set(Object.keys(getContent("pt").navigation));
  const enKeys = new Set(Object.keys(getContent("en").navigation));
  expect(ptKeys).toEqual(enKeys);
});

test("blog feature flag controls navigation, preview and direct routes", async ({ page, request }) => {
  for (const locale of ["pt", "en"] as const) {
    await page.goto(`/${locale}`);
    await expect(page.locator(".blog-preview")).toHaveCount(blogEnabled ? 1 : 0);
    await expect(page.locator(`.desktop-nav a[href="/${locale}/blog"]`)).toHaveCount(blogEnabled ? 1 : 0);
    await expect(page.locator(`.footer-socials a[href="/${locale}/blog"]`)).toHaveCount(blogEnabled ? 1 : 0);
    for (const path of ["/blog", `/blog/${articles[0].slug}`, "/blog/tags", "/blog/tags/acessibilidade"]) {
      expect((await request.get(`/${locale}${path}`)).status(), `/${locale}${path}`).toBe(blogEnabled ? 200 : 404);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: getContent(locale).navigation.openMenu }).click();
    const menu = page.getByRole("dialog");
    await expect(menu.getByRole("link", { name: getContent(locale).navigation.blog, exact: false })).toHaveCount(blogEnabled ? 1 : 0);
    await page.getByRole("button", { name: getContent(locale).navigation.closeMenu }).click();
    await page.setViewportSize({ width: 1280, height: 720 });
  }
});

test("articles preserve Medium, DEV.to and local blog sources in both locales", async ({ page, request }) => {
  test.skip(!blogEnabled, "Blog is disabled");
  for (const locale of ["pt", "en"] as const) {
    await page.goto(`/${locale}/blog`);
    await expect(page.locator("h1")).toHaveText(locale === "pt" ? "Artigos" : "Articles");
    const { blog } = getContent(locale);
    const { articles: posts } = getPortfolioContent(locale);
    expect(new Set(posts.map(({ slug }) => slug)).size).toBe(posts.length);
    const basic = posts.find(({ slug }) => slug === "playwright-basico");
    const cli = posts.find(({ slug }) => slug === "playwright-cli-ia");
    expect(basic).toMatchObject({ language: locale, source: "medium" });
    expect(cli).toMatchObject({ language: locale, source: locale === "pt" ? "medium" : "devto" });
    const cards = page.locator(".post-card");
    await expect(cards).toHaveCount(posts.length);
    for (const [index, post] of posts.entries()) {
      const card = cards.nth(index);
      const link = card.locator("h2 a");
      await expect(card.locator("h2")).toContainText(post.title);
      if (post.source === "blog") {
        await expect(card.locator(".post-source")).toHaveText(`Blog · ${blog.demo}`);
        await expect(link).toHaveAttribute("href", `/${locale}/blog/${post.slug}`);
        continue;
      }
      await expect(card.locator(".post-source")).toHaveText(`${post.source === "medium" ? "Medium" : "DEV.to"} · ${blog.articleLanguages[post.language]}`);
      await expect(link).toHaveAttribute("href", post.url);
      await expect(link).toHaveAttribute("hrefLang", post.language === "pt" ? "pt-BR" : "en");
      await expect(link).toHaveAttribute("target", "_blank");
      for (const edition of post.alternates) {
        const alternate = card.getByRole("list", { name: blog.otherEditions }).locator("a").filter({ hasText: edition.title });
        await expect(alternate).toHaveAttribute("href", edition.url);
        await expect(alternate).toHaveAttribute("hrefLang", edition.language === "pt" ? "pt-BR" : "en");
      }
    }
    expect((await request.get(`/${locale}/blog/playwright-basico`)).status()).toBe(404);
    await expect(page.getByRole("list", { name: blog.otherEditions }).getByRole("link", { name: /DEV\.to/ })).toHaveCount(locale === "pt" ? 2 : 0);
    await page.getByRole("link", { name: "#Playwright", exact: true }).first().click();
    await expect(page.locator(".post-card")).toHaveCount(posts.filter((post) => post.tags.includes("Playwright")).length);
  }
});

test("education renders grouped entries and optional certificates", () => {
  const html = renderToStaticMarkup(createElement(EducationContent, {
    locale: "en",
    items: [
      { id: "course", type: "course", title: "Testing", institution: "Example", period: "2024", certificateUrl: "https://example.com/certificate" },
      { id: "degree", type: "education", title: "Computing", institution: "University", period: "2020", description: "Studies" },
    ],
  }));
  expect(html.indexOf("Computing")).toBeLessThan(html.indexOf("Testing"));
  expect(html).toContain("View certificate");
  expect(html).toContain("https://example.com/certificate");
  expect(html).toContain("Studies");
});

test("project previews use the correct title and language for each variant", () => {
  for (const [variant, ptTitle, enTitle] of [
    ["analytics", "orbita.app / overview", "orbit"],
    ["music", "frequencia / descobrir", "frequency"],
    ["editorial", "entrelinhas / edição 01", "between the lines"],
  ] as const) {
    const pt = renderToStaticMarkup(createElement(ProjectArt, { variant }));
    const en = renderToStaticMarkup(createElement(ProjectArt, { variant, locale: "en" }));
    expect(pt).toContain(ptTitle);
    expect(en).toContain(`<span>${enTitle}</span>`);
    expect(en).not.toContain("Visão geral");
  }
});

test("education section is localized and preserves its anchor", async ({ page }) => {
  await page.goto("/pt?source=test");
  await expect(page.locator("#formacao")).toContainText(education.pt[0].title);
  await expect(page.locator("#formacao")).toContainText(education.pt[1].title);
  await expect(page.getByRole("heading", { name: getContent("pt").education.heading })).toBeVisible();
  await page.evaluate(() => history.replaceState(null, "", "#formacao"));
  await page.getByRole("link", { name: "English" }).first().click();
  await expect(page).toHaveURL(/\/en\?source=test#formacao$/);
  await expect(page.locator("#formacao")).toContainText(education.en[0].title);
  await expect(page.locator("#formacao")).toContainText(education.en[1].title);
  await expect(page.getByRole("heading", { name: getContent("en").education.heading })).toBeVisible();
});

test("featured repositories link to GitHub in both languages", async ({ page }) => {
  for (const locale of ["pt", "en"] as const) {
    await page.goto(`/${locale}`);
    const cards = page.locator("#projetos .featured-project");
    const repositories = getFeaturedRepositories(locale);
    await expect(cards).toHaveCount(3);
    for (const [index, repository] of repositories.entries()) {
      await expect(cards.nth(index).getByRole("heading", { name: repository.name })).toBeVisible();
      await expect(cards.nth(index)).toContainText(repository.description);
      await expect(cards.nth(index).getByRole("link")).toHaveAttribute("href", repository.url);
    }
    const preview = cards.first().locator(".repository-preview img");
    await preview.scrollIntoViewIfNeeded();
    await expect(preview).toBeVisible();
    await expect.poll(() => preview.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  }
});

test("featured visuals reveal their colors on hover and keyboard focus", async ({ page }) => {
  await page.goto("/pt");
  const card = page.locator("#projetos .featured-project").first();
  const visual = card.locator(".featured-visual");
  const opacity = () => visual.evaluate((element) => getComputedStyle(element, "::after").opacity);
  await visual.scrollIntoViewIfNeeded();
  await expect.poll(opacity).toBe("0.32");
  await visual.hover({ position: { x: 20, y: 20 } });
  await expect.poll(opacity).toBe("0");
  await page.mouse.move(0, 0);
  await expect.poll(opacity).toBe("0.32");
  await card.getByRole("link").focus();
  await expect.poll(opacity).toBe("0");
});

test("Portuguese homepage and navigation render the editable JSON content", async ({ page }) => {
  const content = getContent("pt");
  await page.goto("/");
  await expect(page.locator(".hero-intro")).toHaveText(content.home.intro);
  await expect(page.locator("#hero-heading")).toHaveText(`${content.site.name}.`);
  await expect(page.locator(".hero-statement")).toHaveText(content.home.headline);
  await expect(page.locator(".hero-description")).toHaveText(content.home.description);
  await expect(page.locator(".hero-action")).toContainText(content.home.action);
  await expect(page.locator(".desktop-nav")).toContainText(content.navigation.about);
});

test("about portrait loads in both languages and reveals its colors on hover", async ({ page }) => {
  for (const locale of ["pt", "en"]) {
    await page.goto(`/${locale}`);
    const image = page.locator(".about-photo img");
    await expect(image).toBeVisible();
    expect(await image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    await expect(page.locator(".about-photo-overlay")).toHaveCSS("opacity", "0.55");
    await page.locator(".about-photo").hover();
    await expect(page.locator(".about-photo-overlay")).toHaveCSS("opacity", "0");
    await page.mouse.move(0, 0);
  }
});

test("localized pages load generic content and preserve the destination when switching", async ({ page }) => {
  await page.goto("/pt");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(getContent("pt").site.name);
  await page.getByRole("link", { name: "English" }).first().click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Rodrigo Cabral");
  await page.goto("/en/arquivo?source=test#conteudo");
  await page.getByRole("link", { name: "Português" }).first().click();
  await expect(page).toHaveURL(/\/pt\/arquivo\?source=test#conteudo$/);
});

test("English pages display localized content and metadata", async ({ page }) => {
  const english = getPortfolioContent("en");
  if (blogEnabled) {
    await page.goto("/en/blog");
    const post = english.articles.find((article) => article.source === "blog")!;
    await expect(page).toHaveTitle(/Articles/i);
    await page.goto(`/en/blog/${post.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(post.title);
    await expect(page.locator("time")).toContainText(formatLocalizedDate(post.date, "en"));
  }
  await page.goto(`/en/projetos/${english.projects[0].slug}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(english.projects[0].title);
  await expect(page).toHaveTitle(new RegExp(english.projects[0].title));
});

test("English home, archive and resume use localized interface and portfolio data", async ({ page }) => {
  const english = getPortfolioContent("en");
  await page.goto("/en");
  await expect(page.getByRole("link", { name: "Skip to content" })).toHaveCount(1);
  await expect(page.getByRole("tab", { name: english.experiences[0].company })).toBeVisible();
  await expect(page.getByRole("tabpanel")).toContainText(english.experiences[0].role);
  await page.goto("/en/arquivo");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Archive");
  await expect(page.getByRole("link", { name: english.projects[0].title, exact: true })).toBeVisible();
  await page.goto("/en/curriculo");
  await expect(page).toHaveTitle(/Resume/i);
  await expect(page.getByRole("heading", { name: english.experiences[0].role }).first()).toBeVisible();
});

for (const locale of ["pt", "en"] as const) {
  test(`resume shows the two latest roles and academic education (${locale})`, async ({ page }) => {
    const labels = getContent(locale);
    const roles = getPortfolioContent(locale).experiences.slice(0, 2);
    const degrees = education[locale].filter((item) => item.type === "education");
    await page.goto(`/${locale}/curriculo`);
    const pendingDownload = page.waitForEvent("download");
    await page.getByRole("link", { name: labels.resume.download }).click();
    const download = await pendingDownload;
    expect(download.suggestedFilename()).toBe(`rodrigo-cabral-${locale}.pdf`);
    expect(await download.failure()).toBeNull();
    const recent = page.getByRole("region", { name: labels.resume.experience });
    await expect(recent.locator("h3")).toHaveText(roles.map((role) => role.role));
    await expect(page.locator("main header")).toContainText(`QA Tech Lead · ${labels.resume.country}`);
    await expect(page.locator("main a[href^='mailto:']")).toHaveCount(1);
    const academic = page.getByRole("region", { name: labels.resume.education });
    await expect(academic.locator("h3")).toHaveText(degrees.map((degree) => degree.title));
    await expect(academic).toContainText(labels.resume.completed);
    const courses = page.getByRole("region", { name: labels.resume.courses });
    await expect(courses.locator("h3")).toHaveText(education[locale].filter((item) => item.type === "course").map((item) => item.title));
    await expect(page.locator("main dd")).toHaveText([...labels.resume.categories, ...labels.resume.proficiency].map(([, value]) => value));
    const certificationNames = certifications.map(({ name }) => name[locale].trim()).filter(Boolean);
    const certificationSection = page.getByRole("region", { name: labels.resume.certifications, exact: true });
    if (certificationNames.length > 0) {
      await expect(certificationSection.getByRole("heading", { level: 3 })).toHaveText(certificationNames);
    } else {
      await expect(page.getByRole("heading", { name: labels.resume.certifications, exact: true })).toHaveCount(0);
    }
    await expect(page.locator("main")).not.toContainText(/demonstrativo|sample|template|frontend/i);
    await recent.getByRole("link", { name: labels.resume.fullHistory }).click();
    await expect(page.locator("#experiencia")).toBeInViewport();
  });
}

test("English homepage localizes sections and repository content", async ({ page }) => {
  const english = getPortfolioContent("en");
  await page.goto("/en");
  await expect(page.getByRole("heading", { name: "A little about me" })).toBeVisible();
  await expect(page.locator(".project-grid")).toContainText(getOtherRepositories("en")[0].name);
  if (blogEnabled) await expect(page.locator(".blog-preview")).toContainText(english.articles[0].title);
  else await expect(page.locator(".blog-preview")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Copy email" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Portrait of Rodrigo Cabral" })).toBeVisible();
  await page.goto("/pt");
  await expect(page.locator(".about-copy")).toContainText("Olá! Meu nome é Rodrigo Cabral");
});

test("English topic pages preserve topic URLs and localize content and errors", async ({ page }) => {
  test.skip(!blogEnabled, "Blog is disabled");
  await page.goto("/en/blog/tags");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("By topic.");
  await expect(page.getByRole("link", { name: /#Playwright/i })).toBeVisible();
  await page.getByRole("link", { name: /#Accessibility/i }).click();
  await expect(page).toHaveURL(/\/en\/blog\/tags\/acessibilidade$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("#Accessibility");
  const post = getPortfolioContent("en").articles.find((article) => article.tags.includes("Acessibilidade"))!;
  await expect(page.getByRole("link", { name: post.title })).toBeVisible();
  await page.goto("/en/blog/unknown-article");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page does not exist yet.");
});

test("legacy paths redirect to Portuguese and invalid locales return 404", async ({ request }) => {
  const home = await request.get("/", { maxRedirects: 0 });
  expect(home.status()).toBe(308);
  expect(home.headers().location).toBe("/pt");
  const archive = await request.get("/arquivo", { maxRedirects: 0 });
  expect(archive.status()).toBe(308);
  expect(archive.headers().location).toBe("/pt/arquivo");
  expect((await request.get("/fr")).status()).toBe(404);
});

test("locale helpers preserve paths, queries and anchors", () => {
  expect(isLocale("pt")).toBe(true);
  expect(isLocale("en")).toBe(true);
  expect(isLocale("fr")).toBe(false);
  expect(htmlLang("pt")).toBe("pt-BR");
  expect(htmlLang("en")).toBe("en");
  expect(switchLocale("/pt/blog/example?from=home#section", "en")).toBe("/en/blog/example?from=home#section");
  expect(switchLocale("/blog", "pt")).toBe("/pt/blog");
  expect(switchLocale("/", "en")).toBe("/en");
  expect(() => switchLocale("//example.com", "en")).toThrow();
  expect(() => switchLocale(String.raw`/\example.com/path`, "en")).toThrow();
  expect(formatLocalizedDate("2026-05-18", "pt")).toBe("18 de maio de 2026");
  expect(formatLocalizedDate("2026-05-18", "en")).toBe("May 18, 2026");
});

test("Matrix palette and swapped desktop rails persist across breakpoints", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(0, 0, 0)");
  await expect(page.locator(".hero-intro")).toHaveCSS("color", "rgb(57, 255, 20)");
  for (const width of [1440, 1000]) {
    await page.setViewportSize({ width, height: 900 });
    const socials = await page.locator(".social-rail").boundingBox();
    const email = await page.locator(".email-rail").boundingBox();
    expect(socials).not.toBeNull();
    expect(email).not.toBeNull();
    expect(socials!.x).toBeGreaterThan(width / 2);
    expect(email!.x).toBeLessThan(width / 2);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator(".social-rail")).toBeHidden();
  await expect(page.locator(".footer-socials")).toBeVisible();
});

test("skip link and scroll-direction header remain keyboard accessible", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#conteudo$/);
  await page.locator("body").click({ position: { x: 5, y: 120 } });
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; window.scrollTo(0, 0); });
  await expect(page.locator(".site-header")).not.toHaveClass(/is-scrolled/);
  await page.evaluate(() => window.scrollTo(0, 500));
  await expect(page.locator(".site-header")).toHaveClass(/is-hidden/);
  await page.evaluate(() => window.scrollTo(0, 350));
  await expect(page.locator(".site-header")).not.toHaveClass(/is-hidden/);
  await expect(page.locator(".site-header")).toHaveClass(/is-scrolled/);
});

test("experience tabs support every state and keyboard navigation", async ({ page }) => {
  await page.goto("/");
  const tabs = page.getByRole("tab");
  const companyCount = new Set(experiences.map((experience) => experience.company)).size;
  await expect(tabs).toHaveCount(companyCount);
  for (let index = 0; index < companyCount; index++) {
    await tabs.nth(index).click();
    await expect(tabs.nth(index)).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
    await expect(page.getByRole("tabpanel")).toHaveAttribute("id", `experience-panel-${index}`);
  }
  await tabs.first().focus();
  await page.keyboard.press("ArrowDown");
  await expect(tabs.nth(1)).toBeFocused();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(tabs.last()).toBeFocused();
  await page.keyboard.press("Home");
  await expect(tabs.first()).toBeFocused();
});

test("company roles expand exclusively and reset to the most recent role", async ({ page }) => {
  await page.goto("/pt");
  const company = experiences.find((experience) => experiences.filter((item) => item.company === experience.company).length > 1)?.company;
  expect(company).toBeTruthy();
  const roles = experiences.filter((experience) => experience.company === company);
  const companyTab = page.getByRole("tab", { name: company! });
  await companyTab.click();
  const panel = page.getByRole("tabpanel");
  const recent = panel.getByRole("button").nth(0);
  const example = panel.getByRole("button").nth(1);
  await expect(recent).toContainText(roles[0].role);
  await expect(example).toContainText(roles[1].role);
  await expect(recent).toHaveAttribute("aria-expanded", "true");
  await expect(example).toHaveAttribute("aria-expanded", "false");
  await expect(example).toContainText(roles[1].period);
  const recentContent = page.locator(`#${await recent.getAttribute("aria-controls")}`);
  const exampleContent = page.locator(`#${await example.getAttribute("aria-controls")}`);
  await expect(recentContent).toBeVisible();
  await expect(exampleContent).toBeHidden();
  await example.focus();
  await page.keyboard.press("Enter");
  await expect(example).toHaveAttribute("aria-expanded", "true");
  await expect(exampleContent).toBeVisible();
  await expect(recentContent).toBeHidden();
  await page.keyboard.press("Space");
  await expect(example).toHaveAttribute("aria-expanded", "false");
  await expect(exampleContent).toBeHidden();
  const otherCompany = experiences.find((experience) => experience.company !== company)!.company;
  await page.getByRole("tab", { name: otherCompany }).click();
  await companyTab.click();
  await expect(recent).toHaveAttribute("aria-expanded", "true");
  await expect(example).toHaveAttribute("aria-expanded", "false");
});

test("other repositories show localized details and GitHub links", async ({ page }) => {
  for (const locale of ["pt", "en"] as const) {
    await page.goto(`/${locale}`);
    const cards = page.locator("#project-list > li");
    const repositories = [...getFeaturedRepositories(locale), ...getOtherRepositories(locale)];
    await expect(cards).toHaveCount(6);
    for (const [index, repository] of repositories.entries()) {
      await expect(cards.nth(index)).toContainText(repository.description);
      await expect(cards.nth(index).getByRole("link")).toHaveAttribute("href", repository.url);
      await expect(cards.nth(index)).toContainText(repository.name);
    }
  }
});

test("mobile menu traps focus, closes with Escape, restores focus and follows anchors", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const opener = page.getByRole("button", { name: "Abrir menu" });
  await opener.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(opener).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await dialog.getByRole("link", { name: "English" }).focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Fechar menu" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: "English" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
  await expect(opener).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  await opener.click();
  await dialog.getByRole("link", { name: "Projetos", exact: false }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(/#projetos$/);
});

test("mobile archive preserves metadata through details controls", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/arquivo");
  await expect(page.locator("tbody tr")).toHaveCount(projects.length);
  const details = page.locator(".archive-details").first();
  await expect(details).toBeVisible();
  await details.locator("summary").click();
  await expect(details).toHaveAttribute("open", "");
  await expect(details.getByText("Produto digital", { exact: true })).toBeVisible();
});

test("drawer dismisses outside its panel and on a desktop resize", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.mouse.click(10, 400);
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
});

test("representative pages hydrate without browser errors or third-party requests", async ({ page, baseURL }) => {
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
    await expect(page.locator("h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
  }
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});

test("blog, tags and reading links navigate correctly", async ({ page }) => {
  test.skip(!blogEnabled, "Blog is disabled");
  await page.goto(`/blog/${articles[0].slug}`);
  await expect(page).toHaveURL(`/pt/blog/${articles[0].slug}`);
  await expect(page.locator("h1")).toHaveText(articles[0].title);
  await page.getByRole("link", { name: "#Acessibilidade", exact: true }).click();
  await expect(page).toHaveURL("/pt/blog/tags/acessibilidade");
  await page.getByRole("link", { name: "Todos os assuntos" }).click();
  await expect(page.locator(".tag-index li")).toHaveCount(tags.length);
});

test("clipboard actions copy original code and the demo address", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  if (blogEnabled) {
    await page.goto(`/blog/${articles[0].slug}`);
    await page.getByRole("button", { name: "Copiar exemplo de CSS" }).click();
    await expect(page.getByRole("button", { name: "Copiar exemplo de CSS" })).toHaveText("Copiado");
    await expect(page.locator(".code-panel").getByRole("status")).toHaveText(getContent("pt").code.success);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(":focus-visible");
  }
  await page.goto("/");
  await page.getByRole("button", { name: "Copiar e-mail" }).click();
  await expect(page.getByRole("button", { name: "E-mail copiado" })).toBeVisible();
  await expect(page.locator(".copy-email").getByRole("status")).toHaveText("Endereço copiado.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(getContent("pt").site.email);
});

test("clipboard failures announce how to copy the content manually", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  const labels = getContent("en");
  await page.goto("/en");
  await page.getByRole("button", { name: labels.homeSections.copyEmail }).click();
  await expect(page.locator(".copy-email").getByRole("status")).toHaveText(`${labels.homeSections.copyFailure} ${labels.site.email}`);
  if (blogEnabled) {
    await page.goto(`/en/blog/${articles[0].slug}`);
    const panel = page.locator(".code-panel").first();
    await panel.getByRole("button").click();
    await expect(panel.getByRole("status")).toHaveText(labels.code.failure);
    await expect(panel.locator("code")).toBeVisible();
  }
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

test("reduced motion keeps content readable without smooth scroll or hover movement", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await page.locator(".project-card").first().hover();
  await expect(page.locator(".project-card").first()).toHaveCSS("transform", "none");
  await expect(page.locator("#sobre")).toBeVisible();
});

test("WCAG A/AA automated checks on representative page families", async ({ page }) => {
  for (const route of ["/", "/arquivo", "/blog", "/blog/tags", `/blog/${articles[0].slug}`, "/projetos/orbita", "/curriculo"]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(results.violations, `${route}: ${JSON.stringify(results.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })))}`).toEqual([]);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menu" }).click();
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
