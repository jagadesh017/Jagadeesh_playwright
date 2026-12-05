import { Page, Locator } from '@playwright/test';

export class LoginPage {
   readonly page: Page;
   readonly forgotLink: Locator;
   readonly register: Locator;

   constructor(page: Page) {
       this.page = page;
       this.forgotLink = page.locator("a.forgot-password-link").first();
       this.register = page.getByText('Register').first();

   }

   async navigateToHomePage() {
       await this.page.goto(process.env.BASE_URL!, { waitUntil: 'domcontentloaded' });
   }

   async printTitleOfThePage() {
       return await this.page.title();
   }

   async clickRegisterLink() {
       await this.register.click()
   }

   async clickForgotLink(){
       await this.forgotLink.click();
   }
}