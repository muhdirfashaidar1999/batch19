const { By } = require("selenium-webdriver");

const loginElement = {
    pageUrl: "https://www.saucedemo.com/",

    selectors:{
        inputUsername: By.css("#user-name"),
        inputPassword: By.css("#password"),
        submitLogin: By.css("#login-button"),
        notificationError: By.css("[data-test='error']")
    }
};

module.exports = loginElement;
