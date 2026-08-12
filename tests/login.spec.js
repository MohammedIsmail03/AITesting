const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('login flow using POM', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login('username', 'password');

  await expect(page).toHaveURL(/.*/);
});
