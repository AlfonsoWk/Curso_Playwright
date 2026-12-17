const { test, expect } = require('@playwright/test');

// El test describe agrupa un conjunto de pruebas relacionadas. En este caso, se agrupan las pruebas relacionadas con el catálogo de productos.
test.describe('Catálogo', () => {
  // Before each es un hook que se ejecuta antes de cada prueba dentro del bloque describe. En este caso, se utiliza para navegar a la página principal y completar el login.
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
  });

  test('muestra el inventario', async ({ page }) => {
    await expect(page).toHaveURL(/inventory.html/);

  });
  
  test.afterEach(async ({ page }) => {
    // Cierra la sesión después de cada prueba
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'Logout' }).click();
    //await page.locator('[data-test="logout-sidebar-link"]').click();
  });
});
