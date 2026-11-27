import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ContactUsPage } from '../pages/ContactUsPage';

test.describe('Contact Us Form Suite', () => {
  let homePage: HomePage;
  let contactPage: ContactUsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    contactPage = new ContactUsPage(page);
    await homePage.open();
    await homePage.verifyHomePageLoaded();
  });

  test('Test Case 6: Submit Contact Us Form and Alert Handling', async () => {
    await homePage.goToContactUs();
    await contactPage.verifyContactUsPageLoaded();

    // Fill contact form
    await contactPage.fillForm(
      'Sithum Manusha',
      'sithum.manusha.qa@gmail.com',
      'Automation Testing Inquiry',
      'This is an automated test verifying form submission and dialog handling.'
    );

    // Submit and accept browser dialog
    await contactPage.submitAndAcceptDialog();

    // Verify success alert
    await contactPage.verifySuccessMessage();
  });
});
