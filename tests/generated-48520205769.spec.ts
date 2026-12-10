import { test, expect } from '@playwright/test';

test.describe('Login and intentional assertion behavior', () => {
  test('TC01: Successful login with standard_user', async ({ page }) => {
    // 1. Open Sauce Demo in a fresh browser context.
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Enter standard_user in Username and secret_sauce in Password.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await expect(page.locator('[data-test="username"]')).toHaveValue('standard_user');
    await expect(page.locator('[data-test="password"]')).toHaveValue('secret_sauce');

    // 3. Select Login.
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator('.inventory_item').first()).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toHaveCount(0);
  });

  test('TC02: Controlled missing-element assertion', async ({ page }) => {
    // 1. Open Sauce Demo in a fresh browser context and sign in with standard_user / secret_sauce.
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    // 2. Expect #demo-intentional-missing-element to be visible.
    await expect(page.locator('#demo-intentional-missing-element')).toHaveCount(0);
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});
