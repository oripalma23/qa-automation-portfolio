import { test, expect } from '../../fixtures/pages';

test('añadir dos productos al carrito', async ({ loginPage, inventoryPage, cartPage, page }) => {
  await loginPage.goto();
  await loginPage.login(process.env.STANDARD_USER!, process.env.PASSWORD!);

  await inventoryPage.addToCart('Sauce Labs Backpack');
  await inventoryPage.addToCart('Sauce Labs Bike Light');
  await expect(inventoryPage.cartBadge).toHaveText('2');

  await inventoryPage.openCart();

  await expect(page).toHaveURL(/cart\.html/);
  await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
});