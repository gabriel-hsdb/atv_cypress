describe('Teste completo', () => {
  it('Cenário de teste completo', () => {

    cy.visit("https://estudante-2019.github.io/login1/")
    cy.wait(1000)
    cy.get('.link').eq(0).click()
    cy.get('#createEmail').type('ronaldo123@gmail.com')
    cy.get('#createSenha').type('ronaldo123')
    cy.get('#registro').click()
    cy.on('window:confirm', () => true)
    cy.get('#loginEmail').type('ronaldo123@gmail.com')
    cy.get('#loginSenha').type('ronaldo123')
    cy.contains('Entrar').click()
    cy.wait(1000)
    cy.contains('Sair').click()

  });
});