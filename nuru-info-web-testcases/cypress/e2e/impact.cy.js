describe('Nuru Impact Section Complete Style and Format Validation', () => {
  beforeEach(() => {
    cy.visit('https://nuruinformationalwebsite-1.vercel.app/')

    cy.contains('h2', /Our Impact/i)
      .should('be.visible')
      .closest('section, div[class*="section"]')
      .scrollIntoView();
  });

  it('should verify card structures, layout sizing, and typography color values', () => {
    cy.contains('h2', /Our Impact/i)
      .closest('section, div[class*="section"]')
      .each(($card) => {

        cy.wrap($card).should('be.visible');

        cy.wrap($card).then(($el) => {
          const styles = window.getComputedStyle($el[0]);
          expect(styles.display).to.be.oneOf(['flex', 'grid', 'block']);

          const width = parseFloat(styles.width);
          expect(width).to.be.greaterThan(0);
        });

        cy.wrap($card).within(() => {
          cy.get('img, svg, i, [class*="icon"]').should('exist').and('be.visible');

          cy.get('h3, h4, [class*="title"], [class*="stat"]')
            .should('exist')
            .and('be.visible')
            .then(($header) => {
              const styles = window.getComputedStyle($header[0]);
              const fontSize = parseFloat(styles.fontSize);
              expect(fontSize).to.be.greaterThan(14);
              expect(styles.color).to.not.equal('rgba(255, 255, 255,1)');
            });

          cy.get('p, [class*="description"]')
            .should('exist')
            .and('be.visible')
            .then(($para) => {
              const styles = window.getComputedStyle($para[0]);
              expect(parseFloat(styles.lineHeight)).to.be.greaterThan(0);
            });
        });
      });
  });
});
