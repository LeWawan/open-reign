describe('Écran titre', () => {
  beforeEach(() => {
    cy.clearLocalStorage()
    cy.visit('/')
  })

  it('affiche le titre du jeu', () => {
    cy.get('.title').should('contain', 'OPEN REIGN')
  })

  it('affiche le sous-titre', () => {
    cy.get('.subtitle').should('contain', 'France, 2035')
  })

  it('affiche le tagline', () => {
    cy.get('.tagline').should('contain', 'Survivez. Choisissez. Recommencez.')
  })

  it('affiche le ASCII art du camp', () => {
    cy.get('.camp-art').should('be.visible')
  })

  it('affiche le bouton Nouvelle Partie', () => {
    cy.get('.btn-primary').should('contain', 'Nouvelle Partie')
  })

  it('ne montre pas le bouton Continuer sans sauvegarde', () => {
    cy.get('.btn-secondary').should('not.exist')
  })

  it('affiche le hint de swipe', () => {
    cy.get('.footer-hint').should('contain', 'Swipez')
  })

  it('lance une nouvelle partie en cliquant', () => {
    cy.get('.btn-primary').click()
    cy.get('.game-screen').should('be.visible')
  })

  it('fait disparaitre le titre apres clic sur Nouvelle Partie', () => {
    cy.get('.title-screen').should('be.visible')
    cy.get('.btn-primary').click()
    cy.get('.title-screen').should('not.exist')
  })

  it('ne genere pas de scroll sur le viewport mobile', () => {
    // The default viewport is 390x844 (set in cypress.config.js)
    cy.document().then((doc) => {
      expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth)
      expect(doc.documentElement.scrollHeight).to.be.at.most(doc.documentElement.clientHeight + 1)
    })
  })
})
