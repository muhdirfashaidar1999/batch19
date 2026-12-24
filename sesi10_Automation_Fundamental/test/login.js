const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

describe("Login Automation - Belajar Bareng", function () {

    let driver;

    before(async function () {driver = await new Builder()
        .forBrowser("chrome")
        .build();
    });

    beforeEach(async function () {
        await driver.manage().deleteAllCookies();
        await driver.get("https://belajar-bareng.onrender.com/");
        await driver.executeScript(`localStorage.clear();sessionStorage.clear();`);
        await driver.navigate().refresh();
        await driver.wait(until.elementLocated(By.id("username")),10000);
    });

    it("Test_Login_01(Positif) : Valid username dan password", async function () {
        await driver.findElement(By.id("username")).sendKeys("belajarbareng");
        await driver.findElement(By.id("password")).sendKeys("belajarbareng");
        await driver.findElement(By.id("sign-in-submit")).click();
        await driver.wait(async function () {
            return !(await driver.getCurrentUrl()).includes("/login");
        }, 10000);
        const currentUrl = await driver.getCurrentUrl();
        assert.ok(!currentUrl.includes("/login"),"Login berhasil");
    });

    it("Test_Login_02(Negatif): Username salah", async function () {
        await driver.findElement(By.id("username")).sendKeys("dirfashaidar");
        await driver.findElement(By.id("password")).sendKeys("belajarbareng");
        await driver.findElement(By.id("sign-in-submit")).click();

        await driver.wait(async function () {
            const text = await driver.findElement(By.tagName("body")).getText();
            return text.includes("Invalid username!");
        }, 5000);

        const pageText = await driver.findElement(By.tagName("body")).getText();
        assert.ok(pageText.includes("Invalid username!"),"Pesan error harus muncul ketika username salah");
    });

    it("Test_Login_03(Negatif): Password salah", async function () {
        await driver.findElement(By.id("username")).sendKeys("belajarbareng");
        await driver.findElement(By.id("password")).sendKeys("mancingwader");
        await driver.findElement(By.id("sign-in-submit")).click();

        await driver.wait(async function () {
            const text = await driver.findElement(By.tagName("body")).getText();
            return text.includes("Invalid username or password!");
        }, 5000);

        const pageText = await driver.findElement(By.tagName("body")).getText();
        assert.ok(pageText.includes("Invalid username or password!"),
        "Pesan error harus muncul ketika password salah"
        );
    });

    it("Test_Login_04(Negatif): Username kosong", async function () {

        await driver.findElement(By.id("password")).sendKeys("belajarbareng");
        await driver.findElement(By.id("sign-in-submit")).click();

        const username = await driver.findElement(By.id("username"));
        const isInvalid = await driver.executeScript(
            "return arguments[0].validity.valueMissing",
            username
        );

        assert.strictEqual(
            isInvalid,
            true,
            "Username harus diisi"
        );
    });

    it("Test_Login_05(Negatif): Password kosong", async function () {
        await driver.findElement(By.id("username")).sendKeys("belajarbareng");
        await driver.findElement(By.id("sign-in-submit")).click();
        const password = await driver.findElement(By.id("password"));
        const isInvalid = await driver.executeScript("return arguments[0].validity.valueMissing",password);

        assert.strictEqual(
            isInvalid,
            true,
            "Password harus diisi"
        );
    });

    it("Test_Login_06(Negatif): Username dan Password kosong", async function () {
        await driver.findElement(By.id("sign-in-submit")).click();
        const username = await driver.findElement(By.id("username"));
        const password = await driver.findElement(By.id("password"));
        const usernameInvalid = await driver.executeScript(
            "return arguments[0].validity.valueMissing",
            username
        );
        const passwordInvalid = await driver.executeScript(
            "return arguments[0].validity.valueMissing",
            password
        );
        assert.strictEqual(
            usernameInvalid,
            true,
            "Username harus diisis"
        );
        assert.strictEqual(
            passwordInvalid,
            true,
            "Password harus diisi"
        );
    });

    afterEach(async function () {
        console.log("Test case selesai");
    });

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

});