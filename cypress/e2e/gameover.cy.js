describe('Game Over', () => {
  beforeEach(() => {
    cy.clearLocalStorage()
  })

  it('affiche l\'écran de game over quand une jauge tombe à 0', () => {
    cy.visit('/')
    cy.get('.btn-primary').click()

    // Jouer jusqu'au game over (max 100 tours pour éviter une boucle infinie)
    const playTurn = (remaining) => {
      if (remaining <= 0) return

      cy.get('body').then(($body) => {
        if ($body.find('.gameover-screen').length > 0) {
          return // Game over atteint
        }
        if ($body.find('.swipe-card').length > 0) {
          // Toujours swiper à gauche pour drainer les jauges plus vite
          cy.get('body').type('{leftArrow}')
          cy.wait(400)
          playTurn(remaining - 1)
        }
      })
    }

    playTurn(100)

    cy.get('.gameover-screen', { timeout: 60000 }).should('be.visible')
    cy.get('.gameover-title').should('contain', 'FIN DE PARTIE')
  })

  it('affiche le texte de game over', () => {
    cy.visit('/')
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

    cy.get('.gameover-reason', { timeout: 60000 }).should('not.be.empty')
  })

  it('affiche les statistiques de fin', () => {
    cy.visit('/')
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

    cy.get('.gameover-stats', { timeout: 60000 }).should('be.visible')
    cy.get('.stat-value').should('have.length', 2)
    cy.get('.stat-label').eq(0).should('contain', 'tours')
    cy.get('.stat-label').eq(1).should('contain', 'survivants')
  })

  it('permet de recommencer après un game over', () => {
    cy.visit('/')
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
    cy.get('.btn-primary').click()

    cy.get('.game-screen').should('be.visible')
    cy.get('.info-item').eq(1).should('contain', 'Jour 0')
  })

  it('affiche un texte de game over non vide et coherent', () => {
    cy.visit('/')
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

    cy.get('.gameover-reason', { timeout: 60000 }).invoke('text').then((text) => {
      expect(text.trim()).to.have.length.greaterThan(5)
      // The reason should contain actual words, not just whitespace or symbols
      expect(text.trim()).to.match(/[a-zA-ZÀ-ÿ]{2,}/)
    })
  })

  it('relance directement en jeu apres game over sans ecran titre', () => {
    cy.visit('/')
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
    cy.get('.btn-primary').click()

    // After clicking Recommencer, it should go straight to game, NOT back to title
    cy.get('.game-screen').should('be.visible')
    cy.get('.title-screen').should('not.exist')
  })

  it('supprime la sauvegarde après un game over', () => {
    cy.visit('/')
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

    cy.get('.gameover-screen', { timeout: 60000 }).should('be.visible')

    cy.getAllLocalStorage().then((storage) => {
      const save = storage['http://localhost:5173']?.['open-reign-save']
      expect(save).to.not.exist
    })
  })
})
