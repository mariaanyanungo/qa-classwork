describe('Sign Up Form', () => {
  it('allows a user to sign up with name and email', () => {
    cy.visit('/signup')

    cy.get('#name').type('John Doe')
    cy.get('#email').type('john.doe@example.com')

    cy.get('button[type="submit"]').click()

    cy.contains('Sign up successful')
      .should('be.visible')
  })
})