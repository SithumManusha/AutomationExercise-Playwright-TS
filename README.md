# AutomationExercise QA Framework (Playwright + TypeScript)

[![Playwright Tests CI](https://github.com/SithumManusha/AutomationExercise-Playwright-TS/actions/workflows/playwright.yml/badge.svg)](https://github.com/SithumManusha/AutomationExercise-Playwright-TS/actions)
[![Playwright](https://img.shields.io/badge/Playwright-v1.53-2EAD33?logo=playwright)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-v5.0+-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Architecture](https://img.shields.io/badge/Pattern-Page%20Object%20Model%20(POM)-orange)](#architecture)

<p align="center">
  <img src="./playwright_demo_thumbnail.png" alt="Playwright E2E Test Execution Demo" width="850" style="border-radius: 8px; box-shadow: 0 4px 16px rgba(0,0,0,0.2);" />
</p>

A comprehensive, industry-standard automated testing suite for [AutomationExercise.com](https://automationexercise.com) developed using **Playwright**, **TypeScript**, and the **Page Object Model (POM)** pattern.

Designed and implemented by **Sithum Manusha** (B.Sc. (Hons) in Information Technology & Management Undergraduate, University of Moratuwa).

---

## 🌟 Key Features

- **Page Object Model (POM):** Clean separation of concerns between UI locators, page interactions, and test assertions.
- **Dynamic Test Data:** Dynamic user registration with unique timestamp-based identifiers to prevent collisions.
- **Third-Party Ad Network Filtering:** Custom network routing intercepts and blocks intrusive Google Vignette and ad scripts, ensuring 100% deterministic test execution.
- **Robust Assertions & Auto-Waiting:** Eliminates flaky tests using Playwright's native event-driven waiting mechanisms.
- **Rich HTML Reporting:** Automatically generates detailed execution reports, failure screenshots, video recordings, and traces.
- **CI/CD Integration:** Automated GitHub Actions workflow running on every push/PR.

---

## 🏗️ Architecture

```
AutomationExercise-Playwright-TS/
├── .github/workflows/playwright.yml   # Continuous Integration Pipeline
├── pages/                            # Page Object Model Layer
│   ├── BasePage.ts                   # Core utilities & ad-blocking network routing
│   ├── HomePage.ts                   # Header navigation & user session state
│   ├── AuthPage.ts                   # Registration, login (valid/invalid) & deletion
│   ├── ProductsPage.ts               # Search, catalog filtering & product details
│   ├── CartPage.ts                   # Cart validation & checkout review
│   └── ContactUsPage.ts              # File upload & browser dialog handling
├── test-data/
│   └── users.json                    # Mock test fixtures & test credentials
├── tests/
│   ├── 01_auth.spec.ts               # User lifecycle (Register -> Verify -> Delete) & Negative login
│   ├── 02_products.spec.ts           # Product catalog verification & search validation
│   ├── 03_cart_checkout.spec.ts      # E2E Add to cart and cart review
│   ├── 04_contact_us.spec.ts         # Contact form submission with attachment & alert handling
│   └── 05_api.spec.ts                # REST API automated testing (GET, POST, Schema & Negative validations)
├── playwright.config.ts              # Playwright global configuration
├── package.json                      # Dependencies and npm test scripts
├── tsconfig.json                     # TypeScript compiler configuration
└── README.md                         # Documentation
```

---

## 🧪 Test Suites Covered

| Suite | Test Case | Description |
|---|---|---|
| **01_auth** | Test Case 1 | Register User with full profile details, verify session, and delete account (E2E) |
| **01_auth** | Test Case 2 | Negative Login with invalid credentials; assert error banner visibility |
| **02_products** | Test Case 8 | Verify All Products page loads and product detail information (Price, Availability, Brand) |
| **02_products** | Test Case 9 | Search products by keyword and assert dynamic search results |
| **03_cart_checkout** | Test Case 12 | Add product from catalog to cart and verify cart contents |
| **04_contact_us** | Test Case 6 | Submit contact form, handle JavaScript confirmation dialog, and verify success banner |
| **05_api** | API 1 | GET `/api/productsList` - Assert 200 OK & validate product JSON schema |
| **05_api** | API 2 | POST `/api/productsList` - Assert 405 Method Not Supported (Negative test) |
| **05_api** | API 3 | GET `/api/brandsList` - Assert 200 OK & validate brands collection |
| **05_api** | API 4 | POST `/api/searchProduct` - Form data search assertion by keyword |
| **05_api** | API 5 | POST `/api/verifyLogin` - Assert 400 Bad Request on missing parameters |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation
```bash
# Clone the repository
git clone https://github.com/SithumManusha/AutomationExercise-Playwright-TS.git
cd AutomationExercise-Playwright-TS

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium
```

---

## 💻 Running Tests

```bash
# Run all tests headlessly
npm test

# Run tests in headed mode (visible browser)
npm run test:headed

# Open interactive Playwright UI mode
npm run test:ui

# Debug tests step-by-step
npm run test:debug

# View HTML Test Report
npm run report
```

---

## 📊 Continuous Integration (GitHub Actions)

This repository includes a pre-configured CI pipeline (`.github/workflows/playwright.yml`) that executes on every push to `main`/`master` and on pull requests. Test artifacts (HTML reports and traces) are retained for 14 days upon workflow completion.
