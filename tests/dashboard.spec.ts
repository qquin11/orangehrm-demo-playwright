import { test, expect } from '../lib/BaseTest';

test('dashboard is reachable without logging in', async ({ page, dashboardPage }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  await expect(dashboardPage.dashboardHeading).toBeVisible();
});
