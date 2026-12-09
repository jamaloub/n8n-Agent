// spec: test plan
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Sauce Demo Login und kontrollierter DEMO-Fehler', () => {
  test('TC01 Erfolgreicher Login mit standard_user und secret_sauce', async ({ page }) => {
    // 1. Mit frischem Browserkontext https://www.saucedemo.com öffnen.
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByText('Swag Labs')).toBeVisible();
    await expect(page.getByPlaceholder('Username')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Im Feld „Username“ standard_user und im Feld „Password“ secret_sauce eingeben.
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await expect(page.getByPlaceholder('Username')).toHaveValue('standard_user');
    await expect(page.getByPlaceholder('Password')).toHaveValue('secret_sauce');

    // 3. Auf „Login“ klicken.
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
  });

  test('TC02 Kontrollierter DEMO-Fehler: fehlendes Element nach Login erwarten', async ({ page }) => {
    // 1. Mit einem separaten, frischen Browserkontext https://www.saucedemo.com öffnen.
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByPlaceholder('Username')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. standard_user und secret_sauce in Username- und Password-Feld eingeben und „Login“ anklicken.
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    // 3. Nach dem Login das Element mit der Test-ID demo-intentional-missing-element sichtbar erwarten.
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});
