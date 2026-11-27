import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly navHome: Locator;
  readonly navProducts: Locator;
  readonly navCart: Locator;
  readonly navSignupLogin: Locator;
  readonly navContactUs: Locator;
  readonly navLogout: Locator;
  readonly navDeleteAccount: Locator;
  readonly loggedInUserText: Locator;
  readonly homeSlider: Locator;

  constructor(page: Page) {
    super(page);
    this.navHome = page.locator('header a[href="/"]');
    this.navProducts = page.locator('header a[href="/products"]');
    this.navCart = page.locator('header a[href="/view_cart"]');
    this.navSignupLogin = page.locator('header a[href="/login"]');
    this.navContactUs = page.locator('header a[href="/contact_us"]');
    this.navLogout = page.locator('header a[href="/logout"]');
    this.navDeleteAccount = page.locator('header a[href="/delete_account"]');
    this.loggedInUserText = page.locator('header li:has-text("Logged in as")');
    this.homeSlider = page.locator('#slider');
  }

  async open(): Promise<void> {
    await this.setupAdBlocker();
    await this.navigateTo('/');
  }

  async verifyHomePageLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(/Automation Exercise/i);
    await expect(this.homeSlider).toBeVisible();
  }

  async goToSignupLogin(): Promise<void> {
    await this.safeClick(this.navSignupLogin);
    await this.page.waitForLoadState('domcontentloaded');
    if (this.page.url().includes('#google_vignette')) {
      await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
    }
  }

  async goToProducts(): Promise<void> {
    await this.safeClick(this.navProducts);
    await this.page.waitForLoadState('domcontentloaded');
    if (this.page.url().includes('#google_vignette')) {
      await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
    }
  }

  async goToCart(): Promise<void> {
    await this.safeClick(this.navCart);
    await this.page.waitForLoadState('domcontentloaded');
    if (this.page.url().includes('#google_vignette')) {
      await this.page.goto('/view_cart', { waitUntil: 'domcontentloaded' });
    }
  }

  async goToContactUs(): Promise<void> {
    await this.safeClick(this.navContactUs);
    await this.page.waitForLoadState('domcontentloaded');
    if (this.page.url().includes('#google_vignette')) {
      await this.page.goto('/contact_us', { waitUntil: 'domcontentloaded' });
    }
  }

  async verifyUserIsLoggedIn(userName: string): Promise<void> {
    await expect(this.loggedInUserText).toBeVisible();
    await expect(this.loggedInUserText).toContainText(userName);
  }

  async clickLogout(): Promise<void> {
    await this.safeClick(this.navLogout);
  }

  async clickDeleteAccount(): Promise<void> {
    await this.safeClick(this.navDeleteAccount);
  }
}
