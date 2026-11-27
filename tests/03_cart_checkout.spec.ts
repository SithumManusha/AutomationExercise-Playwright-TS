import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test.describe('Shopping Cart & Checkout Suite', () => {
  let homePage: HomePage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    await homePage.open();
    await homePage.verifyHomePageLoaded();
  });

  test('Test Case 12: Add Product to Cart and Verify in Cart Page', async () => {
    await homePage.goToProducts();
    await productsPage.verifyAllProductsPageVisible();

    // Add first product to cart
    await productsPage.addFirstProductToCart();
    await productsPage.clickViewCartInModal();

    // Verify item is present in cart
    await cartPage.verifyCartPageLoaded();
    const count = await cartPage.getCartItemsCount();
    expect(count).toBeGreaterThanOrEqual(1);
  });
});
