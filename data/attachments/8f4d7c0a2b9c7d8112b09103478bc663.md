# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e/tests/practice.spec.ts >> practice test - select radio button
- Location: e2e/tests/practice.spec.ts:4:5

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  locator('#dropdown-class-example')
Expected: "Option2"
Received: "option2"
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" locator('#dropdown-class-example') with timeout 5000ms
  - waiting for locator('#dropdown-class-example')
    14 × locator resolved to <select id="dropdown-class-example" name="dropdown-class-example">…</select>
       - unexpected value "option2"

```

```yaml
- combobox:
  - option "Select"
  - option "Option1"
  - option "Option2" [selected]
  - option "Option3"
```

# Test source

```ts
  1  | import { Page, Locator, expect } from '@playwright/test';
  2  | 
  3  | export class PracticePage {
  4  |   readonly page: Page;
  5  |   private radioButton1: Locator;
  6  |   private dropdown: Locator;
  7  |   private autoSuggestions: Locator;
  8  |   private checkbox1: Locator;
  9  |   private openWindowButton: Locator;
  10 |   private openTab: Locator;
  11 |   private alertAcceptButton: Locator;
  12 |   private hoverButton: Locator;
  13 |   private hoverList: Locator;
  14 | 
  15 |   constructor(page: Page) {
  16 |     this.page = page;
  17 |     this.radioButton1 = page.locator("input[name='radioButton']");
  18 |     this.dropdown = page.locator('#dropdown-class-example');
  19 |     this.autoSuggestions = page.locator('input#autocomplete');
  20 |     this.checkbox1 = page.locator('#checkBoxOption1');
  21 |     this.openWindowButton = page.getByRole('button', { name: 'Open Window' });
  22 |     this.openTab = page.getByRole('link', { name: 'Open Tab' });
  23 |     this.alertAcceptButton = page.getByRole('button', { name: 'Alert' });
  24 |     this.hoverButton = page.getByRole('button', { name: 'Mouse Hover' });
  25 |     this.hoverList = page.locator('div.mouse-hover-content a');
  26 |   }
  27 | 
  28 |   async selectRadioButton1() {
  29 |     await this.radioButton1.first().check();
  30 |   }
  31 | 
  32 |   async selectDropdownOption(optionValue: string) {
  33 |     await this.dropdown.selectOption(optionValue);
> 34 |     await expect(this.dropdown).toHaveValue(optionValue);
     |                                 ^ Error: expect(locator).toHaveValue(expected) failed
  35 |   }
  36 | 
  37 |   async selectAutoSuggestionOption(searchText: string, countryName: string) {
  38 |     await this.autoSuggestions.pressSequentially(searchText);
  39 |     const suggestion = this.page.locator('.ui-menu-item div', { hasText: countryName }).first();
  40 |     await suggestion.waitFor({ state: 'visible' });
  41 |     await suggestion.click();
  42 |   }
  43 | 
  44 |   async selectCheckbox1() {
  45 |     await this.checkbox1.check();
  46 |   }
  47 | 
  48 |   async openNewWindow(): Promise<Page> {
  49 |     const [newWin] = await Promise.all([
  50 |       this.page.context().waitForEvent('page'),
  51 |       this.openWindowButton.click(),
  52 |     ]);
  53 |     await newWin.waitForLoadState();
  54 |     return newWin;
  55 |   }
  56 | 
  57 |   async openNewTab(): Promise<Page> {
  58 |     const [newTab] = await Promise.all([
  59 |       this.page.context().waitForEvent('page'),
  60 |       this.openTab.click(),
  61 |     ]);
  62 |     await newTab.waitForLoadState();
  63 |     return newTab;
  64 |   }
  65 | 
  66 |   async clickAlertAcceptButton(): Promise<string> {
  67 |     let alertMessage = '';
  68 |     this.page.once('dialog', async (dialog) => {
  69 |       alertMessage = dialog.message();
  70 |       await dialog.accept();
  71 |     });
  72 |     await this.alertAcceptButton.click();
  73 |     console.log('Alert message is: ' + alertMessage);
  74 |     return alertMessage;
  75 |   }
  76 | 
  77 |   async hoverOverButtonAndReturnOptions(): Promise<string[]> {
  78 |     await this.hoverButton.hover();
  79 |     await this.hoverList.first().waitFor({ state: 'visible' });
  80 |     return await this.hoverList.allInnerTexts();
  81 |   }
  82 | 
  83 |   async hoverOptionButtonAndClickOption(optionText: string) {
  84 |     await this.hoverButton.hover();
  85 |     const option = this.hoverList.filter({ hasText: optionText });
  86 |     await option.click();
  87 |   }
  88 | }
  89 | 
```