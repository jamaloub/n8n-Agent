// spec: specs/plan-48527581295.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('SauceDemo Login und kontrollierter DEMO-Fehler', () => {
  test('Positiver Login mit standard_user', async ({ page }) => {
    // 1. Öffne https://www.saucedemo.com in einem frischen Browserzustand.
    await page.goto('https://www.saucedemo.com');

    // 2. Fülle das Feld Username mit standard_user und das Feld Password mit secret_sauce.
    await page.locator('input[data-test="username"]').fill('standard_user');
    await page.locator('input[data-test="password"]').fill('secret_sauce');
    await expect(page.locator('input[data-test="username"]')).toHaveValue('standard_user');
    await expect(page.locator('input[data-test="password"]')).toHaveValue('secret_sauce');

    // 3. Klicke auf Login.
    await page.locator('input[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  test('Kontrollierter DEMO-Fehler durch fehlendes Element', async ({ page }) => {
    // 1. Öffne https://www.saucedemo.com in einem frischen Browserzustand.
    await page.goto('https://www.saucedemo.com');

    // 2. Melde dich mit standard_user und secret_sauce an.
    await page.locator('input[data-test="username"]').fill('standard_user');
    await page.locator('input[data-test="password"]').fill('secret_sauce');
    await expect(page.locator('input[data-test="username"]')).toHaveValue('standard_user');
    await expect(page.locator('input[data-test="password"]')).toHaveValue('secret_sauce');

    // 3. Klicke auf Login und verifiziere die Inventarseite.
    await page.locator('input[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    // 4. Erwarte bewusst, dass das nicht vorhandene Element sichtbar ist.
    await expect(page.locator('#demo-intentional-missing-element')).toBeVisible();
  });
});
