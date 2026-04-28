import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get usernameInput(): Locator {
    return this.page.locator('#user-name');
  }

  private get passwordInput(): Locator {
    return this.page.locator('#password');
  }

  private get loginButton(): Locator {
    return this.page.locator('#login-button');
  }

  private get errorMessage(): Locator {
    return this.page.locator('[data-test="error"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    await this.waitForPage();
  }

  async waitForPage(): Promise<void> {
    await expect(this.loginButton).toBeVisible();
    logger.info('Login page ready');
  }

  async login(username: string, password: string): Promise<void> {
    logger.info(`Logging in as: ${username}`);
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertLoginSuccess(): Promise<void> {
    await expect(this.errorMessage).not.toBeVisible();
    await this.page.waitForURL('**/inventory.html', { timeout: 10_000 });
    logger.info('Login successful');
  }

  async assertLoginError(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }
}
