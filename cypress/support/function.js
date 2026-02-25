// Declaration Function
export function generateRandomEmail() {
  return `user_${Date.now()}@gmail.com`;
}

// Arrow Function
export const login = (username, password) => {
  cy.visit("https://www.saucedemo.com/");
  cy.get('[data-test="username"]').type(username);
  cy.get('[data-test="password"]').type(password);
  cy.get('[data-test="login-button"]').click();
};

// Expression Function
export const generateUmur = function () {
  return Math.floor(Math.random() * 99) + 1;
};
