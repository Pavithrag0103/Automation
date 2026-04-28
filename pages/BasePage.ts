import { Page, Locator, expect } from '@playwright/test';
import { logger } from '../utils/logger';

export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  abstract waitForPage(): Promise<void>;

  protected async waitForURL(pattern: string, timeout = 15_000): Promise<void> {
    await this.page.waitForURL(pattern, { timeout });
    logger.info(`Navigated to: ${this.page.url()}`);
  }

  protected async assertVisible(locator: Locator, description = ''): Promise<void> {
    await expect(locator, description).toBeVisible();
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
    );
    await this.page.waitForTimeout(500);
    logger.info('Scrolled to bottom of page');
  }
}
