it('tests for the body', () => {

  cy.visit('https://nuruinformationalwebsite-1.vercel.app/')

  cy.get('h1,h2').should('exist');
  cy.get('h1,h2').first().should('be.visible');
  cy.get('h1,h2').first().invoke('text').should('not.be.empty');
  cy.get('h1,h2').first().should('have.css', 'font-size');
  cy.get('h1,h2').first().should('have.css', 'font-family');
  cy.get('h1,h2').first().should('have.css', 'color');
  cy.get('h1,h2').first().should('have.css', 'font-weight');
  cy.get('h1,h2').first().should('have.css', 'line-height');
  cy.get('h2, h1').first().parent().should('exist');
  cy.get('h2, h1').first().invoke('text').should('have.length.at.least', 2);

  cy.get('p').should('exist');
  cy.get('p').first().should('be.visible');
  cy.get('p').first().should('have.css', 'color');
  cy.get('p').first().should('have.css', 'font-size');
  cy.get('p').first().invoke('text').should('have.length.at.least', 3);


  cy.get('body').should('not.contain', '404 Not Found');
  cy.get('body').should('not.contain', 'Internal Server Error');
  cy.get('body').should('not.contain', 'Error 500');
  cy.get('body').should('not.contain', 'Failed to compile');
  cy.get('body').should('have.css', 'background-color');
  cy.get('body').should('have.css', 'color');
  cy.get('body').should('exist');
  cy.get('body').should('be.visible');
  cy.get('body').should('not.have.attr', 'hidden');


  cy.get('html').should('not.have.css', 'visibility', 'hidden');
  cy.get('html').should('not.have.css', 'opacity', '0');

});

it('test the buttons', () => {
  cy.visit('https://nuruinformationalwebsite-1.vercel.app/')
  cy.contains('a, button', 'Get Started')
    .should('have.attr', 'href', '#contact');
  cy.window().its('scrollY').should('eq', 0);
  cy.contains('a, button', 'Get Started').click();
  cy.get('#contact').should('be.visible');

  cy.contains('a, button', 'Learn More')
    .should('have.attr', 'href', '#about');
  cy.contains('a, button', 'Learn More').click();
  cy.get('#about').should('be.visible');


});


