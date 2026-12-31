import { test, expect } from '../../fixtures/pages';

test.describe('Login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('login correcto lleva a la página de productos', async ({ loginPage, page }) => {
    await loginPage.login(process.env.STANDARD_USER!, process.env.PASSWORD!);

    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  test('usuario bloqueado ve mensaje de error', async ({ loginPage }) => {
    await loginPage.login('locked_out_user', process.env.PASSWORD!);

    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  test('contraseña incorrecta muestra error', async ({ loginPage }) => {
    await loginPage.login(process.env.STANDARD_USER!, 'clave_incorrecta');

    await expect(loginPage.errorMessage).toContainText('do not match');
  });

  test('usuario vacío muestra error de campo obligatorio', async ({ loginPage }) => {
    await loginPage.login('', process.env.PASSWORD!);

    await expect(loginPage.errorMessage).toContainText('Username is required');
  });
});