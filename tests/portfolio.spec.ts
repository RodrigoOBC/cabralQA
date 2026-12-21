import { expect, test } from "./fixtures/portfolio";
import { blogArticles as articles, experiences, projects } from "../src/lib/content";
import { getContent } from "../src/lib/localized-content";
import { getPortfolioContent } from "../src/content/portfolio";
import { education } from "../src/content/education";
import { getFeaturedRepositories } from "../src/content/featured-repositories";
import { getOtherRepositories } from "../src/content/other-repositories";
import { blogEnabled } from "../src/lib/feature-flags";

test("English homepage presents translated biography, experience and education", async ({ home }) => {
  await home.open("en");
  await expect(home.about).toContainText("QA Tech Lead");
  await expect(home.about).toContainText("MBA in Strategic IT Management");
  await expect(home.experience).toContainText("Software Quality Technical Lead");
  await expect(home.education).toContainText("MBA in Strategic IT Management");
  await expect(home.education).toContainText("Playwright eXpress");
  await home.selectCompany("MOBI2BUY");
  await expect(home.companyPanel).toContainText("Data Science Intern");
});

test("education section is localized and preserves its anchor", async ({ page, site, home }) => {
  await home.open("pt", "?source=test");
  await expect(home.education).toContainText(education.pt[0].title);
  await expect(home.education).toContainText(education.pt[1].title);
  await expect(home.educationHeading(getContent("pt").education.heading)).toBeVisible();
  await page.evaluate(() => history.replaceState(null, "", "#formacao"));
  await site.switchLanguage("English");
  await expect(page).toHaveURL(/\/en\?source=test#formacao$/);
  await expect(home.education).toContainText(education.en[0].title);
  await expect(home.education).toContainText(education.en[1].title);
  await expect(home.educationHeading(getContent("en").education.heading)).toBeVisible();
});

test("featured repositories link to GitHub in both languages", async ({ home }) => {
  for (const locale of ["pt", "en"] as const) {
    await home.open(locale);
    const cards = home.featuredProjects;
    const repositories = getFeaturedRepositories(locale);
    await expect(cards).toHaveCount(3);
    for (const [index, repository] of repositories.entries()) {
      await expect(home.featuredHeading(index, repository.name)).toBeVisible();
      await expect(cards.nth(index)).toContainText(repository.description);
      await expect(home.featuredLink(index)).toHaveAttribute("href", repository.url);
    }
    const preview = home.featuredPreview(0);
    await preview.scrollIntoViewIfNeeded();
    await expect(preview).toBeVisible();
    await expect.poll(() => preview.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  }
});

test("featured visuals reveal their colors on hover and keyboard focus", async ({ page, home }) => {
  await home.open("pt");
  const card = home.featuredProjects.first();
  const visual = home.featuredVisual(0);
  const opacity = () => visual.evaluate((element) => getComputedStyle(element, "::after").opacity);
  await visual.scrollIntoViewIfNeeded();
  await expect.poll(opacity).toBe("0.32");
  await visual.hover({ position: { x: 20, y: 20 } });
  await expect.poll(opacity).toBe("0");
  await page.mouse.move(0, 0);
  await expect.poll(opacity).toBe("0.32");
  await home.focusFeaturedRepository(0);
  await expect.poll(opacity).toBe("0");
});

test("Portuguese homepage and navigation render the editable JSON content", async ({ site, home }) => {
  const content = getContent("pt");
  await home.open();
  await expect(home.intro).toHaveText(content.home.intro);
  await expect(home.heroHeading).toHaveText(`${content.site.name}.`);
  await expect(home.heroStatement).toHaveText(content.home.headline);
  await expect(home.heroDescription).toHaveText(content.home.description);
  await expect(home.heroAction).toContainText(content.home.action);
  await expect(site.desktopNavigation).toContainText(content.navigation.about);
});

test("about portrait loads in both languages and reveals its colors on hover", async ({ page, home }) => {
  for (const locale of ["pt", "en"] as const) {
    await home.open(locale);
    const image = home.portraitImage;
    await expect(image).toBeVisible();
    expect(await image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    await expect(home.portraitOverlay).toHaveCSS("opacity", "0.55");
    await home.portrait.hover();
    await expect(home.portraitOverlay).toHaveCSS("opacity", "0");
    await page.mouse.move(0, 0);
  }
});

test("localized pages load generic content and preserve the destination when switching", async ({ page, site, home, archive }) => {
  await home.open("pt");
  await expect(site.document).toHaveAttribute("lang", "pt-BR");
  await expect(site.heading).toContainText(getContent("pt").site.name);
  await site.switchLanguage("English");
  await expect(page).toHaveURL(/\/en$/);
  await expect(site.document).toHaveAttribute("lang", "en");
  await expect(site.heading).toContainText("Rodrigo Cabral");
  await archive.open("en", "?source=test#conteudo");
  await site.switchLanguage("Português");
  await expect(page).toHaveURL(/\/pt\/arquivo\?source=test#conteudo$/);
});

test("English home, archive and resume use localized interface and portfolio data", async ({ page, site, home, archive, resume }) => {
  const english = getPortfolioContent("en");
  await home.open("en");
  await expect(site.skipLink("Skip to content")).toHaveCount(1);
  await expect(home.companyTab(english.experiences[0].company)).toBeVisible();
  await expect(home.companyPanel).toContainText(english.experiences[0].role);
  await archive.open("en");
  await expect(site.heading).toContainText("Archive");
  await expect(archive.projectLink(english.projects[0].title)).toBeVisible();
  await resume.open("en");
  await expect(page).toHaveTitle(/Resume/i);
  await expect(resume.roleHeading(english.experiences[0].role)).toBeVisible();
});

test("English homepage localizes sections and repository content", async ({ home }) => {
  const english = getPortfolioContent("en");
  await home.open("en");
  await expect(home.aboutHeading("A little about me")).toBeVisible();
  await expect(home.projectGrid).toContainText(getOtherRepositories("en")[0].name);
  if (blogEnabled) await expect(home.blogPreview).toContainText(english.articles[0].title);
  else await expect(home.blogPreview).toHaveCount(0);
  await expect(home.emailButton("Copy email")).toBeVisible();
  await expect(home.portraitNamed("Portrait of Rodrigo Cabral")).toBeVisible();
  await home.open("pt");
  await expect(home.biography).toContainText("Olá! Meu nome é Rodrigo Cabral");
});

test("Matrix palette and swapped desktop rails persist across breakpoints", async ({ page, site, home }) => {
  await home.open();
  await expect(site.body).toHaveCSS("background-color", "rgb(0, 0, 0)");
  await expect(home.intro).toHaveCSS("color", "rgb(57, 255, 20)");
  for (const width of [1440, 1000]) {
    await page.setViewportSize({ width, height: 900 });
    const socials = await site.socialRail.boundingBox();
    const email = await site.emailRail.boundingBox();
    expect(socials).not.toBeNull();
    expect(email).not.toBeNull();
    expect(socials!.x).toBeGreaterThan(width / 2);
    expect(email!.x).toBeLessThan(width / 2);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(site.socialRail).toBeHidden();
  await expect(site.footerSocials).toBeVisible();
});

test("skip link and scroll-direction header remain keyboard accessible", async ({ page, site, home }) => {
  await home.open();
  await page.keyboard.press("Tab");
  await expect(site.skipLink("Pular para o conteúdo")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#conteudo$/);
  await site.body.click({ position: { x: 5, y: 120 } });
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; window.scrollTo(0, 0); });
  await expect(site.header).not.toHaveClass(/is-scrolled/);
  await page.evaluate(() => window.scrollTo(0, 500));
  await expect(site.header).toHaveClass(/is-hidden/);
  await page.evaluate(() => window.scrollTo(0, 350));
  await expect(site.header).not.toHaveClass(/is-hidden/);
  await expect(site.header).toHaveClass(/is-scrolled/);
});

test("experience tabs support every state and keyboard navigation", async ({ page, home }) => {
  await home.open();
  const tabs = home.companyTabs;
  const companyCount = new Set(experiences.map((experience) => experience.company)).size;
  await expect(tabs).toHaveCount(companyCount);
  for (let index = 0; index < companyCount; index++) {
    await home.selectCompanyAt(index);
    await expect(tabs.nth(index)).toHaveAttribute("aria-selected", "true");
    await expect(home.companyPanel).toHaveCount(1);
    await expect(home.companyPanel).toHaveAttribute("id", `experience-panel-${index}`);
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

test("company roles expand exclusively and reset to the most recent role", async ({ page, home }) => {
  await home.open("pt");
  const company = experiences.find((experience) => experiences.filter((item) => item.company === experience.company).length > 1)?.company;
  expect(company).toBeTruthy();
  const roles = experiences.filter((experience) => experience.company === company);
  await home.selectCompany(company!);
  const recent = home.roleToggle(0);
  const example = home.roleToggle(1);
  await expect(recent).toContainText(roles[0].role);
  await expect(example).toContainText(roles[1].role);
  await expect(recent).toHaveAttribute("aria-expanded", "true");
  await expect(example).toHaveAttribute("aria-expanded", "false");
  await expect(example).toContainText(roles[1].period);
  const recentContent = await home.roleDetails(recent);
  const exampleContent = await home.roleDetails(example);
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
  await home.selectCompany(otherCompany);
  await home.selectCompany(company!);
  await expect(recent).toHaveAttribute("aria-expanded", "true");
  await expect(example).toHaveAttribute("aria-expanded", "false");
});

test("other repositories show localized details and GitHub links", async ({ home }) => {
  for (const locale of ["pt", "en"] as const) {
    await home.open(locale);
    const cards = home.repositoryItems;
    const repositories = [...getFeaturedRepositories(locale), ...getOtherRepositories(locale)];
    await expect(cards).toHaveCount(6);
    for (const [index, repository] of repositories.entries()) {
      await expect(cards.nth(index)).toContainText(repository.description);
      await expect(home.repositoryLink(index)).toHaveAttribute("href", repository.url);
      await expect(cards.nth(index)).toContainText(repository.name);
    }
  }
});

test("mobile menu traps focus, closes with Escape, restores focus and follows anchors", async ({ page, site, home }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await home.open();
  const opener = site.menuOpener("Abrir menu");
  await site.openMenu("Abrir menu");
  const dialog = site.menu;
  await expect(dialog).toBeVisible();
  await expect(opener).toHaveAttribute("aria-expanded", "true");
  await expect(site.body).toHaveCSS("overflow", "hidden");
  await site.menuLink("English", true).focus();
  await page.keyboard.press("Tab");
  await expect(site.menuCloser("Fechar menu")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(site.menuLink("English", true)).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
  await expect(opener).toHaveAttribute("aria-expanded", "false");
  await expect(site.body).not.toHaveCSS("overflow", "hidden");
  await site.openMenu("Abrir menu");
  await site.followMenuLink("Projetos", false);
  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(/#projetos$/);
});

test("mobile archive preserves metadata through details controls", async ({ page, archive }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await archive.open();
  await expect(archive.rows).toHaveCount(projects.length);
  const details = archive.details(0);
  await expect(details).toBeVisible();
  await archive.expandDetails(0);
  await expect(details).toHaveAttribute("open", "");
  await expect(archive.detailsText(0, "Produto digital")).toBeVisible();
});

test("drawer dismisses outside its panel and on a desktop resize", async ({ page, site, home }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await home.open();
  await site.openMenu("Abrir menu");
  await page.mouse.click(10, 400);
  await expect(site.menu).not.toBeVisible();
  await site.openMenu("Abrir menu");
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(site.menu).not.toBeVisible();
  await expect(site.body).not.toHaveCSS("overflow", "hidden");
});

test("clipboard actions copy original code and the demo address", async ({ page, home, article, clipboardEnabled }) => {
  if (blogEnabled) {
    await article.open(articles[0].slug);
    await article.copyCode("Copiar exemplo de CSS");
    await expect(article.copyCodeButton("Copiar exemplo de CSS")).toHaveText("Copiado");
    await expect(article.codeStatus).toHaveText(getContent("pt").code.success);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(":focus-visible");
  }
  await home.open();
  await home.copyEmail("Copiar e-mail");
  await expect(home.emailButton("E-mail copiado")).toBeVisible();
  await expect(home.emailStatus).toHaveText("Endereço copiado.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(getContent("pt").site.email);
});

test("clipboard failures announce how to copy the content manually", async ({ home, article, clipboardUnavailable }) => {
  const labels = getContent("en");
  await home.open("en");
  await home.copyEmail(labels.homeSections.copyEmail);
  await expect(home.emailStatus).toHaveText(`${labels.homeSections.copyFailure} ${labels.site.email}`);
  if (blogEnabled) {
    await article.open(articles[0].slug, "en");
    await article.copyCode();
    await expect(article.codeStatus).toHaveText(labels.code.failure);
    await expect(article.code).toBeVisible();
  }
});

test("reduced motion keeps content readable without smooth scroll or hover movement", async ({ page, site, home }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await home.open();
  await expect(site.document).toHaveCSS("scroll-behavior", "auto");
  await home.firstProject.hover();
  await expect(home.firstProject).toHaveCSS("transform", "none");
  await expect(home.about).toBeVisible();
});
