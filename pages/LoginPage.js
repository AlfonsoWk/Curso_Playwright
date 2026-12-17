// clase LoginPage que representa la página de login de la aplicación. Contiene métodos para navegar a la página de login y realizar el login con un usuario y contraseña específicos.
class LoginPage {
  // Constructor de la clase LoginPage. Recibe un objeto page de Playwright que representa la página web en la que se realizará la automatización.
  constructor(page) {
    // Inicializa las propiedades de la clase LoginPage con los elementos de la página web que se utilizarán para realizar el login.
    this.page = page;
    // Inicializa las propiedades de la clase LoginPage con los elementos de la página web que se utilizarán para realizar el login.
    this.userInput = page.getByPlaceholder('Username');
    this.passInput = page.getByPlaceholder('Password');
    this.loginBtn = page.getByRole('button', { name: 'Login' });
  }
  async goto() { await this.page.goto('/'); }
  async login(user, pass) {
    await this.userInput.fill(user);
    await this.passInput.fill(pass);
    await this.loginBtn.click();
  }
}
module.exports = { LoginPage };
