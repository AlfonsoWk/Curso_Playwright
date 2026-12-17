const { test, expect } = require('@playwright/test');

test('Valida botones', async ({ page }) => {

    await page.goto('https://phptravels.com/es');
    await page.getByRole('link', { name: 'PHPTRAVELS Travel Tech Partner' }).click();
    await page.getByRole('button', { name: 'Abrir menú' }).click();
    await expect(page.getByRole('navigation', { name: 'Móvil' }).getByText('Producto', { exact: true })).toBeVisible();
    //await page.getByRole('button', { name: 'Soluciones' }).click();
    //await page.getByRole('button', { name: 'Recursos' }).click();
    //await page.getByRole('button', { name: 'Empresa' }).click();
    //await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Precios' }).click();
});