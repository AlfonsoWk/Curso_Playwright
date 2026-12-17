// clase InventoryPage que representa la página de inventario de la aplicación. Contiene métodos para interactuar con los productos del inventario.
class InventoryPage {
  // Constructor de la clase InventoryPage. Recibe un objeto page de Playwright que representa la página web en la que se realizará la automatización.
  constructor(page) { this.page = page; }

  // Método para agregar un producto al carrito de compras. Recibe el nombre del producto como parámetro.
  async agregarProducto(nombre) {
    const tarjeta = this.page
      .locator('.inventory_item')
      .filter({ hasText: nombre });

    await tarjeta
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }
}
module.exports = { InventoryPage };
