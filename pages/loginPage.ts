import { Page, Locator } from '@playwright/test';

export class LoginPage {
   readonly page: Page;
   readonly forgotLink: Locator;
   readonly register: Locator;

   constructor(page: Page) {
       this.page = page;
       this.forgotLink = page.locator("a.forgot-password-link").first();
       this.register = page.locator("a.btn1");
   }

   async navigateToHomePage() {
       await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login", { waitUntil: 'domcontentloaded' });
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