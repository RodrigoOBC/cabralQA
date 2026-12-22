import { test as base } from "@playwright/test";
import { HomePage } from "../pages/home-page";
import { PortfolioSite } from "../pages/portfolio-site";
import { ArticlePage } from "../pages/article-page";
import { ArchivePage } from "../pages/archive-page";
import { ResumePage } from "../pages/resume-page";
import { BlogIndexPage } from "../pages/blog-index-page";

type PortfolioFixtures = {
  site: PortfolioSite;
  home: HomePage;
  blogIndex: BlogIndexPage;
  article: ArticlePage;
  archive: ArchivePage;
  resume: ResumePage;
  clipboardEnabled: void;
  clipboardUnavailable: void;
};

export const test = base.extend<PortfolioFixtures>({
  site: async ({ page }, use) => {
    await use(new PortfolioSite(page));
  },
  home: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  blogIndex: async ({ page }, use) => {
    await use(new BlogIndexPage(page));
  },
  article: async ({ page }, use) => {
    await use(new ArticlePage(page));
  },
  archive: async ({ page }, use) => {
    await use(new ArchivePage(page));
  },
  resume: async ({ page }, use) => {
    await use(new ResumePage(page));
  },
  clipboardEnabled: async ({ context }, use) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await use();
  },
  clipboardUnavailable: async ({ page }, use) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", { value: undefined });
    });
    await use();
  },
});

export { expect } from "@playwright/test";
