import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import usersData from '../test-data/users.json';

test.describe('End-to-End Automation Showcase Suite', () => {
  test('Complete E2E Customer Journey: Register, Search Products, Cart Review and Teardown', async ({ page }) => {
    test.setTimeout(90000);
    const homePage = new HomePage(page);
    const authPage = new AuthPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    const timestamp = Date.now();
    const dynamicName = `Sithum QA_${timestamp}`;
    const dynamicEmail = `sithum.qa_${timestamp}@example.com`;
    const password = 'TestSecurePassword#2026';

    // 1. Home Page Navigation
    await homePage.open();
    await homePage.verifyHomePageLoaded();

    // 2. Authentication: Dynamic User Registration
    await homePage.goToSignupLogin();
    await authPage.verifyAuthPageLoaded();
    await authPage.startSignup(dynamicName, dynamicEmail);
    await authPage.fillFullRegistrationForm({
      ...usersData.defaultUser,
      name: dynamicName,
      email: dynamicEmail,
      password: password,
      day: '15',
      month: '8',
      year: '2001',
    });
    await authPage.verifyAccountCreated();
    await authPage.clickContinue();
    await homePage.verifyUserIsLoggedIn(dynamicName);

    // 3. Products Catalog & Search
    await homePage.goToProducts();
    await productsPage.verifyAllProductsPageVisible();
    await productsPage.searchProduct('Top');
    await productsPage.verifySearchedProductsVisible();

    // 4. Product Details
    await productsPage.viewFirstProductDetails();
    await productsPage.verifyProductDetailsAreVisible();

    // 5. Add to Cart & Cart Page Verification
    await homePage.goToProducts();
    await productsPage.addFirstProductToCart();
    await productsPage.clickViewCartInModal();
    await cartPage.verifyCartPageLoaded();
    const count = await cartPage.getCartItemsCount();
    expect(count).toBeGreaterThanOrEqual(1);

    // 6. Account Teardown (Delete Account)
    await homePage.clickDeleteAccount();
    await authPage.verifyAccountDeleted();
    await authPage.clickContinue();
  });
});
