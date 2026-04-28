import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';

export interface CartItem {
  name: string;
  price: string;
  quantity: string;
}

export class CartPage extends BasePage {
  private readonly cartItems: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems      = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async waitForPage(): Promise<void> {
    await this.waitForURL('**/cart.html');
    logger.info('Cart page ready');
  }

  async getCartItems(): Promise<CartItem[]> {
    const count = await this.cartItems.count();
    const items: CartItem[] = [];

    for (let i = 0; i < count; i++) {
      const item = this.cartItems.nth(i);
      items.push({
        name:     (await item.locator('.inventory_item_name').textContent())?.trim() ?? '',
        price:    (await item.locator('.inventory_item_price').textContent())?.trim() ?? '',
        quantity: (await item.locator('.cart_quantity').textContent())?.trim() ?? '',
      });
    }

    logger.info(`Cart has ${count} item(s)`);
    return items;
  }

  async assertItemCount(expected: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(expected);
  }

  async assertContainsItems(expectedNames: string[]): Promise<void> {
    for (const name of expectedNames) {
      await expect(
        this.cartItems.filter({ hasText: name }),
        `Cart should contain: ${name}`
      ).toBeVisible();
    }
  }

  async scrollThroughItems(): Promise<void> {
    const count = await this.cartItems.count();
    for (let i = 0; i < count; i++) {
      await this.cartItems.nth(i).scrollIntoViewIfNeeded();
    }
    logger.info(`Scrolled through ${count} items`);
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
    logger.info('Clicked Checkout');
  }
}
