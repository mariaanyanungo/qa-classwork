it('tests for the footer', () => {

  cy.visit('https://nuruinformationalwebsite-1.vercel.app/')

cy.get('footer').should('not.contain', 'Application Error'); 
cy.get('footer').should('exist'); 
cy.get('footer').should('be.visible'); 
cy.get('footer').should('have.css', 'width');
cy.get('footer').should('have.css', 'display'); 
cy.get('footer').find('p, div, span').should('have.length.at.least', 1); 
cy.get('footer').find('p, div, span').first().should('be.visible')
cy.get('footer').should('not.have.css', 'z-index', '-1'); 
cy.get('footer').should('have.css', 'background-color'); 
cy.get('footer').should('have.css', 'color'); 
cy.get('footer').should('have.css', 'text-align'); 
cy.get('footer').should('have.css', 'font-family'); 
cy.get('footer').should('have.css', 'font-size'); 
cy.get('footer').invoke('text').should('not.be.empty'); 

});

