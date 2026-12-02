import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly device: Locator;

  constructor(page: Page) {
    this.page = page;
    this.device = page.getByRole("heading', { name: 'ZARA COAT' }")
  }


async verifyAddedDeviceInCart(){
    await this.device.waitFor()
    await expect(this.device).toBeVisible();
    }
}

