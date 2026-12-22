import type { Locator, Page } from "@playwright/test";

export class ArticlePage {
  readonly date: Locator;
  private readonly codePanel: Locator;
  readonly code: Locator;
  readonly codeStatus: Locator;
  private readonly links: Locator;

  constructor(private readonly page: Page) {
    this.date = page.locator("time");
    this.codePanel = page.locator(".code-panel");
    this.code = this.codePanel.first().locator("code");
    this.codeStatus = this.codePanel.first().getByRole("status");
    this.links = page.getByRole("link");
  }

  async open(slug: string, locale?: "pt" | "en") {
    await this.page.goto(`${locale ? `/${locale}` : ""}/blog/${slug}`);
  }

  async openTopic(name: string) {
    await this.links.and(this.page.getByRole("link", { name, exact: true })).click();
  }

  copyCodeButton(name?: string) {
    return this.codePanel.first().getByRole("button", { name });
  }

  async copyCode(name?: string) {
    await this.copyCodeButton(name).click();
  }
}
