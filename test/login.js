const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

describe("Login Automation - Belajar Bareng", function () {

    let driver;

    this.timeout(30000);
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

        // Input username
        await driver.findElement(By.id("username")).sendKeys("belajarbareng");
        // Input password
        await driver.findElement(By.id("password")).sendKeys("belajarbareng");
        // klik tombol button
        await driver.findElement(By.id("sign-in-submit")).click();

        await driver.wait(async function () {
            return !(await driver.getCurrentUrl())
                .includes("/login");
        }, 10000);

        // Assert login sukses
        const currentUrl = await driver.getCurrentUrl();
        assert.ok(!currentUrl.includes("/login"),"Login should be successful");
        console.log("Login successful!");
    });

});
