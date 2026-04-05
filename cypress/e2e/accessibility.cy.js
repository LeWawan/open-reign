describe('Accessibilite', () => {
  beforeEach(() => {
    cy.clearLocalStorage()
    cy.visit('/')
  })

  it('la page a l\'attribut lang="fr"', () => {
    cy.get('html').should('have.attr', 'lang', 'fr')
  })

  it('les boutons du titre sont focusables', () => {
    cy.get('.btn-primary').focus().should('have.focus')
  })

  it('les boutons ont un texte visible non vide', () => {
    cy.get('.btn-primary').invoke('text').then((text) => {
      expect(text.trim()).to.have.length.greaterThan(0)
    })
  })

  it('le texte de la carte est lisible et visible', () => {
    cy.get('.btn-primary').click()
    cy.get('.card-text').should('be.visible')
    cy.get('.card-text').invoke('text').then((text) => {
      expect(text.trim()).to.have.length.greaterThan(0)
    })
  })

  it('navigation complete au clavier sans souris', () => {
    // Focus and activate the "Nouvelle Partie" button with keyboard
    cy.get('.btn-primary').focus()
    cy.get('.btn-primary').should('have.focus')

    // Press Enter to start the game
    cy.focused().type('{enter}')
    cy.get('.game-screen').should('be.visible')

    // Play a turn with keyboard (arrow keys)
    cy.get('body').type('{rightArrow}')
    cy.wait(400)
    cy.get('.info-item').eq(1).should('contain', 'Jour 1')

    // Play another turn
    cy.get('body').type('{leftArrow}')
    cy.wait(400)
    cy.get('.info-item').eq(1).should('contain', 'Jour 2')
  })

  it('le bouton Continuer est focusable quand il existe', () => {
    // Start and play a turn to create a save
    cy.get('.btn-primary').click()
    cy.get('body').type('{rightArrow}')
    cy.wait(400)

    // Go back to title
    cy.visit('/')
    cy.get('.btn-secondary').should('be.visible')
    cy.get('.btn-secondary').focus().should('have.focus')
  })

  it('les labels des jauges sont lisibles', () => {
    cy.get('.btn-primary').click()
    cy.get('.gauge-label').each(($label) => {
      const text = $label.text().trim()
      expect(text).to.have.length.greaterThan(0)
    })
  })

  it('le bouton Recommencer est focusable apres game over', () => {
    cy.get('.btn-primary').click()

    const playTurn = (remaining) => {
      if (remaining <= 0) return
      cy.get('body').then(($body) => {
        if ($body.find('.gameover-screen').length > 0) return
        if ($body.find('.swipe-card').length > 0) {
          cy.get('body').type('{leftArrow}')
          cy.wait(400)
          playTurn(remaining - 1)
        }
      })
    }

    playTurn(100)

    cy.get('.btn-primary', { timeout: 60000 }).should('contain', 'Recommencer')
    cy.get('.btn-primary').focus().should('have.focus')

    // Can restart with Enter key
    cy.focused().type('{enter}')
    cy.get('.game-screen').should('be.visible')
  })

  it('les choix de la carte sont visibles et non vides', () => {
    cy.get('.btn-primary').click()
    cy.get('.choice--left .choice-text').invoke('text').then((text) => {
      expect(text.trim()).to.have.length.greaterThan(0)
    })
    cy.get('.choice--right .choice-text').invoke('text').then((text) => {
      expect(text.trim()).to.have.length.greaterThan(0)
    })
  })
})
