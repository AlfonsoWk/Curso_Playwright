import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.assistcard.com/');
  await page.getByRole('textbox', { name: 'Argentina' }).click();
  await page.getByRole('link', { name: 'Ingresar ' }).click();
});