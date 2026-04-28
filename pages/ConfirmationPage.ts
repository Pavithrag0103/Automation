import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';

export class ConfirmationPage extends BasePage {
  private readonly confirmationHeader: Locator;
  private readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.confirmationHeader = page.locator('.complete-header');
    this.backHomeButton     = page.locator('[data-test="back-to-products"]');
  }

  async waitForPage(): Promise<void> {
    await this.waitForURL('**/checkout-complete.html');
    await expect(this.confirmationHeader).toBeVisible();
    logger.info('Confirmation page ready');
  }

  async assertOrderSuccess(): Promise<void> {
    await expect(this.confirmationHeader).toHaveText('Thank you for your order!');
    logger.info('Order confirmed successfully');
  }

  async backToProducts(): Promise<void> {
    await this.backHomeButton.click();
  }
}
