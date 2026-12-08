/// <reference types="Cypress" />

describe('Pizza-online', () => {
  it('täyttää tilaustiedot, valitsee pizzan ja tarkistaa hinnan', () => {
    // 1. Avataan tilaussivu
    cy.visit('https://tiko.jamk.fi/~imjar/fronttiper/esimteht/pizza_anim/');

    // 2. Täytetään nimi ja tarkistetaan kentän arvo
    cy.get('#nimi').type('Jere Kotamäki').should('have.value', 'Jere Kotamäki');

    // 3. Täytetään puhelinnumero ja tarkistetaan se
    cy.get('#puhelin').type('0401234567').should('have.value', '0401234567');

    // 4. Täytetään sähköposti ja tarkistetaan se
    cy.get('#sposti').type('jereek@hotmail.fi').should('have.value', 'jereek@hotmail.fi');

    // 5. Valitaan pizzan koko näkyvän tekstin perusteella
    cy.get('#koko').select('Suuri');
    cy.get('#koko option:selected').should('have.text', 'Suuri');

    // 6. Valitaan Normaalipohja
    cy.get('#Normaali').check().should('be.checked');

    // 7. Valitaan täytteiksi kinkku ja ananas
    cy.get('#Salami').check().should('be.checked');
    cy.get('#Ananas').check().should('be.checked');

    // 8. Tarkistetaan Maksa tilaus -napin yläpuolella oleva loppusumma
    cy.contains('p', /^Hinta:/).should('have.text', 'Hinta: 12.50 e');
  });
});