import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });

test.describe('Login Tests', () => {

  test('Valid Login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    //await page.waitForTimeout(5000)
    await loginPage.login(
      process.env.EMAIL!,
      process.env.CORRECT_PASSWORD!
    );
    //await page.waitForLoadState('networkidle');
    await loginPage.verifyLoginSuccess();
    
  });

  test.skip('Invalid Login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(
      process.env.EMAIL!,
      process.env.WRONG_PASSWORD!
    );

    await loginPage.verifyLoginFailure();
  });

});