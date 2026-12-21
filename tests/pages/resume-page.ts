import type { Locator, Page } from "@playwright/test";

export class ResumePage {
  readonly content: Locator;
  readonly header: Locator;
  readonly email: Locator;
  readonly skillValues: Locator;
  private readonly sections: Locator;
  private readonly headings: Locator;
  private readonly links: Locator;

  constructor(private readonly page: Page) {
    this.content = page.getByRole("main");
    this.header = this.content.locator("header");
    this.email = this.content.locator("a[href^='mailto:']");
    this.skillValues = this.content.locator("dd");
    this.sections = page.getByRole("region");
    this.headings = page.getByRole("heading");
    this.links = page.getByRole("link");
  }

  async open(locale: "pt" | "en") {
    await this.page.goto(`/${locale}/curriculo`);
  }

  section(name: string, exact = false) {
    return this.sections.and(this.page.getByRole("region", { name, exact }));
  }

  sectionHeading(name: string) {
    return this.headings.and(this.page.getByRole("heading", { name, exact: true }));
  }

  entryHeadings(name: string, exact = false) {
    return this.section(name, exact).getByRole("heading", { level: 3 });
  }

  roleHeading(name: string) {
    return this.headings.and(this.page.getByRole("heading", { name })).first();
  }

  async downloadPdf(name: string) {
    const [download] = await Promise.all([
      this.page.waitForEvent("download"),
      this.links.and(this.page.getByRole("link", { name })).click(),
    ]);
    return download;
  }

  async openFullHistory(section: string, name: string) {
    await this.section(section).getByRole("link", { name }).click();
  }
}
