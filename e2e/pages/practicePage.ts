import { Page, Locator, expect } from '@playwright/test';

export class PracticePage {
  readonly page: Page;
  private radioButton1: Locator;
  private dropdown: Locator;
  private autoSuggestions: Locator;
  private checkbox1: Locator;
  private openWindowButton: Locator;
  private openTab: Locator;
  private alertAcceptButton: Locator;
  private hoverButton: Locator;
  private hoverList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.radioButton1 = page.locator("input[name='radioButton']");
    this.dropdown = page.locator('#dropdown-class-example');
    this.autoSuggestions = page.locator('input#autocomplete');
    this.checkbox1 = page.locator('#checkBoxOption1');
    this.openWindowButton = page.getByRole('button', { name: 'Open Window' });
    this.openTab = page.getByRole('link', { name: 'Open Tab' });
    this.alertAcceptButton = page.getByRole('button', { name: 'Alert' });
    this.hoverButton = page.getByRole('button', { name: 'Mouse Hover' });
    this.hoverList = page.locator('div.mouse-hover-content a');
  }

  async selectRadioButton1() {
    await this.radioButton1.first().check();
  }

async selectDropdownOption(optionText: string) {
  await this.dropdown.selectOption({ label: optionText });
  await expect(this.dropdown.locator('option:checked')).toHaveText(optionText);
}

  async selectAutoSuggestionOption(searchText: string, countryName: string) {
    await this.autoSuggestions.pressSequentially(searchText);
    const suggestion = this.page.locator('.ui-menu-item div', { hasText: countryName }).first();
    await suggestion.waitFor({ state: 'visible' });
    await suggestion.click();
  }

  async selectCheckbox1() {
    await this.checkbox1.check();
  }

  async openNewWindow(): Promise<Page> {
    const [newWin] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.openWindowButton.click(),
    ]);
    await newWin.waitForLoadState();
    return newWin;
  }

  async openNewTab(): Promise<Page> {
    const [newTab] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.openTab.click(),
    ]);
    await newTab.waitForLoadState();
    return newTab;
  }

  async clickAlertAcceptButton(): Promise<string> {
    let alertMessage = '';
    this.page.once('dialog', async (dialog) => {
      alertMessage = dialog.message();
      await dialog.accept();
    });
    await this.alertAcceptButton.click();
    console.log('Alert message is: ' + alertMessage);
    return alertMessage;
  }

  async hoverOverButtonAndReturnOptions(): Promise<string[]> {
    await this.hoverButton.hover();
    await this.hoverList.first().waitFor({ state: 'visible' });
    return await this.hoverList.allInnerTexts();
  }

  async hoverOptionButtonAndClickOption(optionText: string) {
    await this.hoverButton.hover();
    const option = this.hoverList.filter({ hasText: optionText });
    await option.click();
  }
}
