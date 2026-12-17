const { test, expect } = require("@playwright/test");

test("Get Curso Testing Nivel Inicial", async ({ request }) => {
  const response = await request.get(
    "https://postman-echo.com/get?curso=testing&nivel=inicial",
  );

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log(body);
});

test("Post - Agregar productos al carrito", async ({ request }) => {
  const response = await request.post("https://dummyjson.com/carts/add", {
    data: {
      userId: 1,
      products: [
        {
          id: 144,
          quantity: 1,
        },
        {
          id: 98,
          quantity: 2,
        },
      ],
    },
  });
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body).toMatchObject({ id: 209 });
  console.log(body);
});
