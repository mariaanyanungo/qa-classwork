describe('Contact Form Submissions', () => {
  beforeEach(() => {
    
    cy.visit('https://nuruinformationalwebsite-1.vercel.app/');
  });

  it('successfully fills out and submits the entire form', () => {
    cy.get('input[placeholder*="Name"], [id*="name"], input[name="name"]')
      .should('be.visible')
      .type('Jane Doe');

    cy.get('input[type="email"], [id*="email"], input[name="email"]')
      .should('be.visible')
      .type('jane.doe@example.com');

    cy.get('input[type="text"], [id*="notes"], input[name="notes"]')
      .should('be.visible')
      .last()
      .type('E waste');

    cy.get('textarea[placeholder*="Message"], [id*="message"], textarea[name="message"]')
      .should('be.visible')
      .type('Hello, I would like to inquire about your professional services.');

    cy.get('input[type="email"]').should('have.value', 'jane.doe@example.com');

    cy.contains('button', /send|submit/i)
      .should('be.enabled')
      .click();
  });
  
   it('should block submission when form inputs are blank', () => {
    cy.get('#contact').scrollIntoView();
    cy.contains('button, input[type="submit"]', 'Send Message').click();
    cy.get('input[name="name"], input[placeholder*="Name"], #name').then(($input) => {
    expect($input[0].validationMessage).to.equal('Please fill out this field.');
    });
});

it('should block submission and flag the message field when it is left blank', () => {
  cy.get('#contact').scrollIntoView();

  cy.get('input[name="name"], input[placeholder*="Name"], #name').type('Jane Doe');
  cy.get('input[type="email"], input[placeholder*="Email"]').type('jane@example.com');
  cy.get('input[name="subject"], input[placeholder*="Subject"]').type('Partnership Inquiry');

  cy.contains('button, input[type="submit"]', 'Send Message').click();

  cy.get('textarea, [placeholder*="Message"]').then(($textarea) => {
    const validity = $textarea[0].validity;
    
    expect(validity.valid).to.be.false;
    expect(validity.valueMissing).to.be.true;
    expect($textarea[0].validationMessage).to.include('Please fill out this field');
  });
});


it('should block submission and flag the subject field when it is left blank', () => {
  cy.get('#contact').scrollIntoView();

  cy.get('input[name="name"], input[placeholder*="Name"], #name').type('Jane Doe');
  cy.get('input[type="email"], input[placeholder*="Email"]').type('jane@example.com');
  cy.get('textarea, [placeholder*="Message"]').type('Facing challenges with disposal');

  cy.contains('button, input[type="submit"]', 'Send Message').click();

  cy.get('input[name="subject"], input[placeholder*="Subject"]').then(($input) => {
    expect($input[0].validationMessage).to.include('Please fill out this field');
  })
});

it('should block submission and flag the email field when it is left blank', () => {
  cy.get('#contact').scrollIntoView();

  cy.get('input[name="name"], input[placeholder*="Name"], #name').type('Jane Doe');
  cy.get('input[name="subject"], input[placeholder*="Subject"]').type('Partnership Inquiry');
  cy.get('textarea, [placeholder*="Message"]').type('Facing challenges with disposal');

  cy.contains('button, input[type="submit"]', 'Send Message').click();

  cy.get('input[type="email"], input[placeholder*="Email"]').then(($input) => {
  
    expect($input[0].validationMessage).to.include('Please fill out this field');
  });
});
it('should block submission and flag the name field when it is left blank', () => {
  cy.get('#contact').scrollIntoView();

  cy.get('input[type="email"], input[placeholder*="Email"]').type('jane@gmail.com');
  cy.get('input[name="subject"], input[placeholder*="Subject"]').type('Partnership Inquiry');
  cy.get('textarea, [placeholder*="Message"]').type('Facing challenges with disposal');

  cy.contains('button, input[type="submit"]', 'Send Message').click();

  cy.get('input[name="name"], input[placeholder*="Name"], #name').then(($input) => {
    expect($input[0].validationMessage).to.include('Please fill out this field');
  });
});



});
