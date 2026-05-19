describe('Teste completo', () => {
  it('Cenário de teste completo', () => {

    cy.visit("https://estudante-2019.github.io/frozen/")
    cy.wait(1000)

    cy.get('#para_tela_2').click()
    cy.wait(500)
    cy.get('#para_tela_3').click()
    cy.wait(500)
    cy.get('#olaf1').click()
    cy.wait(500)
    cy.get('#olaf2').click()
    cy.wait(500)
    cy.get('#olaf3').click()
    cy.wait(500)
    cy.get('#olaf4').click()
    cy.wait(500)
    cy.get('#olaf5').click()
    cy.wait(500)
    cy.get('#para_tela_4').click()
    cy.wait(500)
    cy.get('#para_tela_5').click()

});
});