
// mengambil describe dan it (kalau di playwright yang saya gunakan seperti test)
const { describe, it } = require("mocha");
const { expect } = require("chai");

let token;

// wadah untuk pengelompokan
describe("API Automation Testing", function () {

    // Test 1 : Login
    it("Valid Login", async function () {
        const response = await fetch(
            "https://belajar-bareng.onrender.com/api/login",
            {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    username: "belajarbareng",
                    password: "belajarbareng"
                })
            }
        );
        // Membaca response body
        const data = await response.json();
        // Assertion 1 : Validasi HTTP status
        expect(response.status).to.equal(200);
        // Assertion 2 : Validasi response body
        expect(data.message).to.equal("Login successful");
        // Simpan token dari response Login
        token = data.token;
        // mengeprint bearer token
        // saya matikan printnya, token tidak boleh sembarangan di tampilkan
        // console.log("Token tersimpan:", token);
    });

    // Test 2 : Get User
    it("Get User", async function () {
        const response = await fetch(
            "https://belajar-bareng.onrender.com/api/users",
            {
                method: "GET",
                headers: {"Content-Type": "application/json",authorization: `Bearer ${token}`}
            }
        );
        // Membaca response body
        const data = await response.json();
        // Assertion 1 : Validasi HTTP status
        expect(response.status).to.equal(200);
        // Assertion 2 : Validasi response body
        expect(data.users).to.be.an("array");
    });

    // Test 3 : Add User Positive
    it("Add User Positive", async function () {
        // input data
        const newUser = {
            // menambahkan date now untuk menghindari data duplikat
            username: `dirfasa${Date.now()}`,
            age: "19"
        };

        const response = await fetch(
            "https://belajar-bareng.onrender.com/api/add-user",
            {
                method: "POST",
                headers: {"Content-Type": "application/json",authorization: `Bearer ${token}`},
                body: JSON.stringify(newUser)
            }
        );
        // Membaca response body
        const data = await response.json();
        // Assertion 1 : Validasi HTTP status
        expect(response.status).to.equal(201);
        // Assertion 2 : Validasi response body
        expect(data).to.include({
            status: 201,
            username: newUser.username,
            age: newUser.age,
            message: `User successfully added, Hi ${newUser.username}!`
        });
    });

    // Test 4 : Add User Negative
    it("Add User Negative", async function () {
        // Data user dengan username kosong
        const newUser = {
            username: "",
            age: "19"
        };

        const response = await fetch(
            "https://belajar-bareng.onrender.com/api/add-user",
            {
                method: "POST",
                headers: {"Content-Type": "application/json",authorization: `Bearer ${token}`},
                body: JSON.stringify(newUser)
            }
        );
        // Membaca response body
        const data = await response.json();
        // Assertion 1 : Validasi HTTP status
        expect(response.status).to.equal(400);
        // Assertion 2 : Validasi response body
        expect(data.error).to.equal("Missing username or age");
    });


});
