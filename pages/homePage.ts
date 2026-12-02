import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly navLinks: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navLinks = page.locator('ul li button, .custom-nav button');
    this.addToCartButton = page.getByRole('button', { name: ' Add To Cart' }).nth(1);
    this.cartIcon = page.getByRole('button', { name: '   Cart' });
    this.searchInput = page.getByPlaceholder('search');
    }

  async getNavigationLinksText(): Promise<string[]> {
    await this.navLinks.first().waitFor({ state: 'visible' });

    const rawTexts = await this.navLinks.allTextContents();

    return rawTexts.map(text => text.trim().toUpperCase());
  }

async clickOnCartIcon() {
  // 1. Ensure the element is fully drawn and visible on the page viewport
  await this.cartIcon.waitFor({ state: 'visible', timeout: 5000 });

  // 2. Perform the click event action
  await this.cartIcon.click();
}

async clickOnDeviceAddToCart() {
  // 1. Ensure the element is visible and not disabled by background Javascript actions
  await this.addToCartButton.waitFor({ state: 'visible', timeout: 5000 });

  // 2. Optional: Wait for the element to stabilize and accept interactive clicks
  await this.addToCartButton.scrollIntoViewIfNeeded();

  // 3. Perform the click event action
  await this.addToCartButton.click();
}
async searchForText(text: string) {
  await this.searchInput.nth(1).fill(text);
}
async clickProductByName(productName: string) {

  const productLocator = this.page.locator(`.card-body:has-text("${productName}")`);
  await productLocator.waitFor({ state: 'visible', timeout: 5000 });
  await productLocator.click();

}
}