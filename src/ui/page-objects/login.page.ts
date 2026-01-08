import { Page, Locator, expect } from '@playwright/test';
import { User } from '@constants/users';
import { URLS } from '@constants/urls';

export class LoginPage {
  readonly page: Page;

  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
  }

  async goto(): Promise<void> {
    await this.page.goto(URLS.LOGIN);
  }

  async login(user: User): Promise<void> {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }

  async expectLoginSuccess(): Promise<void> {
    await expect(this.page).toHaveURL(URLS.INVENTORY);
  }

  async loginAs(user: User): Promise<void> {
    await this.goto();
    await this.login(user);
    await this.expectLoginSuccess();
  }
}
