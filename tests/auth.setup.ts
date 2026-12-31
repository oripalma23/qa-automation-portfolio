import { test as setup, expect } from '../fixtures/pages';

const authFile = 'playwright/.auth/user.json';

setup('iniciar sesión y guardar el estado', async ({ loginPage, page }) => {
  await loginPage.goto();
  await loginPage.login(process.env.STANDARD_USER!, process.env.PASSWORD!);
  await expect(page).toHaveURL(/inventory/);

  await page.context().storageState({ path: authFile });
});