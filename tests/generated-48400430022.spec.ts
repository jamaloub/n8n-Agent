import { test, expect } from '@playwright/test';

test.describe('Login und kontrollierte DEMO-Fehlerbehandlung', () => {
  test('Positiver Login mit standard_user und secret_sauce', async ({ page }) => {
    // 1. In einem frischen Browserzustand https://www.saucedemo.com öffnen.
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('form', { name: 'Login' })).toBeVisible();
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();

    // 2. Im Feld Username den Wert standard_user und im Feld Password den Wert secret_sauce eingeben.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await expect(page.locator('[data-test="username"]')).toHaveValue('standard_user');
    await expect(page.locator('[data-test="password"]')).toHaveValue('secret_sauce');

    // 3. Auf Login klicken.
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('[data-test="inventory-list"] .inventory_item')).not.toHaveCount(0);
    await expect(page.locator('[data-test="error"]')).toHaveCount(0);
  });

  test('Kontrollierter DEMO-Fehler: Erwartung eines nicht vorhandenen Elements', async ({ page }) => {
    // 1. In einem separaten frischen Browserzustand https://www.saucedemo.com/ öffnen; nicht anmelden.
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByRole('form', { name: 'Login' })).toBeVisible();
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-container"]')).toHaveCount(0);

    // 2. Eine Sichtbarkeitserwartung für #demo-intentional-missing-element ausführen; dieser DEMO-Fehler ist absichtlich.
    test.fail(true, '[DEMO] The missing-element visibility assertion is expected to fail.');
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible({ timeout: 1000 });
  });
});
