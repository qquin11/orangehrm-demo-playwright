import { test, expect } from '../lib/BaseTest';

test('search employee by name', async ({ pimPage }) => {
  await pimPage.navigateToPIMPage();
  await pimPage.inputEmployeeName('Helen');
  await pimPage.clickSearchButton();

  await expect(pimPage.resultTable).toContainText('Helen');
});

test('shows record count', async ({ pimPage }) => {
  await pimPage.navigateToPIMPage();

  await expect(pimPage.recordCountLabel).toHaveText(/\(\d+\) Records? Found/);
});
