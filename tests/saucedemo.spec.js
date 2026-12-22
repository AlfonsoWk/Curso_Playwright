import { test, expect } from "@playwright/test";

test("Verificar página de SauceDemo", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("#user-name")).toBeVisible();

  await expect(page.locator("#password")).toBeVisible();
});

//para ejecutar: npx playwright test --project="SauceDemo" --headed
