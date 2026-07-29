import { Page, Locator } from '@playwright/test';

export class PIMPage {
    readonly page: Page;
    readonly pimItem: Locator;
    readonly employeeNameTextbox: Locator;
    readonly employeeIdTextbox: Locator;
    //readonly employeeStatus: Locator;
    readonly searchButton: Locator;
    readonly resultTable: Locator;
    readonly recordCountLabel: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pimItem = page.getByRole('link', {name: 'PIM'});
        this.employeeNameTextbox = page
            .locator('.oxd-input-group')
            .filter({hasText: 'Employee Name'})
            .getByPlaceholder('Type for hints...');
        this.employeeIdTextbox = page
            .locator('.oxd-input-group')
            .filter({ hasText: 'Employee Id' })
            .locator('.oxd-input');
        this.searchButton = page.getByRole('button', {name: 'Search'});
        this.resultTable = page.getByRole('table');
        this.recordCountLabel = page.locator('.oxd-text--span').filter({ hasText: 'Found' });
    }

    async navigateToPIMPage() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
    }

    async openPIMPageFromMenu() {
        await this.pimItem.click();
    }

    async inputEmployeeName(text: string) {
        await this.employeeNameTextbox.fill(text);
    }

    async clickSearchButton() {
        await this.searchButton.click();
        await this.page.waitForLoadState();
    }
}
