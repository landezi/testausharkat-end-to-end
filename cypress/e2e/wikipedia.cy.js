/// <reference types="Cypress" />

describe('Wikipedia', () => {
  it('hakee wikipediasta Jamkia, näyttää kampukset otsikon ja vaihtaa kielen englanniksi', () => {
    // 1. Avaa suomenkielisen Wikipedian
    cy.viewport(1280, 800);
    cy.visit('https://fi.wikipedia.org/wiki/Wikipedia:Etusivu');

    // 2. Kirjoitetaan hakukenttään Jamk ja painetaan enter
    cy.get('#searchInput').type('Jamk{enter}');

    // 3. Tarkistetaan, että päädyttiin Jamkin artikkeliin
    cy.location('pathname').should(
      'eq',
      '/wiki/Jyv%C3%A4skyl%C3%A4n_ammattikorkeakoulu'
    );

    // 4. Rullataan Kampukset-otsikon kohdalle
    cy.contains('h2', 'Kampukset').scrollIntoView();

    // 5. Tarkistetaan, että otsikko näkyy
    cy.contains('h2', 'Kampukset').should('be.visible');

    // 6. Odotetaan viisi sekuntia
    cy.wait(5000);

    // 7. Avataan kielivalikko ja valitaan englanti
    cy.get('#p-lang-btn-checkbox').click();
    cy.get('a[hreflang="en"]').filter(':visible').first().click();

    // 8. Tarkistetaan englanninkielisen artikkelin osoite
    cy.origin('https://en.wikipedia.org', () => {
      cy.location('pathname').should(
        'eq',
        '/wiki/JAMK_University_of_Applied_Sciences'
      );
    });
  });
});