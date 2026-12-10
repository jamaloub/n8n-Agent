import { test, expect } from '@playwright/test';

test.describe('Anmeldung und kontrollierter DEMO-Fehler', () => {
  test('TC01 – Erfolgreicher Login mit standard_user und secret_sauce', async ({ page }) => {
    // Im frischen Browserzustand https://www.saucedemo.com öffnen.
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // Username standard_user und Password secret_sauce eingeben.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await expect(page.locator('[data-test="username"]')).toHaveValue('standard_user');
    await expect(page.locator('[data-test="password"]')).toHaveValue('secret_sauce');

    // Login klicken.
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator('[data-test="inventory-list"]')).toBeVisible();
  });

  test('TC02 – Kontrollierter DEMO-Fehler: nicht vorhandenes Element erwarten', async ({ page }) => {
    // Im frischen Browserzustand Website öffnen, standard_user/secret_sauce eingeben und Login klicken.
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator('[data-test="inventory-list"]')).toBeVisible();

    // Das nicht vorhandene Element positiv auf Sichtbarkeit prüfen; die Assertion muss normal fehlschlagen.
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});
