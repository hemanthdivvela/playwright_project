import { Page, expect } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Locators
  username = () => this.page.getByPlaceholder('User Name', { exact: true })
  password = () => this.page.getByPlaceholder('Password', { exact: true })
  loginBtn = () => this.page.getByRole('button', { name: 'Login' });
  errorMsg = () => this.page.locator('.error-messages');
  //dashboardText = () => this.page.locator('div.tran-form-container').locator('div').nth(1)
  dashboardText =() => this.page.locator('div').filter({ hasText: 'eCAS' }).nth(1)


  // Methods
  async navigate() {
    await this.page.goto(process.env.BASE_URL!);
    await this.page.waitForLoadState('networkidle');
  }

  async enterUsername(username: string) {
    await this.username().fill(username);
  }

  async enterPassword(password: string) {
    await this.password().fill(password);
  }

  async clickLogin() {
    await this.loginBtn().click({timeout: 30000});
  }

  async login(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async verifyLoginSuccess() {
    await expect(this.dashboardText());
  }

  async verifyLoginFailure() {
    await expect.soft(this.errorMsg()).toBeVisible();
    console.log("Test continues even if assertion fails");
  }
    

}