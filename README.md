# Curso Playwright

Repositorio de prácticas y ejemplos con Playwright Test. Contiene pruebas
automatizadas para comprobar navegaciones, títulos de páginas, inicio de
sesión y catálogos de productos en sitios públicos de demostración.

## Tecnologías

- [Playwright Test](https://playwright.dev/) 1.65.1
- JavaScript con CommonJS
- Node.js
- Navegadores Chromium, Firefox y WebKit
- Reporter HTML

## Requisitos previos

- Node.js 20 o superior
- npm
- Conexión a Internet para acceder a las páginas utilizadas por las pruebas

## Instalación

Clonar el repositorio e instalar las dependencias:

```bash
npm install
```

Instalar los navegadores necesarios:

```bash
npx playwright install
```

En Windows también puede ser necesario instalar las dependencias del sistema:

```bash
npx playwright install --with-deps
```

## Ejecutar las pruebas

Ejecutar todas las pruebas en Chromium, Firefox y WebKit:

```bash
npx playwright test
```

Ejecutar las pruebas en un navegador específico:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Ejecutar un archivo:

```bash
npx playwright test tests/saucedemo.spec.js
npx playwright test tests/academyBugs.spec.js
```

Ejecutar una prueba por nombre:

```bash
npx playwright test -g "Login exitoso"
```

Abrir el modo interfaz visual:

```bash
npx playwright test --ui
```

Ejecutar las pruebas con el navegador visible:

```bash
npx playwright test --headed
```

Mostrar el reporte HTML generado:

```bash
npx playwright show-report
```

## Configuración

La configuración se encuentra en `playwright.config.js`.

- Busca los archivos de pruebas dentro de `./tests`.
- Ejecuta las pruebas en paralelo.
- Ejecuta las pruebas sin pausas por defecto en CI.
- Usa dos reintentos al ejecutar en CI.
- Usa un único worker en CI para reducir la concurrencia.
- Impide `test.only` en entornos CI.
- Usa el reporter HTML.
- Aplica una pausa de 1,2 segundos entre acciones con `slowMo`.
- Guarda una captura de ejecución con trace únicamente cuando una prueba falla
  por primera vez y se reintenta.
- Ejecuta las pruebas en tres proyectos:
  - Chromium con Desktop Chrome
  - Firefox con Desktop Firefox
  - WebKit con Desktop Safari

## Estructura del proyecto

```text
Curso-Playwright/
├── tests/
│   ├── academyBugs.spec.js
│   ├── assistCard.spec.js
│   ├── example.spec.js
│   ├── miTest.spec.js
│   ├── saucedemo.spec.js
│   └── saucedemo2.spec.js
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

Los directorios generados `node_modules/`, `test-results/` y
`playwright-report/` están excluidos de Git.

## Pruebas incluidas

### Academy Bugs

Archivo: `tests/academyBugs.spec.js`

- Comprueba que la página `Find Bugs` tenga el título esperado.
- Verifica la visualización de `DNK Yellow Shoes`.
- Hace clic en el botón de agregar al carrito.
- Comprueba que aparezca el enlace `CHECKOUT NOW`.
- Repite el recorrido con `Dark Grey Jeans`.

Sitio probado:
`https://academybugs.com/find-bugs/`

### SauceDemo

Archivo: `tests/saucedemo.spec.js`

- Contiene una función reutilizable para iniciar sesión.
- Comprueba que el banner de cookies puede cerrarse si está disponible.
- Valida un inicio de sesión exitoso con `standard_user`.
- Valida el error para el usuario bloqueado `locked_out_user`.
- Comprueba que el catálogo muestre:
  - Sauce Labs Backpack
  - Sauce Labs Bike Light
  - Sauce Labs Bolt T-Shirt

Archivo: `tests/saucedemo2.spec.js`

- Inicia sesión con `standard_user`.
- Comprueba que se abra la URL de inventario.
- Verifica los productos `Sauce Labs Backpack` y `Sauce Labs Onesie`.

Credenciales de demostración utilizadas:

```text
Usuario: standard_user
Contraseña: secret_sauce
```

Sitio probado: `https://www.saucedemo.com`

### AssistCard

Archivo: `tests/assistCard.spec.js`

- Navega a la página de AssistCard.
- Selecciona el campo relacionado con `Argentina`.
- Hace clic en el enlace `Ingresar`.

Sitio probado: `https://www.assistcard.com/`

### Ejemplo oficial

Archivo: `tests/example.spec.js`

- Comprueba que el título de la documentación de Playwright sea correcto.
- Contiene como prueba omitida un ejemplo que busca el enlace `Get started`
  y valida el título `Installation`.

Sitio probado: `https://playwright.dev/`

### Archivo de prueba vacío

Archivo: `tests/miTest.spec.js`

Este archivo solo importa `test` y `expect`; todavía no contiene casos de
prueba.

## Reportes y trazas

Después de ejecutar las pruebas se pueden generar:

- `playwright-report/`: reporte HTML interactivo.
- `test-results/`: resultados, capturas y trazas de cada ejecución.
- `trace.zip`: trace disponible para depurar las pruebas reintentadas que
  hayan fallado.

Para inspeccionar un trace:

```bash
npx playwright show-trace test-results/<directorio-trace>/trace.zip
```

## Buenas prácticas

- Mantener los selectores basados en roles y textos visibles cuando sea posible.
- Usar nombres de pruebas claros y orientados al comportamiento esperado.
- Agrupar pasos repetidos en funciones reutilizables.
- Mantener las credenciales de prueba fuera del código cuando pasen a ser
  información sensible.
- Ejecutar primero una prueba específica durante la creación y la suite
  completa antes de integrar cambios.
