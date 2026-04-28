# SauceDemo Playwright Automation Framework

Enterprise-grade Playwright + TypeScript framework for https://www.saucedemo.com

## Setup (3 steps)

```bash
# 1. Install dependencies
npm install

# 2. Install browsers
npx playwright install

# 3. Run tests
npx playwright test
```

## Run specific tests

```bash
# Chromium only (fastest)
npx playwright test --project=chromium

# Smoke tests only
npx playwright test --grep @smoke --project=chromium

# Headed mode (see the browser)
npm run test:headed

# Debug mode (step through)
npm run test:debug

# View HTML report
npm run report
```

## Folder structure

```
├── pages/               # Page Object Model classes
│   ├── BasePage.ts      # Abstract base — shared utilities
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── CheckoutOverviewPage.ts
│   └── ConfirmationPage.ts
├── fixtures/
│   └── index.ts         # Custom test fixtures — replaces manual page object setup
├── tests/
│   └── cart.spec.ts     # All test cases
├── test-data/
│   ├── users.data.ts    # User credentials
│   └── checkout.data.ts # Checkout form data
├── utils/
│   └── logger.ts        # Structured logger
├── playwright.config.ts
├── tsconfig.json
└── package.json
```
