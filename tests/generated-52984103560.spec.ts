// spec: Sauce Demo Login- und Bestellprozess
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sauce Demo Login', () => {
  test('TC01 - Successful login with standard_user', async ({ page }) => {
    // 1. Open https://www.saucedemo.com/ in a fresh browser session.
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter standard_user and secret_sauce, then submit Login.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 3. Verify the inventory page and Products heading.
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  test('TC02 - Login followed by intentional missing-element assertion', async ({ page }) => {
    // 1. Open https://www.saucedemo.com/ in a fresh browser session.
    await page.goto('https://www.saucedemo.com/');

    // 2. Log in successfully with standard_user and secret_sauce.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 3. Verify that the inventory page is displayed.
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    // 4. Expect the intentionally missing element to be visible.
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});
