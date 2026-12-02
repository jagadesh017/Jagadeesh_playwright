import { test, expect } from '../fixtures/auth.fixture';

// ==========================================
// 1. UNAUTHENTICATED TESTS (Logged-Out State)
// ==========================================
test.describe('unauthenticated tests', () => {
    // Clear cookies for public page testing
    test.use({ storageState: { cookies: [], origins: [] } });

    test("test login page fn", async ({ loginPage }) => {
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

    test('search text in input field', async ({ loginPage, homePage }) => {
        await loginPage.navigateToHomePage();
        const links = await homePage.getNavigationLinksText();
        console.log("links are :" + links);
    });
});
