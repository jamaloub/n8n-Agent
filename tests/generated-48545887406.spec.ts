import { test, expect } from '@playwright/test';

test.describe('Login und kontrollierte DEMO-Fehlerbehandlung', () => {
  test('TC01: Positive login with standard_user and secret_sauce', async ({ page }) => {
    // 1. Open Sauce Demo in a fresh browser session and verify the unauthenticated login page.
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-container"]')).toHaveCount(0);

    // 2. Enter standard_user and secret_sauce and verify both values without a validation error.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await expect(page.locator('[data-test="username"]')).toHaveValue('standard_user');
    await expect(page.locator('[data-test="password"]')).toHaveValue('secret_sauce');
    await expect(page.locator('[data-test="error"]')).toHaveCount(0);

    // 3. Click Login and verify the authenticated Products inventory with six entries.
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
    await expect(page.locator('[data-test="error"]')).toHaveCount(0);

    // 4. Verify the inventory remains visible and the cart is empty; do not make a purchase.
    await expect(page.locator('[data-test="title"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });

  test('EXPECTED DEMO FAILURE - TC02: Missing element after successful login', async ({ page }) => {
    // 1. Open a fresh independent session and verify the unauthenticated login page.
    await page.goto('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-container"]')).toHaveCount(0);

    // 2. Log in successfully and verify the inventory page and Products heading.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);

    // 3. Expected DEMO failure: this absent element must fail the normal visibility assertion.
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});
