import { Page, expect } from '@playwright/test';
import * as fs from 'fs';

// Reusable login function
export async function performLogin(page: Page, emailId: string, password: string, url: string, authFile: string) {
    if (!emailId || !password) {
        throw new Error(`Missing credentials for target profile matching: ${authFile}`);
    }

    // Reuse existing session cookies if they exist to skip physical form entries
    if (fs.existsSync(authFile)) {
        const existingState = JSON.parse(fs.readFileSync(authFile, 'utf8'));
        if (Array.isArray(existingState.cookies) && existingState.cookies.length) {
            await page.context().addCookies(existingState.cookies);
        }
    }

    await page.goto(url, { waitUntil: 'domcontentloaded' });

    const emailInput = page.locator("#userEmail");
    const passwordInput = page.locator("#userPassword");

    // Check if we are already logged in via context cookies
    if (await emailInput.isVisible()) {
        await emailInput.fill(emailId);
        await passwordInput.fill(password);
        await page.locator("#login").click();
        await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    }

    // Save state out to file
    await page.context().storageState({ path: authFile });
}
