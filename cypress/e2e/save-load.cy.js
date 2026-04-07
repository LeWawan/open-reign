describe('Sauvegarde et chargement', () => {
  beforeEach(() => {
    cy.clearLocalStorage()
  })

  it('sauvegarde automatiquement après un choix', () => {
    cy.visit('/')
    cy.get('.btn-primary').click()

    cy.get('body').type('{rightArrow}')
    cy.wait(400)

    cy.getAllLocalStorage().then((storage) => {
      const save = storage['http://localhost:5173']?.['open-reign-save']
      expect(save).to.exist
      const parsed = JSON.parse(save)
      expect(parsed.turn).to.equal(1)
    })
  })

  it('affiche le bouton Continuer quand une sauvegarde existe', () => {
    cy.visit('/')
    cy.get('.btn-primary').click()
    cy.get('body').type('{rightArrow}')
    cy.wait(400)

    cy.visit('/')
    cy.get('.btn-secondary').should('contain', 'Continuer')
  })

  it('charge la sauvegarde en cliquant Continuer', () => {
    cy.visit('/')
    cy.get('.btn-primary').click()

    // Jouer 3 tours
    cy.get('body').type('{rightArrow}')
    cy.wait(400)
    cy.get('body').type('{leftArrow}')
    cy.wait(400)
    cy.get('body').type('{rightArrow}')
    cy.wait(400)

    // Revenir à l'accueil et continuer
    cy.visit('/')
    cy.get('.btn-secondary').click()

    cy.get('.game-screen').should('be.visible')
    cy.get('.info-item').eq(1).should('contain', 'Jour 3')
  })

  it('sauvegarde les valeurs des jauges correctement', () => {
    cy.visit('/')
    cy.get('.btn-primary').click()

    // Play 2 turns
    cy.get('body').type('{rightArrow}')
    cy.wait(400)
    cy.get('body').type('{leftArrow}')
    cy.wait(400)

    // Wait for gauge animation to settle
    cy.wait(500)
    // Read gauge values from the DOM
    const gaugeValues = []
    cy.get('.gauge-value').each(($el) => {
      gaugeValues.push(parseInt($el.text(), 10))
    }).then(() => {
      cy.getAllLocalStorage().then((storage) => {
        const save = storage['http://localhost:5173']?.['open-reign-save']
        expect(save).to.exist
        const parsed = JSON.parse(save)
        expect(parsed.gauges.supplies).to.equal(gaugeValues[0])
        expect(parsed.gauges.resources).to.equal(gaugeValues[1])
        expect(parsed.gauges.discretion).to.equal(gaugeValues[2])
        expect(parsed.gauges.wellbeing).to.equal(gaugeValues[3])
      })
    })
  })

  it('affiche Continuer apres un refresh de la page', () => {
    cy.visit('/')
    cy.get('.btn-primary').click()
    cy.get('body').type('{rightArrow}')
    cy.wait(400)

    // Reload the page (not cy.visit which may clear state differently)
    cy.reload()
    cy.get('.btn-secondary').should('contain', 'Continuer')
  })

  it('supprime le bouton Continuer quand le localStorage est vide', () => {
    // First create a save
    cy.visit('/')
    cy.get('.btn-primary').click()
    cy.get('body').type('{rightArrow}')
    cy.wait(400)

    cy.visit('/')
    cy.get('.btn-secondary').should('contain', 'Continuer')

    // Clear localStorage and revisit
    cy.clearLocalStorage()
    cy.visit('/')
    cy.get('.btn-secondary').should('not.exist')
  })

  it('une nouvelle partie remet les compteurs à zero', () => {
    cy.visit('/')
    cy.get('.btn-primary').click()

    cy.get('body').type('{rightArrow}')
    cy.wait(400)
    cy.get('body').type('{rightArrow}')
    cy.wait(400)

    // Revenir et lancer une nouvelle partie
    cy.visit('/')
    cy.get('.btn-primary').click()

    cy.get('.info-item').eq(1).should('contain', 'Jour 0')
    cy.get('.gauge-value').eq(0).should('contain', '60%')
  })
})
