import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';
import usersData from '../test-data/users.json';

test.describe('Authentication & User Management Suite', () => {
  let homePage: HomePage;
  let authPage: AuthPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    authPage = new AuthPage(page);
    await homePage.open();
    await homePage.verifyHomePageLoaded();
  });

  test('Test Case 1: Register User and Delete Account Flow (E2E)', async () => {
    const timestamp = Date.now();
    const dynamicName = `Sithum QA_${timestamp}`;
    const dynamicEmail = `sithum.qa_${timestamp}@example.com`;
    const password = 'TestSecurePassword#2026';

    // 1. Navigate to Signup / Login
    await homePage.goToSignupLogin();
    await authPage.verifyAuthPageLoaded();

    // 2. Start Signup with dynamic credentials
    await authPage.startSignup(dynamicName, dynamicEmail);

    // 3. Fill detailed registration form
    await authPage.fillFullRegistrationForm({
      ...usersData.defaultUser,
      name: dynamicName,
      email: dynamicEmail,
      password: password,
      day: '15',
      month: '8',
      year: '2001',
    });

    // 4. Verify Account Created
    await authPage.verifyAccountCreated();
    await authPage.clickContinue();

    // 5. Verify User is logged in as username
    await homePage.verifyUserIsLoggedIn(dynamicName);

    // 6. Delete Account & Verify
    await homePage.clickDeleteAccount();
    await authPage.verifyAccountDeleted();
    await authPage.clickContinue();
  });

  test('Test Case 2: Login with Incorrect Email and Password (Negative Test)', async () => {
    await homePage.goToSignupLogin();
    await authPage.verifyAuthPageLoaded();

    // Attempt login with invalid credentials
    await authPage.login(
      usersData.invalidCredentials.email,
      usersData.invalidCredentials.password
    );

    // Assert error message
    await authPage.verifyLoginErrorMessage('incorrect');
  });
});
