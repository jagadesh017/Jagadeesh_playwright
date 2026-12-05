import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly productName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productName = page.getByRole('heading', { name: 'ZARA COAT' })
  }


async verifyAddedDeviceInCart(){
    await this.page.waitForTimeout(5000);
    const textValue = await this.productName.textContent();
    console.log("textValue is :" + textValue);
    await expect(this.productName).toHaveText("ZARA COAT 3");
    }
}

