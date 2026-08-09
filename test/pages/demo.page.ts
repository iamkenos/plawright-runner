import { type Page, type Locator, expect } from "@playwright/test";

export class DemoPage {
  url: string;

  navSection: string;
  navBar: Locator;
  navItem: (label: string) => Locator;

  elSectionHeader: (label: string) => Locator;
  elCard: (label: string) => Locator;

  constructor(protected page: Page) {
    this.page = page;
    this.url = "/index.html";

    this.navSection = "";

    this.navBar = page.locator("//nav");
    this.navItem = (label: string) => this.navBar.locator("//ul/li", { hasText: label });

    this.elSectionHeader = (label: string) => this.page.locator("//h5", { hasText: label });
    this.elCard = (label: string) => this.page.locator(`//*[contains(@class,'card small')]`, { hasText: label });
  }

  async goto() {
    await this.page.goto(this.url);
    if (this.navSection) {
      await this.navItem(this.navSection).click();
      expect(this.elSectionHeader(this.navSection)).toBeVisible();
    }
  }
}
