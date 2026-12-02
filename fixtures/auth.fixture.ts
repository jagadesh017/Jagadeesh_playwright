import { test as base, Page } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { LoginPage } from '../pages/loginPage';
import { HomePage } from '../pages/homePage';
import { CartPage } from '../pages/cartPage';

async function ensureAuthState(
  browser: any,
  emailId: string | undefined,
  password: string | undefined,
  url: string,
  authFile: string
) {
  // If valid storageState already exists, skip logging in again
  if (fs.existsSync(authFile)) {
    const content = JSON.parse(fs.readFileSync(authFile, 'utf8'));
    if (content.origins?.length > 0 || content.cookies?.length > 0) {
      return;
    }
  }

  if (!emailId || !password) {
    throw new Error(`Missing credentials for profile matching: ${authFile}`);
  }

  // Ensure playwright/.auth directory exists (important for fresh CI runners)
  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(url, { waitUntil: 'domcontentloaded' });

  const emailInput = page.locator('#userEmail');
  const passwordInput = page.locator('#userPassword');

  if (await emailInput.isVisible()) {
    await emailInput.fill(emailId);
    await passwordInput.fill(password);
    await page.locator('#login').click();
    await page.waitForURL('**/dashboard/**', { timeout: 15000 }).catch(() => {});
  }

  await context.storageState({ path: authFile });
  await context.close();
}

export const test = base.extend<{
  superUser: Page;
  basicUser: Page;
  loginPage: LoginPage;
  homePage: HomePage;
  cartPage: CartPage;
}>({
  superUser: async ({ browser }, use) => {
    const authFile = 'playwright/.auth/user.json';
    await ensureAuthState(
      browser,
      process.env.USER_EMAIL, // Match the exact variable names in your .env.e2e
      process.env.USER_PASSWORD,
      process.env.BASE_URL || 'https://rahulshettyacademy.com',
      authFile
    );

    const context = await browser.newContext({ storageState: authFile });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  basicUser: async ({ browser }, use) => {
    const authFile = 'playwright/.auth/admin.json';
    await ensureAuthState(
      browser,
      process.env.ADMIN_EMAIL, // Match the exact variable names in your .env.e2e
      process.env.ADMIN_PASSWORD,
      process.env.BASE_URL || 'https://rahulshettyacademy.com',
      authFile
    );

    const context = await browser.newContext({ storageState: authFile });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

export { expect } from '@playwright/test';
