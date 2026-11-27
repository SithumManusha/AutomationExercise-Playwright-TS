import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export interface AccountDetails {
  title?: string;
  name: string;
  email: string;
  password: string;
  day?: string;
  month?: string;
  year?: string;
  firstName: string;
  lastName: string;
  company?: string;
  address: string;
  address2?: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export class AuthPage extends BasePage {
  // Signup initial form
  readonly signupHeading: Locator;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;

  // Login form
  readonly loginHeading: Locator;
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly loginErrorMessage: Locator;

  // Detailed Registration Form (/signup)
  readonly titleMrRadio: Locator;
  readonly titleMrsRadio: Locator;
  readonly passwordInput: Locator;
  readonly daysSelect: Locator;
  readonly monthsSelect: Locator;
  readonly yearsSelect: Locator;
  readonly newsletterCheckbox: Locator;
  readonly specialOffersCheckbox: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly companyInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly countrySelect: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;
  readonly createAccountButton: Locator;

  // Confirmation Headings & Continue
  readonly accountCreatedHeader: Locator;
  readonly accountDeletedHeader: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.signupHeading = page.locator('.signup-form h2');
    this.signupNameInput = page.locator('input[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');

    this.loginHeading = page.locator('.login-form h2');
    this.loginEmailInput = page.locator('input[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.loginErrorMessage = page.locator('.login-form p[style*="color: red"]');

    this.titleMrRadio = page.locator('#id_gender1');
    this.titleMrsRadio = page.locator('#id_gender2');
    this.passwordInput = page.locator('input[data-qa="password"]');
    this.daysSelect = page.locator('select[data-qa="days"]');
    this.monthsSelect = page.locator('select[data-qa="months"]');
    this.yearsSelect = page.locator('select[data-qa="years"]');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.specialOffersCheckbox = page.locator('#optin');
    this.firstNameInput = page.locator('input[data-qa="first_name"]');
    this.lastNameInput = page.locator('input[data-qa="last_name"]');
    this.companyInput = page.locator('input[data-qa="company"]');
    this.address1Input = page.locator('input[data-qa="address"]');
    this.address2Input = page.locator('input[data-qa="address2"]');
    this.countrySelect = page.locator('select[data-qa="country"]');
    this.stateInput = page.locator('input[data-qa="state"]');
    this.cityInput = page.locator('input[data-qa="city"]');
    this.zipcodeInput = page.locator('input[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('input[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('button[data-qa="create-account"]');

    this.accountCreatedHeader = page.locator('h2[data-qa="account-created"]');
    this.accountDeletedHeader = page.locator('h2[data-qa="account-deleted"]');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
  }

  async verifyAuthPageLoaded(): Promise<void> {
    await expect(this.signupHeading).toBeVisible();
    await expect(this.loginHeading).toBeVisible();
  }

  async startSignup(name: string, email: string): Promise<void> {
    await this.safeFill(this.signupNameInput, name);
    await this.safeFill(this.signupEmailInput, email);
    await this.safeClick(this.signupButton);
  }

  async fillFullRegistrationForm(data: AccountDetails): Promise<void> {
    if (data.title === 'Mrs') {
      await this.titleMrsRadio.check();
    } else {
      await this.titleMrRadio.check();
    }

    await this.safeFill(this.passwordInput, data.password);
    if (data.day) await this.daysSelect.selectOption(data.day);
    if (data.month) await this.monthsSelect.selectOption(data.month);
    if (data.year) await this.yearsSelect.selectOption(data.year);

    await this.newsletterCheckbox.check();
    await this.specialOffersCheckbox.check();

    await this.safeFill(this.firstNameInput, data.firstName);
    await this.safeFill(this.lastNameInput, data.lastName);
    if (data.company) await this.safeFill(this.companyInput, data.company);
    await this.safeFill(this.address1Input, data.address);
    if (data.address2) await this.safeFill(this.address2Input, data.address2);
    await this.countrySelect.selectOption(data.country);
    await this.safeFill(this.stateInput, data.state);
    await this.safeFill(this.cityInput, data.city);
    await this.safeFill(this.zipcodeInput, data.zipcode);
    await this.safeFill(this.mobileNumberInput, data.mobileNumber);

    await this.safeClick(this.createAccountButton);
  }

  async verifyAccountCreated(): Promise<void> {
    await expect(this.accountCreatedHeader).toBeVisible();
    await expect(this.accountCreatedHeader).toContainText(/account created!/i);
  }

  async clickContinue(): Promise<void> {
    await this.safeClick(this.continueButton);
  }

  async login(email: string, password: string): Promise<void> {
    await this.safeFill(this.loginEmailInput, email);
    await this.safeFill(this.loginPasswordInput, password);
    await this.safeClick(this.loginButton);
  }

  async verifyLoginErrorMessage(expectedSubstring: string = 'incorrect'): Promise<void> {
    await expect(this.loginErrorMessage).toBeVisible();
    await expect(this.loginErrorMessage).toContainText(expectedSubstring);
  }

  async verifyAccountDeleted(): Promise<void> {
    await expect(this.accountDeletedHeader).toBeVisible();
    await expect(this.accountDeletedHeader).toContainText(/account deleted!/i);
  }
}
