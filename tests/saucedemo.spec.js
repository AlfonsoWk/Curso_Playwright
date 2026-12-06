import { test, expect } from '@playwright/test';

// Función para realizar el login en la página de SauceDemo
const login = async (page, usuario, clave) => {
  // Navego a la página de SauceDemo, lleno los campos de usuario y contraseña, y hago clic en el botón de login
  await page.goto("https://www.saucedemo.com");
  await page.getByPlaceholder("Username").fill(usuario);
  await page.getByPlaceholder("Password").fill(clave);
  await page.getByRole("button", { name: "Login" }).click();
};

//Test para cerrar el banner de cookies si está visible
test("Cerrar banner de cookies", async ({ page }) => {
  const btnCookies = page.getByRole("button", { name: "Aceptar" });

  if (await btnCookies.isVisible()) {
    await btnCookies.click();
  }
});

//Test para validar el Login exitoso con usuario y contraseña correctos
test("Login exitoso", async ({ page }) => {
  await login(page, "standard_user", "secret_sauce");
  await expect(page).toHaveURL(/inventory.html/);
});

//Test para validar el Login fallido con usuario bloqueado
test("Usuario bloqueado", async ({ page }) => {
  await login(page, "locked_out_user", "secret_sauce");
  await
   expect(page.getByText("locked out")).toBeVisible();
});

//Test para validar el Catálogo de productos, verificando que los productos esperados estén visibles en la página
test("Catálogo esperado", async ({ page }) => {
  await login(page, "standard_user", "secret_sauce");

  // Array con los nombres de los productos que se esperan ver en el catálogo
  const catalogoEsperado = [
    "Sauce Labs Backpack",
    "Sauce Labs Bike Light",
    "Sauce Labs Bolt T-Shirt"
  ];

  // Itero sobre cada producto esperado y verifico que esté visible en la página
  for (const producto of catalogoEsperado) {
    await expect(page.getByText(producto, { exact: true })).toBeVisible();
  }
});



