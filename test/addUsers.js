
const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

describe("Add User", function () {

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

    it("Should add a new user and verify it in the list", async function () {
        await driver.get("https://belajar-bareng.onrender.com/");
        await driver.wait(until.elementLocated(By.id("username")),10000);
        await driver.findElement(By.id("username")).sendKeys("belajarbareng");
        await driver.findElement(By.id("password")).sendKeys("belajarbareng");
        await driver.findElement(By.id("sign-in-submit")).click();
        await driver.wait(until.urlIs("https://belajar-bareng.onrender.com/"),15000);
        const addButton = await driver.wait(until.elementLocated(By.id("add-user-button")),10000);
        await addButton.click();

        const addTitle = await driver.wait(until.elementLocated(By.id("add-user-title")),10000);
        assert.strictEqual(await addTitle.getText(),"Add Users");

        const letters = "abcdefghijklmnopqrstuvwxyz";
        const username = "u" + Array.from(
            { length: 7 },
            () => letters[Math.floor(Math.random() * letters.length)]
        ).join("");

        const age = "25";

        const usernameInput = await driver.findElement(
            By.id("add-username")
        );

        const ageInput = await driver.findElement(
            By.id("add-user-age")
        );

        await usernameInput.clear();
        await usernameInput.sendKeys(username);

        await ageInput.clear();
        await ageInput.sendKeys(age);

        assert.strictEqual(await usernameInput.getAttribute("value"),username,
        "Username input should match"
        );

        assert.strictEqual(await ageInput.getAttribute("value"),age,
        "Age input should match"
        );

        await driver.findElement(By.id("submit-new-user")).click();

        await driver.sleep(2000);
        const listButton = await driver.findElement(By.id("add-user-list-button"));
        await listButton.click();
        const usersList = await driver.wait(until.elementLocated(By.id("users-list")),15000);
        await driver.wait(until.elementIsVisible(usersList),10000);
        const users = await driver.findElements(By.css("#users-list .user-item"));
        let userFound = false;
        for (const user of users) {const userText = await user.getText();

            if (
                userText.includes(username) &&
                userText.includes("Age: " + age)
            ) {
                userFound = true;
                break;
            }
        }

        assert.strictEqual(userFound,true,"New user should appear in the user list");

    });

});
