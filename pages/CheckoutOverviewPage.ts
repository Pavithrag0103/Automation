import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';

export class CheckoutOverviewPage extends BasePage {
  private readonly finishButton: Locator;
  private readonly summaryItems: Locator;
  private readonly totalLabel: Locator;

  constructor(page: Page) {
    super(page);
    this.finishButton = page.locator('[data-test="finish"]');
    this.summaryItems = page.locator('.cart_item');
    this.totalLabel   = page.locator('.summary_total_label');
  }

  async waitForPage(): Promise<void> {
    await this.waitForURL('**/checkout-step-two.html');
    await expect(this.finishButton).toBeVisible();
    logger.info('Checkout overview page ready');
  }

  async assertItemCount(expected: number): Promise<void> {
    await expect(this.summaryItems).toHaveCount(expected);
  }

  async getTotal(): Promise<string> {
    return (await this.totalLabel.textContent())?.trim() ?? '';
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
    logger.info('Clicked Finish');
  }
}
