
const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

describe("Add User Automation - Belajar Bareng", function () {
    this.timeout(30000);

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

        // Buka web belajar bareng
        await driver.get("https://belajar-bareng.onrender.com/");
        // Login
        await driver.wait(
            until.elementLocated(By.id("username")),
            10000
        );

        // input username
        await driver.findElement(By.id("username")).sendKeys("belajarbareng");
        // input password
        await driver.findElement(By.id("password")).sendKeys("belajarbareng");
        // Klik tombol login
        await driver.findElement(By.id("sign-in-submit")).click();

        await driver.wait(
            until.urlIs("https://belajar-bareng.onrender.com/"),
            15000
        );
        console.log("Login successful!");

        // Tombol add locatornya pake ID
        const addButton = await driver.wait(
            until.elementLocated(By.id("add-user-button")),
            10000
        );
        await addButton.click();
        // user tile locatornya pake ID
        const addTitle = await driver.wait(
            until.elementLocated(By.id("add-user-title")),
            10000
        );

        // Assert : Memastikan text "Add Users" tampil
        assert.strictEqual(await addTitle.getText(),"Add Users");

        //nama otomatis random mencegah datanya duplikat
        const letters = "abcdefghijklmnopqrstuvwxyz";
        const username = "u" + Array.from(
            { length: 7 },
            () => letters[Math.floor(Math.random() * letters.length)]
        ).join("");
        const age = "25";

        console.log("Generated username:", username);
        console.log("Generated age:", age);

        // isi form input data users
        const usernameInput = await driver.findElement(By.id("add-username"));
        const ageInput = await driver.findElement(By.id("add-user-age"));
        await usernameInput.clear();
        await usernameInput.sendKeys(username);
        await ageInput.clear();
        await ageInput.sendKeys(age);

        // Assert : Verifikasi data users
        assert.strictEqual(
            await usernameInput.getAttribute("value"),
            username,
            "Username input should match"
        );

        assert.strictEqual(
            await ageInput.getAttribute("value"),
            age,
            "Age input should match"
        );

        // Submit user
        await driver.findElement(
            By.id("submit-new-user")
        ).click();

        console.log("User submitted!");

        await driver.sleep(2000);
        console.log("Current URL:", await driver.getCurrentUrl());
        console.log(
            "Page text after submit:",
            (await driver.findElement(By.css("body")).getText()).slice(0, 1000)
        );

        // tombol list lokatornya pke ID
        const listButton = await driver.findElement(
            By.id("add-user-list-button")
        );
        await listButton.click();
        console.log("List button clicked!");t
        const usersList = await driver.wait(
            until.elementLocated(By.id("users-list")),
            15000
        );

        await driver.wait(
            until.elementIsVisible(usersList),
            10000
        );

        // 10. Verify user
        const users = await driver.findElements(
            By.css("#users-list .user-item")
        );
        console.log("Total users displayed:", users.length);

        let userFound = false;

        for (const user of users) {
            const userText = await user.getText();

            console.log("User data:", userText);

            if (
                userText.includes(username) &&
                userText.includes("Age: " + age)
            ) {
                userFound = true;
                break;
            }
        }

        assert.strictEqual(
            userFound,
            true,
            "New user should appear in the user list"
        );

        console.log("Add User verification successful!");
    });
});
