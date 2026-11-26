it('checks if the main page scrolls down', () => {
  cy.visit('https://nuruinformationalwebsite-1.vercel.app/');

  cy.scrollTo('bottom');

  cy.window().its('scrollY').should('be.greaterThan', 0);
});

it('clicks the button and verifies the expected outcome', () => {
  cy.visit('https://nuruinformationalwebsite-1.vercel.app/');

    cy.contains( /get started/i).click();
    cy.contains(/learn more/i).click();
});
