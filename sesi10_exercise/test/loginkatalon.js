// Kerja kelompok : Erlangga & Dirfas
const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

describe("CURA Healthcare Website", function () {
    let driver;

    before(async function () {driver = await new Builder()
        .forBrowser("chrome")
        .build();
    });

    beforeEach(async function () {
        await driver.get("https://katalon-demo-cura.herokuapp.com/");

        let menuSideBar = await driver.wait(until.elementLocated(By.id("menu-toggle")),10000);
        await menuSideBar.click();
        let menuLogin = await driver.findElement(By.css('a[href="profile.php#login"]'));
        await menuLogin.click();

        await driver.wait(
            until.elementLocated(By.id("txt-username")),
            10000
        );

        let usernameInput = await driver.findElement(By.id("txt-username"));
        await usernameInput.sendKeys("John Doe");
        let passwordInput = await driver.findElement(By.id("txt-password"));
        await passwordInput.sendKeys("ThisIsNotAPassword");
        let tombolLogin = await driver.findElement(By.id("btn-login"));
        await tombolLogin.click();

        await driver.wait(
            until.elementLocated(By.id("btn-book-appointment")),
            10000
        );
    });

    it("Success Login", async function () {
        let appointment = await driver.wait(
            until.elementLocated(
                By.xpath("//button[@id='btn-book-appointment']")
            ),
            10000
        )
    });

    afterEach(async function () {
        await driver.manage().deleteAllCookies();
    });
  
    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });
});
