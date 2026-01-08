import { test } from "@playwright/test";
import { LoginPage } from "@page-objects/login.page";
import { USERS } from "@constants/users";
import { StorePage } from "@page-objects/store.page";

test.describe("Basic storage functionality: ", () => {
  let storePage: StorePage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.loginAs(USERS.STANDARD);

    storePage = new StorePage(page);
  });

  test("should display exactly 6 inventory items", async ({ page }) => {
    await storePage.expectInventoryItemsCount(6);
  });

  test("should add first item to cart", async ({ page }) => {
    await storePage.addItemToCartByIndex(0);
    await storePage.expectCartBadgeCount(1);
  });
});
