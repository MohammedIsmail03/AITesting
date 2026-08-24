import { test, expect } from '../fixtures/baseFixture';
import { getLoginData } from '../test-data/productTestData';
import { requireEnvironmentVariable } from '../utils/testUtils';

test('logs in and lands on the Home page', async ({ loginPage, productPage, page }) => {
  requireEnvironmentVariable('BASE_URL');
  requireEnvironmentVariable('USERNAME');
  requireEnvironmentVariable('PASSWORD');
  const loginData = getLoginData();

  await loginPage.open();
  await loginPage.login(loginData.username, loginData.password);

  await expect(page).toHaveURL(/\/client\/#\/dashboard\/dash$/);
  await expect(page.getByRole('button', { name: /Sign Out/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /HOME/i })).toBeVisible();
  await productPage.expectDisplayed();
});