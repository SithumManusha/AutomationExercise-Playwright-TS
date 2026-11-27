import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly allProductsTitle: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsTitle: Locator;
  readonly productCards: Locator;
  readonly firstProductViewButton: Locator;

  // Product detail locators
  readonly productDetailName: Locator;
  readonly productDetailCategory: Locator;
  readonly productDetailPrice: Locator;
  readonly productDetailAvailability: Locator;
  readonly productDetailCondition: Locator;
  readonly productDetailBrand: Locator;

  // Add to cart & modal
  readonly addToCartFirstProductButton: Locator;
  readonly cartModal: Locator;
  readonly modalViewCartLink: Locator;
  readonly modalContinueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.allProductsTitle = page.locator('.features_items h2.title:has-text("ALL PRODUCTS")');
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsTitle = page.locator('.features_items h2.title:has-text("SEARCHED PRODUCTS")');
    this.productCards = page.locator('.features_items .col-sm-4');
    this.firstProductViewButton = page.locator('a[href^="/product_details/"]').first();

    this.productDetailName = page.locator('.product-information h2');
    this.productDetailCategory = page.locator('.product-information p:has-text("Category:")');
    this.productDetailPrice = page.locator('.product-information span span');
    this.productDetailAvailability = page.locator('.product-information p:has-text("Availability:")');
    this.productDetailCondition = page.locator('.product-information p:has-text("Condition:")');
    this.productDetailBrand = page.locator('.product-information p:has-text("Brand:")');

    this.addToCartFirstProductButton = page.locator('.features_items .col-sm-4 a.add-to-cart').first();
    this.cartModal = page.locator('#cartModal');
    this.modalViewCartLink = page.locator('#cartModal a[href="/view_cart"]');
    this.modalContinueShoppingButton = page.locator('#cartModal button:has-text("Continue Shopping")');
  }

  async verifyAllProductsPageVisible(): Promise<void> {
    await expect(this.allProductsTitle).toBeVisible();
    await expect(this.productCards.first()).toBeVisible();
  }

  async searchProduct(keyword: string): Promise<void> {
    await this.safeFill(this.searchInput, keyword);
    await this.safeClick(this.searchButton);
  }

  async verifySearchedProductsVisible(): Promise<void> {
    await expect(this.searchedProductsTitle).toBeVisible();
    const count = await this.productCards.count();
    expect(count).toBeGreaterThan(0);
  }

  async viewFirstProductDetails(): Promise<void> {
    await this.safeClick(this.firstProductViewButton);
  }

  async verifyProductDetailsAreVisible(): Promise<void> {
    await expect(this.productDetailName).toBeVisible();
    await expect(this.productDetailCategory).toBeVisible();
    await expect(this.productDetailPrice).toBeVisible();
    await expect(this.productDetailAvailability).toBeVisible();
    await expect(this.productDetailCondition).toBeVisible();
    await expect(this.productDetailBrand).toBeVisible();
  }

  async addFirstProductToCart(): Promise<void> {
    await this.productCards.first().scrollIntoViewIfNeeded();
    await this.productCards.first().hover();
    await this.page.locator('.features_items a.add-to-cart').first().click({ force: true });
    await expect(this.cartModal).toBeVisible({ timeout: 15000 });
  }

  async clickViewCartInModal(): Promise<void> {
    await this.safeClick(this.modalViewCartLink);
  }

  async clickContinueShopping(): Promise<void> {
    await this.safeClick(this.modalContinueShoppingButton);
  }
}
