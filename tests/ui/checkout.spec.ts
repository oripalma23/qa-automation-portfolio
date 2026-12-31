import { NOTIMP } from 'node:dns';
import { test, expect } from '../../fixtures/pages';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.login(process.env.STANDARD_USER!, process.env.PASSWORD!);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  test('compra completa muestra la confirmación', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('Ana', 'García', '02620');
    await expect(checkoutPage.subtotal).toHaveText('Item total: $39.98');

    await checkoutPage.finish();
    await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
  });

  test('sin código postal muestra error', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('Ana', 'García', '');

    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});