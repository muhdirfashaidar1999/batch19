const { By, until } = require("selenium-webdriver");
const loginElement = require("../locators/login.locator");

class LoginPage {
    constructor(driver) {
        this.driver = driver;
    }

    async navigateToLogin() {
        await this.driver.get(loginElement.pageUrl);
    }

    async enterCredentials(username, password) {
        const inputUsername = await this.driver.findElement(
            loginElement.selectors.inputUsername
        );
        await inputUsername.sendKeys(username);

        const inputPassword = await this.driver.findElement(
            loginElement.selectors.inputPassword
        );
        await inputPassword.sendKeys(password);
    }

    async submitForm() {
        const submitLogin = await this.driver.findElement(
            loginElement.selectors.submitLogin
        );
        await submitLogin.click();
    }

    async performLogin(username, password) {
        await this.enterCredentials(username, password);
        await this.submitForm();
    }

    async readErrorNotification() {
        const errorElement = await this.driver.wait(
            until.elementLocated(loginElement.selectors.notificationError),
            10000
        );

        return await errorElement.getText();
    }

    async readPageTitle() {
        const title = await this.driver.wait(
            until.elementLocated(By.className("title")),
            10000
        );

        return await title.getText();
    }
}

module.exports = LoginPage;
