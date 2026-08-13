import { test, expect } from '../lib/BaseTest';

test('filters system users by username', async ({ adminPage }) => {
    await adminPage.navigateToAdminPage();
    await adminPage.fillUsername('Admin');
    await adminPage.clickSearchButton();

    await expect(adminPage.resultRows).toHaveCount(1);
    await expect(adminPage.resultRows.first()).toContainText('Admin');
});

test('filters system users by role and status', async ({ adminPage }) => {
    await adminPage.navigateToAdminPage();
    await adminPage.selectUserRole('Admin');
    await adminPage.selectStatus('Enabled');
    await adminPage.clickSearchButton();

    const rows = adminPage.resultRows;
    await expect(rows.first()).toBeVisible();
    for (const row of await rows.all()) {
        await expect(row).toContainText('Admin');
        await expect(row).toContainText('Enabled');
    }
});

test('filters system users by employee name', async ({ adminPage }) => {
    await adminPage.navigateToAdminPage();
    await adminPage.fillEmployeeName('Automation');

    await adminPage.clickSearchButton();
    await expect(adminPage.resultRows.first()).toContainText('Automation');
});

test('clears filters and shows full list', async ({ adminPage }) => {
    await adminPage.navigateToAdminPage();

    await expect(adminPage.resultRows.first()).toBeVisible();
    const totalBefore = await adminPage.resultRows.count();

    await adminPage.fillUsername('Admin');
    await adminPage.clickSearchButton();
    await expect(adminPage.resultRows).toHaveCount(1);

    await adminPage.clickResetButton();

    await expect(adminPage.userNameTextbox).toHaveValue('');
    await expect(adminPage.userRoleComboBox).toContainText('Select');
    await expect(adminPage.statusDropdown).toContainText('Select');
    await expect(adminPage.resultRows).toHaveCount(totalBefore);
});
