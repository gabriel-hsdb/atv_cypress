describe('Teste completo', () => {
  it('Cenário de teste completo', () => {

    cy.visit("https://estudante-2019.github.io/teste_formulario/")
    cy.wait(1000)

    cy.get('#login').type('ronaldo')
    cy.get('#nome').type('ronaldo')
    cy.get('#email').type('ronaldo@gmail.com')
    cy.get('#senha').type('ronaldinhocapudo123')
    cy.get('input[type="date"]').type('1990-11-11')
    cy.get('#telefone').type('40028922')
    cy.get('#cidade').type('ronaldopolis')
    cy.get('#estado').type('santo ronaldo')
    cy.get('#obs').type('é o ronaldo bb')
    cy.contains('Enviar').click()





});
});