import { test, expect } from '../fixtures/auth.fixture';

test.describe('authenticated tests', () => {
    test.use({ storageState: 'playwright/.auth/user.json' });

    test('cart validations', async ({ loginPage, homePage, cartPage }) => {
        await loginPage.navigateToHomePage();
        const links = await homePage.getNavigationLinksText();
        console.log("links are :" + links);
        await homePage.clickOnDeviceAddToCart();
        await homePage.clickOnCartIcon();
        await cartPage.verifyAddedDeviceInCart();
    });
});