import { test, expect } from '@playwright/test';

test.describe('Login und kontrollierter DEMO-Fehler', () => {
  test('TC01: Positiver Login mit standard_user und secret_sauce', async ({ page }) => {
    // 1. Neue unabhängige Browser-Sitzung öffnen und https://www.saucedemo.com aufrufen.
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByText('Swag Labs')).toBeVisible();
    await expect(page.getByRole('form', { name: 'Login' })).toBeVisible();

    // 2. standard_user und secret_sauce in Username und Password eingeben.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await expect(page.locator('[data-test="username"]')).toHaveValue('standard_user');
    await expect(page.locator('[data-test="password"]')).toHaveValue('secret_sauce');

    // 3. Auf Login klicken.
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('.inventory_item')).toHaveCount(6);
    await expect(page.locator('[data-test="error"]')).toHaveCount(0);
  });

  test('TC02: Kontrollierter DEMO-Fehler für nicht vorhandenes Element', async ({ page }) => {
    // 1. Eine neue unabhängige Browser-Sitzung öffnen und https://www.saucedemo.com aufrufen.
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByText('Swag Labs')).toBeVisible();
    await expect(page.getByRole('form', { name: 'Login' })).toBeVisible();

    // 2. Erfolgreich mit standard_user und secret_sauce anmelden.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    // 3. Eine Sichtbarkeits-Erwartung für das nicht vorhandene Element ausführen.
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});
