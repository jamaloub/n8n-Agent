import { test, expect } from '@playwright/test';

test.describe('Sauce Demo login scenarios', () => {
  test('TC01: Successful login with standard_user', async ({ page }) => {
    // 1. Open https://www.saucedemo.com in a fresh browser state.
    await page.goto('https://www.saucedemo.com');

    // 2. Enter standard_user in the username field.
    await page.locator('[data-test="username"]').fill('standard_user');

    // 3. Enter secret_sauce in the password field.
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 4. Submit Login.
    await page.locator('[data-test="login-button"]').click();

    // 5. Verify the inventory page is displayed and the Products heading is visible.
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  test('TC02: Inventory displays after login, then missing element assertion fails', async ({ page }) => {
    // 1. Open https://www.saucedemo.com in a fresh browser state.
    await page.goto('https://www.saucedemo.com');

    // 2. Enter standard_user in the username field.
    await page.locator('[data-test="username"]').fill('standard_user');

    // 3. Enter secret_sauce in the password field.
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 4. Submit Login.
    await page.locator('[data-test="login-button"]').click();

    // 5. Verify the inventory page is displayed.
    await expect(page).toHaveURL(/\/inventory\.html$/);

    // 6. Expect #demo-intentional-missing-element to be visible; this assertion should fail normally.
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});
