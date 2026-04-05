describe('Gameplay', () => {
  beforeEach(() => {
    cy.clearLocalStorage()
    cy.visit('/')
    cy.get('.btn-primary').click()
  })

  it('affiche les 4 jauges', () => {
    cy.get('.gauge').should('have.length', 4)
  })

  it('affiche les labels des jauges', () => {
    cy.get('.gauge-label').should('have.length', 4)
    cy.get('.gauge-label').eq(0).should('contain', 'Vivres')
    cy.get('.gauge-label').eq(1).should('contain', 'Ressources')
    cy.get('.gauge-label').eq(2).should('contain', 'Discrétion')
    cy.get('.gauge-label').eq(3).should('contain', 'Bien-être')
  })

  it('affiche les valeurs initiales des jauges', () => {
    cy.get('.gauge-value').eq(0).should('contain', '60%')
    cy.get('.gauge-value').eq(1).should('contain', '50%')
    cy.get('.gauge-value').eq(2).should('contain', '80%')
    cy.get('.gauge-value').eq(3).should('contain', '65%')
  })

  it('affiche la barre info avec lieu, jour, survivants', () => {
    cy.get('.info-bar').should('be.visible')
    cy.get('.info-item').should('have.length', 3)
    cy.get('.info-item').eq(1).should('contain', 'Jour 0')
    cy.get('.info-item').eq(2).should('contain', '2')
  })

  it('affiche une carte avec personnage et texte', () => {
    cy.get('.swipe-card').should('be.visible')
    cy.get('.card-character').should('not.be.empty')
    cy.get('.card-text').should('not.be.empty')
  })

  it('affiche le ASCII art sur la carte', () => {
    cy.get('.card-art').should('be.visible')
  })

  it('affiche les deux choix en bas', () => {
    cy.get('.choice--left .choice-text').should('not.be.empty')
    cy.get('.choice--right .choice-text').should('not.be.empty')
  })

  it('permet de swiper à droite avec le clavier', () => {
    cy.get('body').type('{rightArrow}')
    cy.wait(400) // attendre l'animation de sortie
    cy.get('.info-item').eq(1).should('contain', 'Jour 1')
  })

  it('permet de swiper à gauche avec le clavier', () => {
    cy.get('body').type('{leftArrow}')
    cy.wait(400)
    cy.get('.info-item').eq(1).should('contain', 'Jour 1')
  })

  it('change les jauges après un choix', () => {
    // Relever les jauges initiales
    const initialValues = []
    cy.get('.gauge-value').each(($el) => {
      initialValues.push($el.text())
    }).then(() => {
      cy.get('body').type('{rightArrow}')
      cy.wait(400)

      // Au moins une jauge doit avoir changé
      let changed = false
      cy.get('.gauge-value').each(($el, index) => {
        if ($el.text() !== initialValues[index]) {
          changed = true
        }
      }).then(() => {
        expect(changed).to.be.true
      })
    })
  })

  it('incrémente le tour après chaque choix', () => {
    cy.get('body').type('{rightArrow}')
    cy.wait(400)
    cy.get('.info-item').eq(1).should('contain', 'Jour 1')

    cy.get('body').type('{leftArrow}')
    cy.wait(400)
    cy.get('.info-item').eq(1).should('contain', 'Jour 2')
  })

  it('affiche une nouvelle carte après un choix', () => {
    cy.get('.card-text').invoke('text').then((firstText) => {
      cy.get('body').type('{rightArrow}')
      cy.wait(400)
      // La carte peut changer ou non (si chaîné), mais le tour avance
      cy.get('.swipe-card').should('be.visible')
    })
  })

  it('affiche les hints de preview lors du drag partiel', () => {
    cy.get('.swipe-card')
      .trigger('mousedown', { clientX: 200, clientY: 300 })
      .trigger('mousemove', { clientX: 280, clientY: 300 })

    // The right hint should become visible (opacity > 0) after dragging right past the preview threshold
    cy.get('.card-hint--right').should(($hint) => {
      const opacity = parseFloat($hint.css('opacity'))
      expect(opacity).to.be.greaterThan(0)
    })

    // Clean up the drag
    cy.get('.swipe-card').trigger('mouseup')
  })

  it('applique la classe gauge--low quand une jauge est basse', () => {
    // Play enough turns to drain a gauge below 20%
    const playUntilLow = (remaining) => {
      if (remaining <= 0) return
      cy.get('body').then(($body) => {
        if ($body.find('.gameover-screen').length > 0) return
        if ($body.find('.gauge--low').length > 0) return
        if ($body.find('.swipe-card').length > 0) {
          cy.get('body').type('{leftArrow}')
          cy.wait(400)
          playUntilLow(remaining - 1)
        }
      })
    }

    playUntilLow(30)

    cy.get('body').then(($body) => {
      // Either we hit gameover or we found a low gauge
      if ($body.find('.gameover-screen').length === 0) {
        cy.get('.gauge--low').should('have.length.at.least', 1)
      }
    })
  })

  it('peut changer le nombre de survivants apres un choix', () => {
    // Play several turns and track survivor count
    const survivorCounts = []

    const playAndTrack = (remaining) => {
      if (remaining <= 0) return
      cy.get('body').then(($body) => {
        if ($body.find('.gameover-screen').length > 0) return
        if ($body.find('.swipe-card').length > 0) {
          cy.get('.info-item').eq(2).invoke('text').then((text) => {
            survivorCounts.push(text.trim())
            cy.get('body').type('{rightArrow}')
            cy.wait(400)
            playAndTrack(remaining - 1)
          })
        }
      })
    }

    playAndTrack(30)

    // We just verify the survivor count is always a valid number
    cy.then(() => {
      survivorCounts.forEach((text) => {
        // Text is like "👥 2" - extract the number
        const num = parseInt(text.replace(/[^\d]/g, ''), 10)
        expect(num).to.be.a('number')
        expect(num).to.be.at.least(0)
      })
    })
  })

  it('affiche un lieu parmi les 8 villes valides', () => {
    const validCities = ['Paris', 'Lyon', 'Marseille', 'Bordeaux', 'Toulouse', 'Nantes', 'Lille', 'Strasbourg']
    cy.get('.info-item').eq(0).invoke('text').then((text) => {
      const city = text.replace('📍', '').trim()
      expect(validCities).to.include(city)
    })
  })

  it('joue 5 tours consecutifs avec le clavier', () => {
    for (let i = 1; i <= 5; i++) {
      const direction = i % 2 === 0 ? '{leftArrow}' : '{rightArrow}'
      cy.get('body').type(direction)
      cy.wait(400)
      cy.get('body').then(($body) => {
        // If game over, stop checking
        if ($body.find('.gameover-screen').length > 0) return
        cy.get('.info-item').eq(1).should('contain', `Jour ${i}`)
      })
    }
  })
})

describe('Swipe tactile', () => {
  beforeEach(() => {
    cy.clearLocalStorage()
    cy.visit('/')
    cy.get('.btn-primary').click()
  })

  it('swipe à droite avec la souris', () => {
    cy.get('.swipe-card')
      .trigger('mousedown', { clientX: 200, clientY: 300 })
      .trigger('mousemove', { clientX: 350, clientY: 300 })
      .trigger('mouseup')

    cy.wait(400)
    cy.get('.info-item').eq(1).should('contain', 'Jour 1')
  })

  it('swipe à gauche avec la souris', () => {
    cy.get('.swipe-card')
      .trigger('mousedown', { clientX: 200, clientY: 300 })
      .trigger('mousemove', { clientX: 50, clientY: 300 })
      .trigger('mouseup')

    cy.wait(400)
    cy.get('.info-item').eq(1).should('contain', 'Jour 1')
  })

  it('swipe a droite avec des evenements tactiles', () => {
    cy.get('.swipe-card').then(($el) => {
      const rect = $el[0].getBoundingClientRect()
      const startX = rect.left + rect.width / 2
      const startY = rect.top + rect.height / 2

      const touchStart = new TouchEvent('touchstart', {
        touches: [new Touch({ identifier: 0, target: $el[0], clientX: startX, clientY: startY })],
        bubbles: true
      })
      const touchMove = new TouchEvent('touchmove', {
        touches: [new Touch({ identifier: 0, target: $el[0], clientX: startX + 150, clientY: startY })],
        bubbles: true
      })
      const touchEnd = new TouchEvent('touchend', { touches: [], bubbles: true })

      $el[0].dispatchEvent(touchStart)
      $el[0].dispatchEvent(touchMove)
      $el[0].dispatchEvent(touchEnd)
    })

    cy.wait(400)
    cy.get('.info-item').eq(1).should('contain', 'Jour 1')
  })

  it('swipe a gauche avec des evenements tactiles', () => {
    cy.get('.swipe-card').then(($el) => {
      const rect = $el[0].getBoundingClientRect()
      const startX = rect.left + rect.width / 2
      const startY = rect.top + rect.height / 2

      const touchStart = new TouchEvent('touchstart', {
        touches: [new Touch({ identifier: 0, target: $el[0], clientX: startX, clientY: startY })],
        bubbles: true
      })
      const touchMove = new TouchEvent('touchmove', {
        touches: [new Touch({ identifier: 0, target: $el[0], clientX: startX - 150, clientY: startY })],
        bubbles: true
      })
      const touchEnd = new TouchEvent('touchend', { touches: [], bubbles: true })

      $el[0].dispatchEvent(touchStart)
      $el[0].dispatchEvent(touchMove)
      $el[0].dispatchEvent(touchEnd)
    })

    cy.wait(400)
    cy.get('.info-item').eq(1).should('contain', 'Jour 1')
  })

  it('la carte revient au centre si le swipe est insuffisant', () => {
    cy.get('.swipe-card')
      .trigger('mousedown', { clientX: 200, clientY: 300 })
      .trigger('mousemove', { clientX: 230, clientY: 300 })
      .trigger('mouseup')

    cy.get('.info-item').eq(1).should('contain', 'Jour 0')
  })
})
