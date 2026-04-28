import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';

export interface CheckoutDetails {
  firstName: string;
  lastName: string;
  zipCode: string;
}

export class CheckoutPage extends BasePage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput  = page.locator('[data-test="firstName"]');
    this.lastNameInput   = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton  = page.locator('[data-test="continue"]');
    this.errorMessage    = page.locator('[data-test="error"]');
  }

  async waitForPage(): Promise<void> {
    await this.waitForURL('**/checkout-step-one.html');
    await expect(this.firstNameInput).toBeVisible();
    logger.info('Checkout step 1 ready');
  }

  async fillDetails(details: CheckoutDetails): Promise<void> {
    logger.info('Filling checkout details');
    await this.firstNameInput.fill(details.firstName);
    await this.lastNameInput.fill(details.lastName);
    await this.postalCodeInput.fill(details.zipCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
    logger.info('Clicked Continue');
  }

  async fillAndContinue(details: CheckoutDetails): Promise<void> {
    await this.fillDetails(details);
    await this.continue();
  }

  async assertValidationError(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }
}
