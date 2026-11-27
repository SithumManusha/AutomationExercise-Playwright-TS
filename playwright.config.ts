import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Test Configuration for AutomationExercise Suite
 * Optimized for resilience against third-party ad network interruptions.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: false, // Run specs serially for predictable e-commerce session states
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: 1,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list']
  ],
  timeout: 90000,
  expect: {
    timeout: 20000,
  },
  use: {
    baseURL: 'https://automationexercise.com',
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    screenshot: 'only-on-failure',
    video: {
      mode: 'on',
      size: { width: 1280, height: 720 },
    },
    trace: 'retain-on-failure',
    actionTimeout: 20000,
    navigationTimeout: 45000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
