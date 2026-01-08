import { Page, Locator, expect } from '@playwright/test';

export class StorePage {
  readonly page: Page;

  private readonly inventoryItems: Locator;
  private readonly addToCartButtons: Locator;
  private readonly cartIcon: Locator;
  private readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.addToCartButtons = page.locator('[data-test^="add-to-cart"]');
    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async addItemToCartByIndex(index: number): Promise<void> {
    await this.addToCartButtons.nth(index).click();
  }

  getCartIcon(): Locator {
    return this.cartIcon;
  }

  async expectInventoryItemsCount(expectedCount: number): Promise<void> {
    await expect(this.inventoryItems).toHaveCount(expectedCount);
  }

  async expectCartBadgeCount(expectedCount: number): Promise<void> {
    await expect(this.cartBadge).toHaveText(String(expectedCount));
  }
}
