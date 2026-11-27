import { Page, Locator, expect } from '@playwright/test';

/**
 * BasePage - Core foundation for all POM classes.
 * Encapsulates common browser actions, wait utilities, and ad-blocking routing.
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Block intrusive third-party ad networks to ensure test determinism and speed.
   */
  async setupAdBlocker(): Promise<void> {
    await this.page.route('**/*', (route) => {
      const url = route.request().url();
      const adDomains = [
        'googlesyndication.com',
        'google-analytics.com',
        'doubleclick.net',
        'adservice.google.com',
        'adnxs.com',
        'pagead2.googlesyndication.com'
      ];
      if (adDomains.some((domain) => url.includes(domain))) {
        return route.abort();
      }
      return route.continue();
    });
  }

  /**
   * Navigate to a relative or absolute URL.
   */
  async navigateTo(path: string = '/'): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Safe click with scroll into view.
   */
  async safeClick(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
    await locator.click();
  }

  /**
   * Safe fill with scroll into view.
   */
  async safeFill(locator: Locator, text: string): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
    await locator.fill(text);
  }
}
