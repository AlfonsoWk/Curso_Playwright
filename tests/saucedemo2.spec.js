import { test, expect } from '@playwright/test';

// Test para validar el catálogo de productos con un usuario con credenciales correctar
test("Validar catálogo", async ({ page }) => {

  // Credenciales de usuario
  const user = "standard_user";

  // Credenciales de contraseña
  const pass = "secret_sauce";

  // Navego a la página de SauceDemo, lleno los campos de usuario y contraseña, y hago clic en el botón de login
  await page.goto("https://www.saucedemo.com");
  await page.getByPlaceholder("Username").fill(user);
  await page.getByPlaceholder("Password").fill(pass);
  await page.getByRole("button", { name: "Login" }).click();

  // Espero que la URL actual sea la de la página de inventario
    await expect(page).toHaveURL(/inventory.html/);

  // Array con los nombres de los productos que se esperan ver en el catálogo  
  const items = ["Sauce Labs Backpack", "Sauce Labs Onesie"];
  for (const name of items) {
    await expect(page.getByText(name)).toBeVisible();
  }
});

