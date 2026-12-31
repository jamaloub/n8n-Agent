// spec: Saucedemo Login and Checkout test plan
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sauce Demo Login', () => {
  test('TC01: Successful login with standard_user', async ({ page }) => {
    // 1. Open a fresh browser session and navigate to https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');

    // 2. Enter standard_user and secret_sauce, then submit the login form
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 3. Verify the inventory URL and Products heading
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('TC02: Login successfully then verify intentional missing element', async ({ page }) => {
    // 1. Open a fresh browser session and navigate to https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');

    // 2. Enter standard_user and secret_sauce, then submit the login form
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 3. Verify the inventory URL and inventory page heading
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    // 4. Expect the intentionally missing element to be visible
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});
