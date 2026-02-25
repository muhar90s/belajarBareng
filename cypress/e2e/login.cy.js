describe("Login Feature", () => {
  it("User should be success login with valid credential", () => {
    cy.visit("https://belajar-bareng.onrender.com/"); // atau URL halaman

    // Fill Username and Password
    cy.get('[data-testid="username-input"]').type("admin");
    cy.get('[data-testid="password-input"]').type("admin");

    // Button
    cy.get('[data-testid="login-button"]').click();

    // Assert H2 appear
    cy.get("h2").should("be.visible");

    // Assert link is changes
    cy.url().should("include", "/users");
  });
  it("User should be falied login with invalid credential", () => {
    let errorActualText;
    cy.visit("https://belajar-bareng.onrender.com/"); // atau URL halaman

    // Fill Username and Password
    cy.get('[data-testid="username-input"]').type("admin");
    cy.get('[data-testid="password-input"]').type("adminxxx");

    // Button
    cy.get('[data-testid="login-button"]').click();

    // Assert pop up error
    cy.get('[data-testid="toast-item-error-login"]').should("be.visible");

    // Assert error message
    cy.get('[data-testid="toast-item-error-login"]')
      .invoke("text")
      .then((text) => {
        errorActualText = text.trim();
        cy.log(`Stored text: ${errorActualText}`);
        expect(errorActualText).to.equal("Invalid username or password!");
      });
  });
});
