describe('Teste completo', () => {
  it('Cenário de teste completo', () => {

    cy.visit("https://estudante-2019.github.io/sisteminha2/")
    cy.wait(1000)

    cy.get('#nome1').type('Ronaldo')
    cy.get('#email1').type('ronaldo123@gmail.com')
    cy.contains('Salvar').click()

    cy.get('#nome1').type('Joao')
    cy.get('#email1').type('joao123@gmail.com')
    cy.contains('Salvar').click()

    cy.contains('Soma').click()

    cy.get('#n1').type('60')
    cy.get('#n2').type('7')
    cy.contains('Calcular').click()

    cy.contains('IMC').click()
    cy.get('#peso').type('70')
    cy.get('#altura').type('1.75')
    cy.contains('button:visible', 'Calcular').click()

});
});