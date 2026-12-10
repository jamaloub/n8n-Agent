// spec: User-provided Playwright test plan
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sauce Demo Login and Intentional Missing-Element Demo', () => {
  test('TC01 Successful login with standard_user', async ({ page }) => {
    // 1. Open the Sauce Demo login page in a fresh unauthenticated browser session.
    await page.goto('https://www.saucedemo.com');

    // 2. Verify the login page displays the username field, password field, and Login button.
    await expect(page.locator('input[placeholder="Username"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Password"]')).toBeVisible();
    await expect(page.locator('input#login-button')).toBeVisible();

    // 3. Fill the standard_user credentials.
    await page.locator('input[placeholder="Username"]').fill('standard_user');
    await page.locator('input[placeholder="Password"]').fill('secret_sauce');

    // 4. Verify both credential fields contain the intended values.
    await expect(page.locator('input[placeholder="Username"]')).toHaveValue('standard_user');
    await expect(page.locator('input[placeholder="Password"]')).toHaveValue('secret_sauce');

    // 5. Submit the login form.
    await page.locator('input#login-button').click();

    // 6. Verify the inventory page, Products heading, six products, and absence of a login error.
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(page.locator('[data-test="error"]')).toHaveCount(0);
  });

  test('TC02 Login successfully then expect the intentional missing element to be visible', async ({ page }) => {
    // 1. Open the Sauce Demo login page in a separate fresh unauthenticated browser session.
    await page.goto('https://www.saucedemo.com');

    // 2. Fill the standard_user credentials.
    await page.locator('input[placeholder="Username"]').fill('standard_user');
    await page.locator('input[placeholder="Password"]').fill('secret_sauce');

    // 3. Submit the login form.
    await page.locator('input#login-button').click();

    // 4. Verify the inventory page is displayed and the Products heading is visible.
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    // 5. The intentionally missing element must fail this normal visibility assertion.
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});
