import {test as setup, expect} from '@playwright/test';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const authFile = path.join(__dirname, '../playwright/.auth/user.json');


setup('Login Setup', async ({ page }) => {
  await page.goto(process.env.BASE_URL!);
  //await page.waitForLoadState('networkidle');
  await page.fill('#userId', process.env.EMAIL!);
  await page.fill('#Pwd', process.env.CORRECT_PASSWORD!);
  await page.click('button:has-text("Login")',{timeout: 3000});
  
  await page.getByTitle('eCasManagementSystem.', { exact: true }).waitFor({ state: 'visible', timeout: 5000 });
  await page.getByTitle('eCasManagementSystem.', { exact: true }).click();
  await page.getByRole('link', { name: 'Logout' }).waitFor({ state: 'visible', timeout: 5000 });
  await page.getByRole('link', { name: 'Logout' }).click();
  

  await page.context().storageState({ path: authFile });

});