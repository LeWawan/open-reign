describe('Responsive - Mobile (390x844)', () => {
  beforeEach(() => {
    cy.viewport(390, 844)
    cy.clearLocalStorage()
    cy.visit('/')
  })

  it('affiche tous les elements du titre sans scroll horizontal', () => {
    cy.get('.title-screen').should('be.visible')
    cy.get('.title').should('be.visible')
    cy.get('.btn-primary').should('be.visible')
    cy.document().then((doc) => {
      expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth)
    })
  })

  it('affiche le jeu sans scroll horizontal', () => {
    cy.get('.btn-primary').click()
    cy.get('.game-screen').should('be.visible')
    cy.document().then((doc) => {
      expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth)
    })
  })

  it('garde la carte de swipe dans les limites du viewport', () => {
    cy.get('.btn-primary').click()
    cy.get('.swipe-card').then(($card) => {
      const rect = $card[0].getBoundingClientRect()
      expect(rect.left).to.be.at.least(0)
      expect(rect.right).to.be.at.most(390)
      expect(rect.top).to.be.at.least(0)
      expect(rect.bottom).to.be.at.most(844)
    })
  })

  it('les jauges ne debordent pas de leur conteneur', () => {
    cy.get('.btn-primary').click()
    cy.get('.gauges').then(($gauges) => {
      const containerRect = $gauges[0].getBoundingClientRect()
      cy.get('.gauge').each(($gauge) => {
        const gaugeRect = $gauge[0].getBoundingClientRect()
        expect(gaugeRect.left).to.be.at.least(containerRect.left - 1)
        expect(gaugeRect.right).to.be.at.most(containerRect.right + 1)
      })
    })
  })
})

describe('Responsive - Tablette (768x1024)', () => {
  beforeEach(() => {
    cy.viewport(768, 1024)
    cy.clearLocalStorage()
    cy.visit('/')
  })

  it('affiche le titre correctement', () => {
    cy.get('.title-screen').should('be.visible')
    cy.get('.title').should('be.visible')
    cy.get('.btn-primary').should('be.visible')
  })

  it('affiche le jeu sans scroll horizontal', () => {
    cy.get('.btn-primary').click()
    cy.get('.game-screen').should('be.visible')
    cy.document().then((doc) => {
      expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth)
    })
  })

  it('affiche tous les elements du jeu', () => {
    cy.get('.btn-primary').click()
    cy.get('.gauge').should('have.length', 4)
    cy.get('.info-bar').should('be.visible')
    cy.get('.swipe-card').should('be.visible')
    cy.get('.choices').should('be.visible')
  })
})

describe('Responsive - Desktop (1280x720)', () => {
  beforeEach(() => {
    cy.viewport(1280, 720)
    cy.clearLocalStorage()
    cy.visit('/')
  })

  it('affiche le titre centre', () => {
    cy.get('.title-screen').should('be.visible')
    cy.get('.title').should('be.visible')
  })

  it('le jeu est centre avec une largeur max', () => {
    cy.get('.btn-primary').click()
    cy.get('.game-screen').should('be.visible')

    // The swipe card should have a max-width of 340px
    cy.get('.swipe-card').then(($card) => {
      const width = $card[0].getBoundingClientRect().width
      expect(width).to.be.at.most(340)
    })
  })

  it('pas de scroll horizontal sur desktop', () => {
    cy.get('.btn-primary').click()
    cy.document().then((doc) => {
      expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth)
    })
  })

  it('la carte de swipe reste dans le viewport', () => {
    cy.get('.btn-primary').click()
    cy.get('.swipe-card').then(($card) => {
      const rect = $card[0].getBoundingClientRect()
      expect(rect.left).to.be.at.least(0)
      expect(rect.right).to.be.at.most(1280)
      expect(rect.top).to.be.at.least(0)
      expect(rect.bottom).to.be.at.most(720)
    })
  })
})
