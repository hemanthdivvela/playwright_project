import { test, expect } from '@playwright/test';
import {AdministrationPage } from '../pages/Administration';
import utils from '../utils/admindata.json';
import dotenv from 'dotenv';
dotenv.config();

test.beforeAll(async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('http://197.242.68.26/inceis/home');

  await page.fill('#userId', process.env.EMAIL!);
  await page.fill('#Pwd', process.env.CORRECT_PASSWORD!);
  await page.click('button:has-text("Login")', { timeout: 3000 });    

})

test(' Administration page ', async ({page}) => {
  
  const admin = new AdministrationPage(page);

  //await page.goto('http://197.242.68.26/inceis/dashboard',{ waitUntil: 'networkidle'});
  await admin.adminMenuClick();
  await page.waitForTimeout(5000);

  await expect(page).toHaveURL(/users/);

});

test.skip('should fill user details in the form', async ({ page }) => {
  const admin = new AdministrationPage(page);


  await page.goto('http://197.242.68.26/inceis/users',{ waitUntil: 'networkidle' });

  await admin.adminmenu(
    utils.email,
    utils.firstname,
    utils.surname,
    utils.Gender,
    utils.cellnumber
  );

});

