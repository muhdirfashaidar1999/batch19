const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

describe("Login With a Valid Credential", function () {

    let driver;

    before(async function () {
        driver = await new Builder()
        .forBrowser("chrome")
        .build();
    });

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it("Should login successfully with valid credentials", async function () {

        await driver.get("https://belajar-bareng.onrender.com/");
        await driver.findElement(By.id("username")).sendKeys("belajarbareng");
        await driver.findElement(By.id("password")).sendKeys("belajarbareng");
        await driver.findElement(By.id("sign-in-submit")).click();
        await driver.wait(async function () {return !(await driver.getCurrentUrl()).includes("/login");}, 10000);

        const currentUrl = await driver.getCurrentUrl();

        assert.ok(
            !currentUrl.includes("/login"),
            "Login should be successful"
        );
    });

});
