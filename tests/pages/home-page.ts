import type { Locator, Page } from "@playwright/test";

export class HomePage {
  readonly about: Locator;
  readonly experience: Locator;
  readonly education: Locator;
  readonly blogPreview: Locator;
  readonly intro: Locator;
  readonly heroHeading: Locator;
  readonly heroStatement: Locator;
  readonly heroDescription: Locator;
  readonly heroAction: Locator;
  readonly portrait: Locator;
  readonly portraitImage: Locator;
  readonly portraitOverlay: Locator;
  readonly biography: Locator;
  readonly projectGrid: Locator;
  readonly firstProject: Locator;
  readonly featuredProjects: Locator;
  readonly repositoryItems: Locator;
  readonly companyTabs: Locator;
  readonly companyPanel: Locator;
  private readonly emailActions: Locator;
  readonly emailStatus: Locator;

  constructor(private readonly page: Page) {
    this.about = page.locator("#sobre");
    this.experience = page.locator("#experiencia");
    this.education = page.locator("#formacao");
    this.blogPreview = page.locator(".blog-preview");
    this.intro = page.locator(".hero-intro");
    this.heroHeading = page.locator("#hero-heading");
    this.heroStatement = page.locator(".hero-statement");
    this.heroDescription = page.locator(".hero-description");
    this.heroAction = page.locator(".hero-action");
    this.portrait = this.about.locator(".about-photo");
    this.portraitImage = this.portrait.locator("img");
    this.portraitOverlay = this.portrait.locator(".about-photo-overlay");
    this.biography = this.about.locator(".about-copy");
    this.projectGrid = page.locator(".project-grid");
    this.firstProject = page.locator(".project-card").first();
    this.featuredProjects = page.locator("#projetos .featured-project");
    this.repositoryItems = page.locator("#project-list > li");
    this.companyTabs = page.getByRole("tab");
    this.companyPanel = page.getByRole("tabpanel");
    this.emailActions = page.locator(".copy-email");
    this.emailStatus = this.emailActions.getByRole("status");
  }

  async open(locale?: "pt" | "en", suffix = "") {
    await this.page.goto(`/${locale ?? ""}${suffix}`);
  }

  educationHeading(name: string) {
    return this.education.getByRole("heading", { name });
  }

  aboutHeading(name: string) {
    return this.about.getByRole("heading", { name });
  }

  portraitNamed(name: string) {
    return this.portrait.getByRole("img", { name });
  }

  companyTab(name: string) {
    return this.companyTabs.and(this.page.getByRole("tab", { name }));
  }

  async selectCompany(name: string) {
    await this.companyTab(name).click();
  }

  async selectCompanyAt(index: number) {
    await this.companyTabs.nth(index).click();
  }

  roleToggle(index: number) {
    return this.companyPanel.getByRole("button").nth(index);
  }

  async roleDetails(toggle: Locator) {
    const id = await toggle.getAttribute("aria-controls");
    if (!id) throw new Error("The role toggle must identify its details via aria-controls");
    return this.companyPanel.locator(`[id=${JSON.stringify(id)}]`);
  }

  featuredHeading(index: number, name: string) {
    return this.featuredProjects.nth(index).getByRole("heading", { name });
  }

  featuredLink(index: number) {
    return this.featuredProjects.nth(index).getByRole("link");
  }

  repositoryLink(index: number) {
    return this.repositoryItems.nth(index).getByRole("link");
  }

  featuredPreview(index: number) {
    return this.featuredProjects.nth(index).locator(".repository-preview img");
  }

  featuredVisual(index: number) {
    return this.featuredProjects.nth(index).locator(".featured-visual");
  }

  async focusFeaturedRepository(index: number) {
    await this.featuredLink(index).focus();
  }

  emailButton(name: string) {
    return this.emailActions.getByRole("button", { name });
  }

  async copyEmail(name: string) {
    await this.emailButton(name).click();
  }
}
