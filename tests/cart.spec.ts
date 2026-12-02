import { test, expect } from '../fixtures/auth.fixture';
import { HomePage } from '../pages/homePage';
import { CartPage } from '../pages/cartPage';

test.describe('authenticated tests', () => {
    test.use({ storageState: 'playwright/.auth/user.json' });

    test('cart validations', async ({ loginPage, homePage, cartPage },testInfo) => {
        testInfo.annotations.push({ type: 'Manual test cases', description: `

            S.No | Description | Expected Result
            1 | Navigate to home page | Home page should be displayed
            2 | Add device to cart | Device should be added to cart
            3 | Click on cart icon | Cart page should be displayed
        `
            })
        await loginPage.navigateToHomePage();
        const links = await homePage.getNavigationLinksText();
        console.log("links are :" + links);
        await homePage.clickOnDeviceAddToCart();
        await homePage.clickOnCartIcon();
        await cartPage.verifyAddedDeviceInCart();
    });

test.only('added product to cart and validate same product in cart', async ({ superUser},testInfo) => {
        testInfo.annotations.push({ type: 'Manual test cases', description: `

            S.No | Description | Expected Result
            1 | Navigate to home page | Home page should be displayed
            2 | Add Zara coat 3 to cart | Product should be added to cart
            3 | Click on cart icon | Cart page should be displayed
            4 | Validate the product in cart | Product should be same as added product
        `
            })
        await superUser.goto("");
        const homePage = new HomePage(superUser);
        await homePage.clickProductByName("ZARA COAT 3");
        await homePage.clickOnDeviceAddToCart();
        await homePage.clickOnCartIcon();
        const cartPage = new CartPage(superUser);
        await cartPage.verifyAddedDeviceInCart();

    });
});