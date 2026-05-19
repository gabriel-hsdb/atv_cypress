describe('Teste completo', () => {
  it('Cenário de teste completo', () => {

    cy.visit("https://estudante-2019.github.io/drone/")
    cy.wait(1000)

    for (let i = 0; i < 18; i++) {
        cy.get('#btnDireita').click()
    }

    for (let i = 0; i < 8; i++) {
        cy.get('#btnBaixo').click()
    }

});
});