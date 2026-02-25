/// <reference types="cypress" />



describe('Nilai Ujian', () => {

  it('If else, dengan nilai ujian', () => {
    cy.visit('http://127.0.0.1:5500/cypress/e2e/conditional/halaman.html')
    let kkm = 75
    cy.get('#output').invoke('text').then((nilai) => {
      cy.log('Isi teks:', nilai)
      if (nilai >= kkm) {
        cy.log("Selamat, kamu lulus!")
      } else {
        cy.log("Maaf anda harus remedial")
      }
    })
  })

  it('If else if else, dengan nilai ujian', () => {
    cy.visit('http://127.0.0.1:5500/cypress/e2e/conditional/halaman.html')
    let kkm = 75
    cy.get('#output').invoke('text').then((nilai) => {
      cy.log('Isi teks:', nilai)
      if (nilai >= kkm) {
        cy.log("Selamat, kamu lulus!")
      } else if (nilai > 60) {
        cy.log("Nilai kamu B!")
      } else if (nilai > 50) {
        cy.log("Nilai kamu C!")
      } else {
        cy.log("Kamu Remedial!")
      }
    })
  })
})

