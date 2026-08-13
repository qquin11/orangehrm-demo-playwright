import { Page, Locator } from '@playwright/test';


export class AdminPage {
    readonly page: Page;
    readonly userNameTextbox: Locator;
    readonly userRoleComboBox: Locator;
    readonly employeeNameTextbox: Locator;
    readonly statusDropdown: Locator;
    readonly resetButton: Locator;
    readonly searchButton: Locator;
    readonly resultTable: Locator;
    readonly resultRows: Locator;
    readonly autocompleteDropdown: Locator;

    constructor (page: Page) {
        this.page = page;
        this.userNameTextbox = page
            .locator('.oxd-input-group')
            .filter({hasText: 'Username'})
            .locator('.oxd-input');
        this.userRoleComboBox = page
            .locator('.oxd-input-group')
            .filter({hasText: 'User role'})
            .locator('.oxd-select-text');
        this.employeeNameTextbox = page
            .locator('.oxd-input-group')
            .filter({hasText: 'Employee Name'})
            .getByPlaceholder('Type for hints...');
        this.statusDropdown = page
            .locator('.oxd-input-group')
            .filter({hasText: 'Status'})
            .locator('.oxd-select-text');
        this.resetButton = page.getByRole('button', {name: 'Reset'});
        this.searchButton = page.getByRole('button', {name: 'Search'});
        this.resultTable = page.getByRole('table');
        this.resultRows = page.locator('.oxd-table-card');
        this.autocompleteDropdown = page.locator('.oxd-autocomplete-dropdown');
    }

    async navigateToAdminPage() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');
    }

    async fillUsername(text: string) {
        await this.userNameTextbox.fill(text);
    }

    async fillEmployeeName(text: string) {
        await this.employeeNameTextbox.fill(text);
        const option = this.autocompleteDropdown
            .getByRole('option', { name: text })
            .first();
        await option.waitFor({ state: 'visible' });
        await option.click();
    }

    async selectUserRole(option: string) {
        await this.userRoleComboBox.click();
        await this.page.getByRole('option', { name: option }).click();
    }

    async selectStatus(option: string) {
        await this.statusDropdown.click();
        await this.page.getByRole('option', { name: option }).click();
    }

    async clickSearchButton() {
        await this.clickAndWaitForUsers(this.searchButton);
    }

    async clickResetButton() {
        await this.clickAndWaitForUsers(this.resetButton);
    }

    private async clickAndWaitForUsers(button: Locator) {
        const response = this.page.waitForResponse(
            (r) => r.url().includes('/api/v2/admin/users') && r.status() === 200
        );
        await button.click();
        await response;
    }
}
