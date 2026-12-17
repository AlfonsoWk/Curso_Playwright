const { test, expect } = require("../fixtures/baseTest");

test("Login con Fixture", async ({ loginPage, page }) => {
  await loginPage.login("standard_user", "secret_sauce");
  await expect(page).toHaveURL(/inventory.html/);
});
