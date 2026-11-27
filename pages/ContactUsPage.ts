import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ContactUsPage extends BasePage {
  readonly contactHeading: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageTextarea: Locator;
  readonly uploadFileInput: Locator;
  readonly submitButton: Locator;
  readonly successAlert: Locator;
  readonly homeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.contactHeading = page.locator('.contact-form h2:has-text("GET IN TOUCH")');
    this.nameInput = page.locator('input[data-qa="name"]');
    this.emailInput = page.locator('input[data-qa="email"]');
    this.subjectInput = page.locator('input[data-qa="subject"]');
    this.messageTextarea = page.locator('textarea[data-qa="message"]');
    this.uploadFileInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('input[data-qa="submit-button"]');
    this.successAlert = page.locator('.status.alert.alert-success');
    this.homeButton = page.locator('a.btn.btn-success:has-text("Home")');
  }

  async verifyContactUsPageLoaded(): Promise<void> {
    await expect(this.contactHeading).toBeVisible();
  }

  async fillForm(name: string, email: string, subject: string, message: string, filePath?: string): Promise<void> {
    await this.safeFill(this.nameInput, name);
    await this.safeFill(this.emailInput, email);
    await this.safeFill(this.subjectInput, subject);
    await this.safeFill(this.messageTextarea, message);

    if (filePath) {
      await this.uploadFileInput.setInputFiles(filePath);
    }
  }

  async submitAndAcceptDialog(): Promise<void> {
    this.page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
    await this.submitButton.click();
    await this.page.waitForTimeout(3000);
  }

  async verifySuccessMessage(): Promise<void> {
    await expect(this.successAlert).toBeVisible({ timeout: 15000 });
    await expect(this.successAlert).toContainText(/Success! Your details have been submitted successfully/i);
  }
}
