// spec: Read this Playwright test plan
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sauce Demo Login Test Plan', () => {
  test('Positiver Login mit standard_user zeigt die Produktübersicht', async ({ page }) => {
    // 1. Öffne https://www.saucedemo.com/ in einer frischen Browser-Sitzung
    await page.goto('https://www.saucedemo.com/');

    // Prüfe, dass die Swag-Labs-Anmeldeseite und die Login-Steuerelemente angezeigt werden
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();

    // 2. Melde dich mit standard_user und secret_sauce an
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Prüfe die erfolgreiche Anmeldung und die Produktübersicht
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true }).first()).toBeVisible();
    await expect(page.locator('[data-test="inventory-item"]')).not.toHaveCount(0);
    await expect(page.locator('[data-test="error"]')).not.toBeVisible();
  });

  test('Kontrollierter Demo-Fehler durch fehlendes Element nach Login', async ({ page }) => {
    // 1. Öffne https://www.saucedemo.com/ in einer neuen, frischen Browser-Sitzung
    await page.goto('https://www.saucedemo.com/');

    // Prüfe, dass die Login-Steuerelemente verfügbar sind
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();

    // 2. Melde dich mit standard_user und secret_sauce an
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Prüfe die erfolgreiche Anmeldung und die Produktübersicht
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true }).first()).toBeVisible();

    // 3. Prüfe absichtlich das nicht vorhandene Element; diese Assertion soll kontrolliert fehlschlagen
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});
