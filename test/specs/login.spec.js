const { Builder, until } = require("selenium-webdriver");
const assert = require("assert");
const LoginPage = require("../pages/login.page");
const VisualRegression = require("../utils/visualRegression");

describe("SauceDemo Login Automation", function () {

    this.timeout(30000);
    let driver;
    let loginPage;
    const visualRegression = new VisualRegression();

    async function checkVisual(testCase) {
        if (process.env.UPDATE_BASELINE === "true") {
            await visualRegression.saveBaseline(driver, testCase);
        } else {
            await visualRegression.compareScreenshot(driver, testCase);
        }
    }

    beforeEach(async function () {
        driver = await new Builder().forBrowser("chrome").build();
        await driver.manage().window().setRect({
            width: 1280,
            height: 900,
            x: 0,
            y: 0
        });
        loginPage = new LoginPage(driver);

        await loginPage.navigateToLogin();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it("TC_LOGIN_01 : Valid Credential(Positive)", async function () {
        await loginPage.performLogin("standard_user", "secret_sauce");
        await driver.wait(until.urlContains("inventory.html"),10000
        );

        const pageTitle = await loginPage.readPageTitle();

        assert.strictEqual(
            pageTitle,
            "Products",
            "Login should navigate to Products page"
        );

        await checkVisual("TC_LOGIN_01");
    });

    it("TC_LOGIN_02 : Invalid Username(Negative)", async function () {

        await loginPage.performLogin("invalid_user", "secret_sauce");
        const errorMessage = await loginPage.readErrorNotification();
        assert.strictEqual(
            errorMessage,
            "Epic sadface: Username and password do not match any user in this service",
            "Invalid username should display an error message"
        );

        await checkVisual("TC_LOGIN_02");
    });

    it("TC_LOGIN_03 : Wrong Password(Negative)", async function () {
        await loginPage.performLogin("standard_user", "wrong_password");
        const errorMessage = await loginPage.readErrorNotification();

        assert.strictEqual(
            errorMessage,
            "Epic sadface: Username and password do not match any user in this service",
            "Wrong password should display an error message"
        );

        await checkVisual("TC_LOGIN_03");
    });

    it("TC_LOGIN_04 : Locked Out User(Negative)", async function () {
        await loginPage.performLogin("locked_out_user", "secret_sauce");
        const errorMessage = await loginPage.readErrorNotification();

        assert.strictEqual(
            errorMessage,
            "Epic sadface: Sorry, this user has been locked out.",
            "Locked out user should display an error message"
        );

        await checkVisual("TC_LOGIN_04");
    });

});
