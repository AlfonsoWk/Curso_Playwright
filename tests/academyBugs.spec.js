//1. Primer paso, importar las librerías necesarias para realizar las pruebas
import { test, expect } from '@playwright/test';

//2. Escribo un test, donde el nombre del test es "has title" y la función que se ejecutará es asíncrona, recibe un objeto con la propiedad page
test('has title', async ({ page }) => {
  
  // Navego a la página de Academy Bugs y espero que el título de la página sea "Academy Bugs"
  await page.goto('https://academybugs.com/find-bugs/');  
  await expect(page).toHaveTitle('Academy Bugs');
});

//3. Escribo un test, donde el nombre del test es "Looking for buying Shoes" y la función que se ejecutará es asíncrona, recibe un objeto con la propiedad page
test('Looking for buying Shoes', async ({ page }) => {

  // Navego a la página de Academy Bugs y espero que el título de la página sea "Find Bugs – AcademyBugs.com"
  await page.goto('https://academybugs.com/find-bugs/');  
  await expect(page).toHaveTitle('Find Bugs – AcademyBugs.com');

  // Espero que el enlace con el nombre "DNK Yellow Shoes" sea visible en la página
  await expect(
    page.getByRole('link', { name: 'DNK Yellow Shoes' })
  ).toBeVisible();

  // Hago clic en el botón con el id "ec_add_to_cart_5" para agregar el producto al carrito
  await page.locator('#ec_add_to_cart_5').click();

  // Espero que el enlace con el nombre "CHECKOUT NOW" sea visible en la página
  await expect(
    page.getByRole('link', { name: 'CHECKOUT NOW' })
  ).toBeVisible();
});

//4. Escribo un test, donde el nombre del test es "Looking for buying Jeans" y la función que se ejecutará es asíncrona, recibe un objeto con la propiedad page
test('Looking for buying Jeans', async ({ page }) => {

    // Navego a la página de Academy Bugs y espero que el título de la página sea "Find Bugs – AcademyBugs.com"
    await page.goto('https://academybugs.com/find-bugs/');
    await expect(page).toHaveTitle('Find Bugs – AcademyBugs.com');

    // Espero que el enlace con el nombre "Dark Grey Jeans" sea visible en la página
    await expect(
      page.getByRole('link', { name: 'Dark Grey Jeans' })
    ).toBeVisible();
    
    // Hago clic en el botón con el id "ec_add_to_cart_5" para agregar el producto al carrito
    await page.locator('#ec_add_to_cart_5').click();

    // Espero que el enlace con el nombre "CHECKOUT NOW" sea visible en la página
    await expect(
      page.getByRole('link', { name: 'CHECKOUT NOW' })
    ).toBeVisible();
  });
  