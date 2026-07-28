import { Page, Locator} from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameTextbox: Locator;
    readonly passwordTextbox: Locator;
    readonly loginButton: Locator;
    readonly errorMsg: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameTextbox = page.getByPlaceholder('Username');
        this.passwordTextbox = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', {name: 'Login'});
        this.errorMsg = page.locator('.oxd-alert-content--error');
    }

    async goto() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/')
    }

    async login(username: string, password: string) {
        await this.usernameTextbox.fill(username);
        await this.passwordTextbox.fill(password);
        await this.loginButton.click();
    }
}
