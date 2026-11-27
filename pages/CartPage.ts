import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartTable: Locator;
  readonly cartRows: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly checkoutModalRegisterLink: Locator;

  constructor(page: Page) {
    super(page);
    this.cartTable = page.locator('#cart_info_table');
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.locator('a:has-text("Proceed To Checkout")');
    this.checkoutModalRegisterLink = page.locator('#checkoutModal a[href="/login"]');
  }

  async verifyCartPageLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*view_cart.*/);
    await expect(this.cartTable).toBeVisible();
  }

  async getCartItemsCount(): Promise<number> {
    return await this.cartRows.count();
  }

  async verifyItemPresentInCart(descriptionSubstring: string): Promise<void> {
    await expect(this.cartTable).toContainText(descriptionSubstring);
  }

  async proceedToCheckout(): Promise<void> {
    await this.safeClick(this.proceedToCheckoutButton);
  }
}
