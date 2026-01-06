class LoginPage {
    constructor(page) {
        this.page = page;                       // fixed
        this.usernameInput = page.locator("#user-name");
        this.passwordInput = page.locator("#password");
        this.loginButton = page.locator("#login-button");  // lowercase
    }

    async goTo() {
        await this.page.goto("https://www.saucedemo.com"); // lowercase 'goto'
    }

    async login(username, password) {
        await this.usernameInput.fill(username);   // use parameters
        await this.passwordInput.fill(password);   // use parameters
        await this.loginButton.click();            // lowercase
        await this.page.waitForLoadState('networkidle');  // optional
    }
}

module.exports = { LoginPage };
