import { test, expect } from '../fixtures';
import { validCheckoutData, invalidCheckoutData } from '../test-data/checkout.data';

// ─── Happy Path: Full E2E Order Flow ─────────────────────────────────────────
test.describe('Checkout flow - happy path', () => {

  test('should complete a full order with all products @smoke @checkout @regression',
    async ({ authenticatedPage }) => {
      const { inventoryPage, cartPage, checkoutPage, checkoutOverviewPage, confirmationPage } =
        authenticatedPage;

      // Add all items to cart
      await inventoryPage.waitForPage();
      const addedProducts = await inventoryPage.addAllItemsToCart();
      await inventoryPage.assertCartCount(addedProducts.length);

      // Verify cart contents
      await inventoryPage.goToCart();
      await cartPage.waitForPage();
      await cartPage.assertItemCount(addedProducts.length);
      await cartPage.assertContainsItems(addedProducts.map(p => p.name));
      await cartPage.scrollThroughItems();

      // Fill checkout details
      await cartPage.proceedToCheckout();
      await checkoutPage.waitForPage();
      await checkoutPage.fillAndContinue(validCheckoutData.details);

      // Verify order summary and finish
      await checkoutOverviewPage.waitForPage();
      await checkoutOverviewPage.assertItemCount(addedProducts.length);
      await checkoutOverviewPage.scrollToBottom();
      await checkoutOverviewPage.finish();

      // Assert confirmation
      await confirmationPage.waitForPage();
      await confirmationPage.assertOrderSuccess();
    }
  );

  test('should add a single item and complete checkout @regression @checkout',
    async ({ authenticatedPage }) => {
      const { inventoryPage, cartPage, checkoutPage, checkoutOverviewPage, confirmationPage } =
        authenticatedPage;

      await inventoryPage.waitForPage();
      await inventoryPage.addItemByName('Sauce Labs Backpack');
      await inventoryPage.assertCartCount(1);

      await inventoryPage.goToCart();
      await cartPage.waitForPage();
      await cartPage.assertItemCount(1);

      await cartPage.proceedToCheckout();
      await checkoutPage.waitForPage();
      await checkoutPage.fillAndContinue(validCheckoutData.details);

      await checkoutOverviewPage.waitForPage();
      await checkoutOverviewPage.finish();

      await confirmationPage.waitForPage();
      await confirmationPage.assertOrderSuccess();
    }
  );
});

// ─── Negative Path: Form Validation ──────────────────────────────────────────
test.describe('Checkout form - validation', () => {

  for (const dataset of invalidCheckoutData) {
    test(`should show error for: ${dataset.label} @regression`,
      async ({ authenticatedPage }) => {
        const { inventoryPage, cartPage, checkoutPage } = authenticatedPage;

        await inventoryPage.waitForPage();
        await inventoryPage.addItemByName('Sauce Labs Backpack');
        await inventoryPage.goToCart();
        await cartPage.waitForPage();
        await cartPage.proceedToCheckout();
        await checkoutPage.waitForPage();

        await checkoutPage.fillDetails(dataset.details);
        await checkoutPage.continue();
        await checkoutPage.assertValidationError('Error');
      }
    );
  }
});

// ─── Auth Tests ───────────────────────────────────────────────────────────────
test.describe('Login - authentication', () => {

  test('should reject locked out user @smoke @auth',
    async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login('locked_out_user', 'secret_sauce');
      await loginPage.assertLoginError('Epic sadface: Sorry, this user has been locked out');
    }
  );

  test('should reject invalid credentials @regression @auth',
    async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login('wrong_user', 'wrong_pass');
      await loginPage.assertLoginError('Epic sadface: Username and password do not match');
    }
  );
});
