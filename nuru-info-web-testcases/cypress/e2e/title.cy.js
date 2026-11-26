 it('tests for the title ', () => {
    cy.visit('https://nuruinformationalwebsite-1.vercel.app/');
   
    
    cy.location('protocol').should('eq', 'https:');   
    cy.location('hostname').should('eq', 'nuruinformationalwebsite-1.vercel.app');     
    cy.location('pathname').should('eq', '/');     
    cy.title().should('exist');     
    cy.title().should('not.be.empty');     
    cy.document().should('exist');     
    cy.document().should('have.property', 'charset', 'UTF-8');     
    cy.get('html').should('exist');     
    cy.get('html').should('have.attr', 'lang'); 
 });