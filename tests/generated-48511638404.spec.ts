// spec: specs/plan-48511638404.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sauce Demo Login und kontrollierter DEMO-Fehler', () => {
  test('TC01: Successful login with standard_user', async ({ page }) => {
    // Open the Sauce Demo login page in a fresh browser context.
    await page.goto('https://www.saucedemo.com');

    // Verify the login form fields and button are visible.
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();

    // Enter standard_user and secret_sauce and verify both values.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await expect(page.locator('[data-test="username"]')).toHaveValue('standard_user');
    await expect(page.locator('[data-test="password"]')).toHaveValue('secret_sauce');

    // Submit credentials and verify the inventory page.
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('[data-test="inventory-container"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item"]')).not.toHaveCount(0);
  });

  test('TC02: Login successfully then expect a missing element', async ({ page }) => {
    // Open a fresh Sauce Demo login page.
    await page.goto('https://www.saucedemo.com');

    // Log in successfully with standard_user and secret_sauce.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Verify the inventory page and Products heading are displayed.
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    // Expect the intentionally missing element to be visible; this assertion must fail normally.
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible({ timeout: 3000 });
  });
});