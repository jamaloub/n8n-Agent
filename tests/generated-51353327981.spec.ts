// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Backpack cart flow', () => {
  test('TC01: Successful login with standard_user', async ({ page }) => {
    // 1. Start from a fresh browser session at https://www.saucedemo.com and verify the Swag Labs login form.
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();

    // 2. Enter standard_user in Username and secret_sauce in Password, then click Login.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toHaveCount(0);

    // 3. Locate Sauce Labs Backpack and click its Add to cart button once.
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

    // 4. Open the cart using the cart icon and verify Backpack is the sole item with quantity 1. Do not proceed to checkout.
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('Your Cart', { exact: true })).toBeVisible();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Backpack' })).toBeVisible();
    await expect(page.locator('[data-test="item-quantity"]')).toHaveText('1');
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });

  test('TC02: Login and intentional missing-element assertion', async ({ page }) => {
    // 1. Start from a fresh browser session at https://www.saucedemo.com and verify the Swag Labs login form.
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();

    // 2. Enter standard_user in Username and secret_sauce in Password, then click Login.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory\.html/);

    // 3. Expect #demo-intentional-missing-element to be visible. This assertion is intentionally expected to fail normally.
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});