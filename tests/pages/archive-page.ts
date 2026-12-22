import type { Locator, Page } from "@playwright/test";

export class ArchivePage {
  readonly rows: Locator;
  private readonly detailControls: Locator;
  private readonly links: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.locator("tbody tr");
    this.detailControls = page.locator(".archive-details");
    this.links = page.getByRole("link");
  }

  async open(locale?: "pt" | "en", suffix = "") {
    await this.page.goto(`${locale ? `/${locale}` : ""}/arquivo${suffix}`);
  }

  projectLink(name: string) {
    return this.links.and(this.page.getByRole("link", { name, exact: true }));
  }

  details(index: number) {
    return this.detailControls.nth(index);
  }

  detailsText(index: number, text: string) {
    return this.details(index).getByText(text, { exact: true });
  }

  async expandDetails(index: number) {
    await this.details(index).locator("summary").click();
  }
}
