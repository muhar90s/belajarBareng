describe("Validasi status pesanan dari UI", () => {
  it("Validasi tampilan status dengan switch-case", () => {
    cy.visit("http://127.0.0.1:5500/cypress/e2e/conditional/status.html"); // atau URL halaman

    cy.get("#statusBox")
      .invoke("text")
      .then((text) => {
        const statusText = text.trim();

        switch (statusText) {
          case "Menunggu konfirmasi":
            cy.log("Status: pending");
            break;
          case "Sedang diproses":
            cy.log("Status: processing");
            break;
          case "Pesanan selesai":
            cy.log("Status: delivered");
            break;
          case "Pesanan dibatalkan":
            cy.log("Status: cancelled");
            break;
          default:
            throw new Error(`Teks status tidak dikenali: "${statusText}"`);
        }
        // new line
        // user click on that status
      });
  });
});
