import { test, expect } from '@playwright/test';

test('Verificar página The Internet', async ({ page }) => {

  await page.goto('/');

  await expect(
    page.getByRole('heading', {
      name: 'Welcome to the-internet'
    })
  ).toBeVisible();

});
//para ejecutar: npx playwright test --project="The Internet" --headed