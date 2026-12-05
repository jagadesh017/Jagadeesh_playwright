import { test as base, Page } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { LoginPage } from '../pages/loginPage';
import { HomePage } from '../pages/homePage';
import { CartPage } from '../pages/cartPage';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(__dirname, '../../.env.e2e') });
async function ensureAuthState(
  browser: any,
  emailId: string | undefined,
  password: string | undefined,
  url: string | undefined,
  authFile: string
) {
  if (!url) {
    throw new Error('Missing BASE_URL in .env.e2e');
  }

  // 1. Validate that authFile actually contains the Angular JWT token
  if (fs.existsSync(authFile)) {
    const content = JSON.parse(fs.readFileSync(authFile, 'utf8'));
    const hasToken = content.origins?.some((origin: any) =>
      origin.localStorage?.some((item: any) => item.name === 'token' && item.value)
    );
    if (hasToken) {
      return;
    }
  }

  if (!emailId || !password) {
    throw new Error(`Missing credentials for profile matching: ${authFile}`);
  }

  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  const context = await browser.newContext({ storageState: undefined });
  const page = await context.newPage();

  // Ensure login setup hits the login route even if BASE_URL points to /client/
  const loginUrl = url.includes('#/auth/login')
    ? url
    : `${url.replace(/\/$/, '')}/#/auth/login`;

  await page.goto(loginUrl, { waitUntil: 'networkidle' });

  await page.locator('#userEmail').fill(emailId);
  await page.locator('#userPassword').fill(password);
  await page.locator('#login').click();

  // 2. Wait for dashboard URL AND confirm token is saved in localStorage
  await page.waitForURL('**/dashboard/**', { timeout: 15000 });
  await page.waitForFunction(() => Boolean(localStorage.getItem('token')));

  await context.storageState({ path: authFile });
  await context.close();
}

export const test = base.extend<{
  superUser: Page;
  basicUser: Page;
  loginPage: LoginPage;
  homePage: HomePage;
  cartPage: CartPage;
  practicePage: PracticePage;
}>({
  superUser: async ({ browser, baseURL }, use) => {
    const authFile = 'playwright/.auth/user.json';
    await ensureAuthState(
      browser,
      process.env.EMAIL_ID,
      process.env.PASSWORD,
      process.env.BASE_URL || baseURL,
      authFile
    );

    const context = await browser.newContext({ storageState: authFile });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  basicUser: async ({ browser, baseURL }, use) => {
    const authFile = 'playwright/.auth/admin.json';
    await ensureAuthState(
      browser,
      process.env.BASIC_EMAIL_ID || process.env.EMAIL_ID,
      process.env.BASIC_PASSWORD || process.env.PASSWORD,
      process.env.BASE_URL || baseURL,
      authFile
    );

    // Load the saved authFile instead of clearing it
    const context = await browser.newContext({ storageState: authFile });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  // Reuse superUser so Playwright does not open a second blank browser window
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  homePage: async ({ superUser }, use) => {
    await use(new HomePage(superUser));
  },

  cartPage: async ({ superUser }, use) => {
    await use(new CartPage(superUser));
  },
  practicePage: async ({ superUser }, use) => {
    await use(new PracticePage(superUser));
  },
});

export { expect } from '@playwright/test';
