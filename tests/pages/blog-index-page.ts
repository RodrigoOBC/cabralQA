import type { Locator, Page } from "@playwright/test";

export class BlogIndexPage {
  readonly cards: Locator;
  readonly topics: Locator;
  private readonly links: Locator;
  private readonly lists: Locator;

  constructor(private readonly page: Page) {
    this.cards = page.locator(".post-card");
    this.topics = page.locator(".tag-index li");
    this.links = page.getByRole("link");
    this.lists = page.getByRole("list");
  }

  async open(locale: "pt" | "en") {
    await this.page.goto(`/${locale}/blog`);
  }

  async openTopics(locale: "pt" | "en") {
    await this.page.goto(`/${locale}/blog/tags`);
  }

  articleTitle(index: number) {
    return this.cards.nth(index).getByRole("heading", { level: 2 });
  }

  articleLink(index: number) {
    return this.articleTitle(index).getByRole("link");
  }

  articleSource(index: number) {
    return this.cards.nth(index).locator(".post-source");
  }

  alternateEdition(index: number, listName: string, title: string) {
    return this.cards.nth(index).getByRole("list", { name: listName }).getByRole("link").filter({ hasText: title });
  }

  alternateLinks(listName: string, name: RegExp) {
    return this.lists.and(this.page.getByRole("list", { name: listName })).getByRole("link", { name });
  }

  topicLink(name: string | RegExp) {
    return this.links.and(this.page.getByRole("link", { name, exact: typeof name === "string" }));
  }

  postLink(title: string) {
    return this.links.and(this.page.getByRole("link", { name: title }));
  }

  async openTopic(name: string | RegExp) {
    const link = this.topicLink(name);
    await (typeof name === "string" ? link.first() : link).click();
  }

  async openAllTopics(name: string) {
    await this.postLink(name).click();
  }
}
