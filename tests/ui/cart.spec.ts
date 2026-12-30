import { test, expect } from '../../fixtures/pages';

test('añadir Sauce Labs Backpack al carrito', async ({ loginPage, page }) => {
  await loginPage.goto();
  await loginPage.login(process.env.STANDARD_USER!, process.env.PASSWORD!);

  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await page.getByTestId('shopping-cart-link').click();

  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.getByTestId('inventory-item')).toHaveCount(1);
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
});