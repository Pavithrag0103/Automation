import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';

export interface ProductInfo {
  name: string;
  price: string;
}

export class InventoryPage extends BasePage {
  private readonly inventoryItems: Locator;
  private readonly cartBadge: Locator;
  private readonly cartIcon: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge      = page.locator('.shopping_cart_badge');
    this.cartIcon       = page.locator('.shopping_cart_link');
  }

  async waitForPage(): Promise<void> {
    await this.waitForURL('**/inventory.html');
    await expect(this.inventoryItems.first()).toBeVisible();
    logger.info('Inventory page ready');
  }

  async addAllItemsToCart(): Promise<ProductInfo[]> {
    const count = await this.inventoryItems.count();
    logger.info(`Adding ${count} products to cart`);
    const added: ProductInfo[] = [];

    for (let i = 0; i < count; i++) {
      const item      = this.inventoryItems.nth(i);
      const name      = (await item.locator('.inventory_item_name').textContent()) ?? '';
      const price     = (await item.locator('.inventory_item_price').textContent()) ?? '';
      const addBtn    = item.locator('button[data-test^="add-to-cart"]');
      const removeBtn = item.locator('button[data-test^="remove"]');

      await addBtn.click();
      await expect(removeBtn).toBeVisible();
      logger.info(`Added: ${name.trim()}`);
      added.push({ name: name.trim(), price: price.trim() });
    }

    return added;
  }

  async addItemByName(productName: string): Promise<void> {
    const item = this.inventoryItems.filter({ hasText: productName });
    await item.locator('button[data-test^="add-to-cart"]').click();
    await expect(item.locator('button[data-test^="remove"]')).toBeVisible();
    logger.info(`Added: ${productName}`);
  }

  async assertCartCount(expected: number): Promise<void> {
    await expect(this.cartBadge).toHaveText(String(expected));
  }

  async goToCart(): Promise<void> {
    await this.cartIcon.click();
  }
}
