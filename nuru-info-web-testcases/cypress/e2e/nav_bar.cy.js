it('tests for the navbar', () => {

  cy.visit('https://nuruinformationalwebsite-1.vercel.app/')


  cy.get('nav').should('not.contain', 'Application Error');
  cy.get('nav').should('exist');
  cy.get('nav').should('be.visible');
  cy.get('nav').should('have.css', 'width');
  cy.get('nav').should('have.css', 'display');
  cy.get('nav').find('p, div, span').should('have.length.at.least', 1);
  cy.get('nav').invoke('text').should('not.be.empty');
  cy.get('nav').should('have.css', 'background-color');
  cy.get('nav').should('have.css', 'color');
  cy.get('nav').should('have.css', 'font-family');
  cy.get('nav').should('have.css', 'font-size');
  cy.get('nav').parent().should('exist');

  cy.get('img').first().should('exist');
  cy.get('img').first().should('be.visible');
  cy.get('img').first().should('have.attr', 'src').and('not.be.empty');
  cy.get('img').first().should('have.attr', 'alt');
  cy.get('img').first().invoke('height').should('be.gt', 0);
  cy.get('img').first().should('have.css', 'max-width');


  cy.get('header nav a, main a').filter('[href*="/"], a').then(($links) => {
    let activeRouteElement = $links.eq(0);
    if ($links.length > 1) {
      activeRouteElement = $links.eq(1);
    }
    cy.wrap(activeRouteElement).should('exist');
    cy.wrap(activeRouteElement).should('be.visible');
    cy.wrap(activeRouteElement).should('not.have.attr', 'disabled');
    cy.wrap(activeRouteElement).invoke('text').should('not.be.empty');
    cy.wrap(activeRouteElement).should('have.css', 'color');
    cy.wrap(activeRouteElement).click();
  });


});


