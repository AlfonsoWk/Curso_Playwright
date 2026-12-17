// Importamos 'test' (para crear pruebas y hooks) y 'expect' (para hacer validaciones/aserciones)
const { test, expect } = require("@playwright/test");

// -----------------------------------------------------------------------------
// 1. HOOK beforeAll
// Se ejecuta UNA SOLA VEZ antes de que comience el primer test de este archivo.
// Útil para: iniciar conexiones, preparar datos globales o mostrar un log inicial.
// -----------------------------------------------------------------------------
test.beforeAll(async () => {
  console.log("Iniciando suite de pruebas en SauceDemo...");
});

// -----------------------------------------------------------------------------
// 2. HOOK afterAll
// Se ejecuta UNA SOLA VEZ cuando terminan TODOS los tests de este archivo.
// Útil para: cerrar conexiones, limpiar datos temporales o mostrar un resumen.
// -----------------------------------------------------------------------------
test.afterAll(async () => {
  console.log("Suite de pruebas finalizada.");
});

// -----------------------------------------------------------------------------
// 3. HOOK beforeEach
// Se ejecuta ANTES DE CADA test individual.
// Aquí lo usamos para no repetir el código de navegación y login en cada prueba.
// Recibe { page }, que es una pestaña limpia del navegador para cada test.
// -----------------------------------------------------------------------------
test.beforeEach(async ({ page }) => {
  // Navega a la baseURL configurada en playwright.config.js (https://www.saucedemo.com)
  await page.goto("/");

  // Completamos las credenciales de prueba de SauceDemo e iniciamos sesión
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");

  // Verificamos que el login fue exitoso antes de arrancar el test
  await expect(page).toHaveURL(/inventory\.html/);
});

// -----------------------------------------------------------------------------
// 4. HOOK afterEach
// Se ejecuta DESPUÉS DE CADA test individual (haya pasado o fallado).
// Recibe 'testInfo', un objeto con información del test (título, estado, duración, etc.).
// -----------------------------------------------------------------------------
test.afterEach(async ({ page }, testInfo) => {
  console.log(
    `Test "${testInfo.title}" finalizado con estado: ${testInfo.status}`,
  );
});

// -----------------------------------------------------------------------------
// CASOS DE PRUEBA (Tests)
// Nota: Cada test ya arranca logueado en la página de productos gracias al beforeEach.
// -----------------------------------------------------------------------------

test("Agregar un producto al carrito", async ({ page }) => {
  // Hacemos clic en el botón para agregar la mochila al carrito
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');

  // Buscamos el numerito rojo (badge) del ícono del carrito
  const cartBadge = page.locator(".shopping_cart_badge");

  // Validamos que el contador del carrito muestre "1"
  await expect(cartBadge).toHaveText("1");
});

test("Ver el detalle de un producto", async ({ page }) => {
  // Hacemos clic en el nombre del producto para entrar a su página de detalle
  await page.click("text=Sauce Labs Backpack");

  // Validamos que la URL cambió a la vista de detalle del producto
  await expect(page).toHaveURL(/inventory-item\.html/);

  // Validamos que el título del producto en el detalle sea el correcto
  await expect(page.locator(".inventory_details_name")).toHaveText(
    "Sauce Labs Backpack",
  );
});
