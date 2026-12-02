import { test, expect } from '../fixtures/auth.fixture';
import { HomePage } from '../pages/homePage';

// ==========================================
// 1. UNAUTHENTICATED TESTS (Logged-Out State)
// ==========================================
test.describe('unauthenticated tests', () => {
    // Clear cookies for public page testing
    test.use({ storageState: { cookies: [], origins: [] } });

    test("test login page fn", async ({ loginPage }, testInfo) => {
        testInfo.annotations.push({
            type: 'Manual test cases',
            description: `
                S.No | Description | Expected Result
                1 | Navigate to login page | Login page should be displayed
                2 | Click on register link | Register page should be displayed
                3 | Click on forgot password link | Forgot password page should be displayed
            `
        });
        await loginPage.navigateToHomePage();
        await loginPage.printTitleOfThePage();
        await loginPage.clickRegisterLink();
        await loginPage.printTitleOfThePage();
    });
});

// ==========================================
// 2. AUTHENTICATED TESTS (Logged-In State)
// ==========================================
test.describe('authenticated tests', () => {
    test.use({ storageState: 'playwright/.auth/user.json' });

    test.only('search text in input field', async ({ superUser }, testInfo) => {
        testInfo.annotations.push({
            type: 'Manual test cases',
            description: `
                S.No | Description | Expected Result
                1 | Navigate to home page | Home page should be displayed
                2 | Search for text in input field | Search results should be displayed
            `
        });

        await superUser.goto("");
        await superUser.waitForLoadState('networkidle');
        await superUser.waitForTimeout(5000);
        const homePage = new HomePage(superUser);
        await homePage.searchForText('iphone 13 pro');
    });
});
