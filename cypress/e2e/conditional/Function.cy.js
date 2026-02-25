import {
  generateRandomEmail,
  login,
  generateUmur,
} from "../../support/function";

describe("Case Gado-Gado", () => {
  it(`Login test tanpa Function`, () => {
    cy.visit("https://www.saucedemo.com/");
    // Isi form login
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    // Assertion
    cy.url().should("include", "/inventory.html");
  });

  it("Berhasil login dengan user standar, dengan function dari Cypress", () => {
    cy.loginSauceDemo(); // default standard_user
    cy.url().should("include", "/inventory.html");
  });

  it("Gagal login dengan user tidak valid, dengan function dari Cypress", () => {
    cy.loginSauceDemo("invalid_user", "wrong_password");
    cy.get('[data-test="error"]').should("be.visible");
  });

  it("Check function Generate email (Declaration Function)", () => {
    cy.visit("https://belajar-bareng.onrender.com/");

    const email = generateRandomEmail();

    cy.get('[data-testid="username-input"]').type(email);
  });

  it("Check function Random Umur (Expression Function)", () => {
    cy.visit("https://belajar-bareng.onrender.com/");

    const umur = generateUmur();
    cy.get('[data-testid="username-input"]').type(umur.toString());
  });

  it("Login with Function, (Arrow Function)", () => {
    login("standard_user", "secret_sauce");
    cy.url().should("include", "/inventory.html");
  });
});
