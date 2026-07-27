import { test, expect } from '../lib/BaseTest';

test.use({ storageState: { cookies: [], origins: [] } });

test('successful login', async ({ loginPage, dashboardPage }) => {
  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');

  await expect(dashboardPage.dashboardHeading).toBeVisible();
});

test('invalid login shows error', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('Admin', 'wrongpassword');

  await expect(loginPage.errorMsg).toHaveText('Invalid credentials');
});
