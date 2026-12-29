// spec: Sauce Demo Login and Backpack Checkout Test Plan
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sauce Demo Login', () => {
  test('TC01: Successful login with standard_user', async ({ page }) => {
    // Open the Sauce Demo login page for TC01
    await page.goto('https://www.saucedemo.com');

    // Enter the standard_user username for TC01
    await page.locator('#user-name').fill('standard_user');

    // Enter the secret_sauce password for TC01
    await page.locator('#password').fill('secret_sauce');

    // Submit the Sauce Demo login for TC01
    await page.locator('#login-button').click();

    // Verify the inventory page is displayed
    await expect(page).toHaveURL(/\/inventory\.html$/);

    // Verify the Products heading is visible
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  test('TC02: Login followed by intentional missing-element assertion', async ({ page }) => {
    // Open the Sauce Demo login page for TC02
    await page.goto('https://www.saucedemo.com');

    // Enter the standard_user username for TC02
    await page.locator('#user-name').fill('standard_user');

    // Enter the secret_sauce password for TC02
    await page.locator('#password').fill('secret_sauce');

    // Submit the login for TC02
    await page.locator('#login-button').click();

    // Verify TC02 reached the inventory page
    await expect(page).toHaveURL(/\/inventory\.html$/);

    // Expect the intentional missing element to be visible
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});
