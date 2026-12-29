// spec: tests/seed.spec.ts
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sauce Demo Login', () => {
  test('TC01 Successful standard user login', async ({ page }) => {
    // Open https://www.saucedemo.com from the fresh seed state.
    await page.goto('https://www.saucedemo.com');

    // Enter standard_user and secret_sauce, then log in.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Verify the inventory page, Products heading, and that the inventory contains products.
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
  });

  test('TC02 Login followed by intentional missing-element assertion', async ({ page }) => {
    // Open https://www.saucedemo.com from the fresh seed state.
    await page.goto('https://www.saucedemo.com');

    // Enter standard_user and secret_sauce, then log in.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Verify the inventory page is displayed.
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    // Expect #demo-intentional-missing-element to be visible; this assertion is required to fail normally.
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});