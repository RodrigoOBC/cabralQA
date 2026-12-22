import type { Locator, Page } from "@playwright/test";

export class PortfolioSite {
  readonly document: Locator;
  readonly body: Locator;
  readonly heading: Locator;
  readonly header: Locator;
  readonly desktopNavigation: Locator;
  readonly footerSocials: Locator;
  readonly socialRail: Locator;
  readonly emailRail: Locator;
  readonly menu: Locator;
  private readonly buttons: Locator;
  private readonly links: Locator;

  constructor(private readonly page: Page) {
    this.document = page.locator("html");
    this.body = page.locator("body");
    this.heading = page.locator("h1");
    this.header = page.locator(".site-header");
    this.desktopNavigation = page.locator(".desktop-nav");
    this.footerSocials = page.locator(".footer-socials");
    this.socialRail = page.locator(".social-rail");
    this.emailRail = page.locator(".email-rail");
    this.menu = page.getByRole("dialog");
    this.buttons = page.getByRole("button");
    this.links = page.getByRole("link");
  }

  desktopBlogLink(locale: "pt" | "en") {
    return this.desktopNavigation.locator(`a[href="/${locale}/blog"]`);
  }

  footerBlogLink(locale: "pt" | "en") {
    return this.footerSocials.locator(`a[href="/${locale}/blog"]`);
  }

  menuOpener(label: string) {
    return this.namedButton(label);
  }

  menuCloser(label: string) {
    return this.namedButton(label);
  }

  menuLink(name: string, exact: boolean) {
    return this.menu.getByRole("link", { name, exact });
  }

  skipLink(name: string) {
    return this.links.and(this.page.getByRole("link", { name }));
  }

  async openMenu(label: string) {
    await this.menuOpener(label).click();
  }

  async closeMenu(label: string) {
    await this.menuCloser(label).click();
  }

  async followMenuLink(name: string, exact: boolean) {
    await this.menuLink(name, exact).click();
  }

  async switchLanguage(name: "English" | "Português") {
    await this.links.and(this.page.getByRole("link", { name })).first().click();
  }

  private namedButton(name: string) {
    return this.buttons.and(this.page.getByRole("button", { name }));
  }
}
