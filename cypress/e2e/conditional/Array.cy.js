const users = [
    { username: 'standard_user', password: 'secret_sauce', expectSuccess: true },
    { username: 'locked_out_user', password: 'secret_sauce', expectSuccess: false },
    { username: 'problem_user', password: 'secret_sauce', expectSuccess: true },
    { username: 'invalid_user', password: 'salah_password', expectSuccess: false }
];


describe('Login Test SauceDemo dengan array', () => {
    users.forEach((user) => {
        it(`Login test untuk ${user.username}`, () => {
            cy.visit('https://www.saucedemo.com/');

            // Isi form login
            cy.get('[data-test="username"]').type(user.username);
            cy.get('[data-test="password"]').type(user.password);
            cy.get('[data-test="login-button"]').click();

            if (user.expectSuccess) {
                // Berhasil login, seharusnya redirect ke halaman inventori
                cy.url().should('include', '/inventory.html');
                cy.get('#react-burger-menu-btn').click();

            } else {
                // Gagal login, tetap di halaman login dan muncul error
                cy.get('[data-test="error"]').should('be.visible');

            }
        });

    });

});
