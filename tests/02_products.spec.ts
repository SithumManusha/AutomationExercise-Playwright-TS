import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Product Catalog & Search Suite', () => {
  let homePage: HomePage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);
    await homePage.open();
    await homePage.verifyHomePageLoaded();
  });

  test('Test Case 8: Verify All Products and Product Detail Page', async () => {
    await homePage.goToProducts();
    await productsPage.verifyAllProductsPageVisible();

    // Navigate to first product details
    await productsPage.viewFirstProductDetails();
    await productsPage.verifyProductDetailsAreVisible();
  });

  test('Test Case 9: Search Product and Verify Results', async () => {
    const searchKeyword = 'Top';
    await homePage.goToProducts();
    await productsPage.verifyAllProductsPageVisible();

    // Search for product
    await productsPage.searchProduct(searchKeyword);
    await productsPage.verifySearchedProductsVisible();
  });
});
