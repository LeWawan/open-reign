import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

// --- Mocks must be before imports ---

vi.mock('../src/data/scenarios/early.md?raw', () => ({ default: `---
id: e1
character: A
phase: early
weight: 5
---
Early card.

> **left**: L
> supplies: -10

> **right**: R
> supplies: +10

===

---
id: e2
character: B
phase: early
weight: 5
conditions:
  minSurvivors: 5
---
Need survivors.

> **left**: L
> wellbeing: -5

> **right**: R
> wellbeing: +5

===

---
id: e_chain1
character: D
phase: early
weight: 5
---
Chain start.

> **left**: L
> supplies: -5
> next: e_chain2

> **right**: R
> supplies: +5

===

---
id: e_chain2
character: D
phase: early
weight: 1
---
Chain follow.

> **left**: L
> wellbeing: -5

> **right**: R
> wellbeing: +5

===

---
id: e_gameover_choice
character: E
phase: early
weight: 5
---
Dangerous.

> **left**: L
> supplies: -5

> **right**: R
> gameover: Vous etes mort.

===

---
id: e_identical
character: F
phase: early
weight: 3
---
An unavoidable event.

> **left**: Accepter
> discretion: -5
> wellbeing: -5

> **right**: Accepter
> discretion: -5
> wellbeing: -5
` }))

vi.mock('../src/data/scenarios/mid.md?raw', () => ({ default: `---
id: m1
character: M
phase: mid
weight: 5
---
Mid card.

> **left**: L
> resources: -10

> **right**: R
> resources: +10
` }))

vi.mock('../src/data/scenarios/late.md?raw', () => ({ default: `---
id: l1
character: L
phase: late
weight: 5
---
Late card.

> **left**: L
> discretion: -10

> **right**: R
> discretion: +10
` }))

vi.mock('../src/data/scenarios/gameover.md?raw', () => ({ default: `---
id: go_supplies
character: N
phase: gameover
conditions:
  gauge: supplies
---
Famine.

> **left**: F
> supplies: 0

> **right**: F
> supplies: 0

===

---
id: go_resources
character: N
phase: gameover
conditions:
  gauge: resources
---
No resources.

> **left**: F
> resources: 0

> **right**: F
> resources: 0

===

---
id: go_discretion
character: N
phase: gameover
conditions:
  gauge: discretion
---
Camp discovered.

> **left**: F
> discretion: 0

> **right**: F
> discretion: 0

===

---
id: go_wellbeing
character: N
phase: gameover
conditions:
  gauge: wellbeing
---
Desertion.

> **left**: F
> wellbeing: 0

> **right**: F
> wellbeing: 0
` }))

// --- Test suite ---

describe('gameStore (advanced)', () => {
  let store

  beforeEach(async () => {
    setActivePinia(createPinia())
    const { useGameStore } = await import('../src/stores/gameStore.js')
    store = useGameStore()
    localStorage.clear()
    vi.restoreAllMocks()
  })

  // Helper: create a neutral card that does nothing and won't trigger game over
  function setNeutralCard() {
    store.currentCard = {
      id: 'neutral',
      character: 'X',
      phase: 'early',
      weight: 1,
      conditions: {},
      text: 'Neutral.',
      choices: {
        left: { text: 'L', effects: {}, next: null },
        right: { text: 'R', effects: {}, next: null },
      },
    }
  }

  // ---------------------------------------------------------------
  // 1. Card Drawing & Weighted Selection
  // ---------------------------------------------------------------
  describe('Card Drawing & Weighted Selection', () => {
    beforeEach(() => {
      store.startGame()
    })

    it('drawCard() only draws cards matching current phase', () => {
      store.turn = 0 // early phase
      store.drawCard()
      expect(store.currentCard.phase).toBe('early')

      store.turn = 20 // mid phase
      store.drawCard()
      expect(store.currentCard.phase).toBe('mid')

      store.turn = 40 // late phase
      store.drawCard()
      expect(store.currentCard.phase).toBe('late')
    })

    it('drawCard() skips cards in usedCardIds', () => {
      store.turn = 0
      // Mark all early cards except e1 as used
      store.usedCardIds.add('e_chain1')
      store.usedCardIds.add('e_gameover_choice')
      store.usedCardIds.add('e_chain2')
      store.usedCardIds.add('e_identical')
      // e2 requires minSurvivors: 5, so only e1 is eligible

      store.drawCard()
      expect(store.currentCard.id).toBe('e1')
    })

    it('drawCard() respects minSurvivors condition', () => {
      store.turn = 0
      store.survivors = 2 // e2 requires minSurvivors: 5

      // Draw many times and verify e2 is never drawn
      for (let i = 0; i < 50; i++) {
        store.drawCard()
        expect(store.currentCard.id).not.toBe('e2')
        store.usedCardIds.clear()
      }
    })

    it('drawCard() clears usedCardIds when no eligible cards left', () => {
      store.turn = 0

      // Mark all early cards as used
      const earlyIds = ['e1', 'e2', 'e_chain1', 'e_chain2', 'e_gameover_choice', 'e_identical']
      earlyIds.forEach(id => store.usedCardIds.add(id))

      store.drawCard()

      // usedCardIds should have been cleared (it recurses)
      // and a new card should be drawn
      expect(store.currentCard).not.toBeNull()
      expect(store.currentCard.phase).toBe('early')
    })

    it('drawCard() never returns a gameover card during normal play', () => {
      for (let phase = 0; phase < 3; phase++) {
        if (phase === 0) store.turn = 0
        else if (phase === 1) store.turn = 20
        else store.turn = 40

        for (let i = 0; i < 50; i++) {
          store.usedCardIds.clear()
          store.drawCard()
          expect(store.currentCard.phase).not.toBe('gameover')
        }
      }
    })

    it('cards with higher weight are more likely to be drawn', () => {
      store.turn = 0

      // Eligible: e1(5), e_chain1(5), e_gameover_choice(5), e_chain2(1), e_identical(3)
      // e2 requires minSurvivors 5
      // Mock random to hit a low value for first card
      vi.spyOn(Math, 'random').mockReturnValue(0.01)
      store.drawCard()
      const firstCardId = store.currentCard.id

      // Mock random to a high value to hit last card
      vi.restoreAllMocks()
      vi.spyOn(Math, 'random').mockReturnValue(0.99)
      store.usedCardIds.clear()
      store.drawCard()
      const lastCardId = store.currentCard.id

      // They should be different cards demonstrating weight-based selection
      expect(firstCardId).not.toBe(lastCardId)
    })
  })

  // ---------------------------------------------------------------
  // 2. Card Chaining
  // ---------------------------------------------------------------
  describe('Card Chaining', () => {
    beforeEach(() => {
      store.startGame()
    })

    it('choosing left on e_chain1 (next: e_chain2) sets currentCard to e_chain2', () => {
      const chain1 = store.allCards.find(c => c.id === 'e_chain1')
      store.currentCard = chain1

      // Left choice has next: e_chain2
      store.choose('left')

      expect(store.currentCard.id).toBe('e_chain2')
    })

    it('regular cards without next just draw a new card', () => {
      const e1 = store.allCards.find(c => c.id === 'e1')
      store.currentCard = e1

      store.choose('right') // right has no next
      // A new card should be drawn (not the same e1 since it is now used)
      expect(store.currentCard).not.toBeNull()
      expect(store.usedCardIds.has('e1')).toBe(true)
    })

    it('chaining to a non-existent card falls back to drawCard()', () => {
      store.currentCard = {
        id: 'test_bad_chain',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Bad chain.',
        choices: {
          left: { text: 'L', effects: {}, next: 'nonexistent_card_id' },
          right: { text: 'R', effects: {}, next: null },
        },
      }

      const drawSpy = vi.spyOn(store, 'drawCard')
      store.choose('left')

      expect(drawSpy).toHaveBeenCalled()
      expect(store.currentCard).not.toBeNull()
      expect(store.currentCard.id).not.toBe('test_bad_chain')
    })
  })

  // ---------------------------------------------------------------
  // 3. Game Over Mechanics
  // ---------------------------------------------------------------
  describe('Game Over Mechanics', () => {
    beforeEach(() => {
      store.startGame()
    })

    it('game over from gauge depletion uses gameover card text', () => {
      store.gauges.supplies = 5
      store.currentCard = {
        id: 'test_go_gauge',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Test.',
        choices: {
          left: { text: 'L', effects: { supplies: -50 }, next: null },
          right: { text: 'R', effects: {}, next: null },
        },
      }

      store.choose('left')

      expect(store.screen).toBe('gameover')
      expect(store.gameOverReason).toBe('Famine.')
    })

    it('game over from choice.gameover field uses that text', () => {
      const card = store.allCards.find(c => c.id === 'e_gameover_choice')
      store.currentCard = card

      store.choose('right') // right has gameover: "Vous etes mort."

      expect(store.screen).toBe('gameover')
      expect(store.gameOverReason).toBe('Vous etes mort.')
    })

    it('game over sets screen to gameover', () => {
      store.gauges.supplies = 1
      store.currentCard = {
        id: 'test_screen',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Test.',
        choices: {
          left: { text: 'L', effects: { supplies: -50 }, next: null },
          right: { text: 'R', effects: {}, next: null },
        },
      }

      store.choose('left')
      expect(store.screen).toBe('gameover')
    })

    it('game over clears save (localStorage)', () => {
      store.saveGame()
      expect(store.hasSave()).toBe(true)

      store.gauges.supplies = 1
      store.currentCard = {
        id: 'test_clearsave',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Test.',
        choices: {
          left: { text: 'L', effects: { supplies: -50 }, next: null },
          right: { text: 'R', effects: {}, next: null },
        },
      }

      store.choose('left')
      expect(store.hasSave()).toBe(false)
    })

    it('correct gameover card matching (go_supplies for supplies, go_discretion for discretion)', () => {
      store.gauges.supplies = 1
      store.currentCard = {
        id: 'test_match_supplies',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Test.',
        choices: {
          left: { text: 'L', effects: { supplies: -50 }, next: null },
          right: { text: 'R', effects: {}, next: null },
        },
      }

      store.choose('left')
      expect(store.gameOverReason).toBe('Famine.')

      // Reset and test discretion
      store.startGame()
      store.gauges.discretion = 1
      store.currentCard = {
        id: 'test_match_discretion',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Test.',
        choices: {
          left: { text: 'L', effects: { discretion: -50 }, next: null },
          right: { text: 'R', effects: {}, next: null },
        },
      }

      store.choose('left')
      expect(store.gameOverReason).toBe('Camp discovered.')
    })

    it('multiple gauges at 0: first found triggers', () => {
      // Set both supplies and wellbeing to low values
      store.gauges.supplies = 1
      store.gauges.wellbeing = 1
      store.currentCard = {
        id: 'test_multi',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Test.',
        choices: {
          left: { text: 'L', effects: { supplies: -50, wellbeing: -50 }, next: null },
          right: { text: 'R', effects: {}, next: null },
        },
      }

      store.choose('left')

      // supplies comes before wellbeing in the gauges object, so go_supplies triggers
      expect(store.gameOverReason).toBe('Famine.')
    })
  })

  // ---------------------------------------------------------------
  // 4. Identical Choices
  // ---------------------------------------------------------------
  describe('Identical Choices', () => {
    beforeEach(() => {
      store.startGame()
    })

    it('card with identical left/right works correctly', () => {
      const card = store.allCards.find(c => c.id === 'e_identical')
      store.currentCard = card

      // Both choices should have text "Accepter"
      expect(card.choices.left.text).toBe('Accepter')
      expect(card.choices.right.text).toBe('Accepter')

      // Choosing should not error
      store.choose('left')
      expect(store.turn).toBeGreaterThan(0)
    })

    it('both directions apply same effects', () => {
      const card = store.allCards.find(c => c.id === 'e_identical')

      // Test left
      store.currentCard = { ...card, choices: { ...card.choices } }
      const discretionBefore = store.gauges.discretion
      const wellbeingBefore = store.gauges.wellbeing
      store.choose('left')

      const discretionAfterLeft = store.gauges.discretion
      const wellbeingAfterLeft = store.gauges.wellbeing
      expect(discretionAfterLeft).toBe(discretionBefore - 5)
      expect(wellbeingAfterLeft).toBe(wellbeingBefore - 5)

      // Reset and test right
      store.startGame()
      const card2 = store.allCards.find(c => c.id === 'e_identical')
      store.currentCard = card2
      const discretionBefore2 = store.gauges.discretion
      const wellbeingBefore2 = store.gauges.wellbeing
      store.choose('right')

      expect(store.gauges.discretion).toBe(discretionBefore2 - 5)
      expect(store.gauges.wellbeing).toBe(wellbeingBefore2 - 5)
    })

    it('preview shows same effects for both directions', () => {
      const card = store.allCards.find(c => c.id === 'e_identical')
      store.currentCard = card

      store.showPreview('left')
      const leftEffects = { ...store.previewEffects }

      store.clearPreview()

      store.showPreview('right')
      const rightEffects = { ...store.previewEffects }

      expect(leftEffects).toEqual(rightEffects)
    })
  })

  // ---------------------------------------------------------------
  // 5. Discretion Gauge
  // ---------------------------------------------------------------
  describe('Discretion Gauge', () => {
    it('discretion starts at 80', () => {
      store.startGame()
      expect(store.gauges.discretion).toBe(80)
    })

    it('combat effects lower discretion correctly', () => {
      store.startGame()
      const discretionBefore = store.gauges.discretion

      store.currentCard = {
        id: 'test_combat',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Combat encounter.',
        choices: {
          left: { text: 'Fight', effects: { discretion: -15 }, next: null },
          right: { text: 'Flee', effects: { discretion: -5 }, next: null },
        },
      }

      store.choose('left')
      expect(store.gauges.discretion).toBe(discretionBefore - 15)
    })

    it('discretion at 0 triggers game over', () => {
      store.startGame()
      store.gauges.discretion = 1

      store.currentCard = {
        id: 'test_disc_go',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Exposed.',
        choices: {
          left: { text: 'L', effects: { discretion: -50 }, next: null },
          right: { text: 'R', effects: {}, next: null },
        },
      }

      store.choose('left')
      expect(store.gauges.discretion).toBe(0)
      expect(store.screen).toBe('gameover')
      expect(store.gameOverReason).toBe('Camp discovered.')
    })

    it('discretion effects are applied like other gauges', () => {
      store.startGame()

      // Use late card which has discretion effects
      store.turn = 40
      const l1 = store.allCards.find(c => c.id === 'l1')
      store.currentCard = l1

      const discretionBefore = store.gauges.discretion
      store.choose('right') // right: discretion +10
      expect(store.gauges.discretion).toBe(Math.min(100, discretionBefore + 10))
    })
  })

  // ---------------------------------------------------------------
  // 6. Location Randomization
  // ---------------------------------------------------------------
  describe('Location Randomization', () => {
    const VALID_LOCATIONS = [
      'Paris', 'Lyon', 'Marseille', 'Bordeaux',
      'Toulouse', 'Nantes', 'Lille', 'Strasbourg',
    ]

    it('startGame() sets a location from the valid cities', () => {
      store.startGame()
      expect(VALID_LOCATIONS).toContain(store.location)
    })

    it('multiple starts can produce different locations', () => {
      const locations = new Set()
      for (let i = 0; i < 50; i++) {
        store.startGame()
        locations.add(store.location)
      }
      expect(locations.size).toBeGreaterThan(1)
    })
  })

  // ---------------------------------------------------------------
  // 7. Save/Load Edge Cases
  // ---------------------------------------------------------------
  describe('Save/Load Edge Cases', () => {
    it('loadGame() returns false when no save', () => {
      store.loadScenarios()
      const result = store.loadGame()
      expect(result).toBe(false)
    })

    it('loadGame() returns false on corrupted JSON', () => {
      localStorage.setItem('open-reign-save', '{corrupted json!!!}')
      store.loadScenarios()
      const result = store.loadGame()
      expect(result).toBe(false)
    })

    it('loadGame() restores all state (4 gauges, turn, survivors, location)', () => {
      store.startGame()
      store.turn = 12
      store.survivors = 5
      store.gauges.supplies = 33
      store.gauges.resources = 44
      store.gauges.discretion = 22
      store.gauges.wellbeing = 55
      store.location = 'Lyon'
      store.usedCardIds.add('e1')
      store.usedCardIds.add('e_chain1')
      store.saveGame()

      // Reset state
      store.turn = 0
      store.survivors = 2
      store.gauges = { supplies: 60, resources: 50, discretion: 80, wellbeing: 65 }
      store.location = ''
      store.usedCardIds = new Set()

      const loaded = store.loadGame()
      expect(loaded).toBe(true)
      expect(store.turn).toBe(12)
      expect(store.survivors).toBe(5)
      expect(store.gauges.supplies).toBe(33)
      expect(store.gauges.resources).toBe(44)
      expect(store.gauges.discretion).toBe(22)
      expect(store.gauges.wellbeing).toBe(55)
      expect(store.location).toBe('Lyon')
      expect(store.usedCardIds.has('e1')).toBe(true)
      expect(store.usedCardIds.has('e_chain1')).toBe(true)
    })

    it('loadGame() falls back to drawCard if card ID not found', () => {
      store.startGame()
      store.currentCard = { id: 'nonexistent_saved_card' }
      store.saveGame()

      store.currentCard = null

      const loaded = store.loadGame()
      expect(loaded).toBe(true)
      // drawCard() should have been called and set a valid card
      expect(store.currentCard).not.toBeNull()
      expect(store.currentCard.id).not.toBe('nonexistent_saved_card')
    })

    it('hasSave()/clearSave() lifecycle', () => {
      store.startGame()
      store.saveGame()
      expect(store.hasSave()).toBe(true)

      store.clearSave()
      expect(store.hasSave()).toBe(false)
      expect(localStorage.getItem('open-reign-save')).toBeNull()
    })

    it('choose() auto-saves', () => {
      store.startGame()

      setNeutralCard()
      store.choose('left')

      expect(store.hasSave()).toBe(true)
      const saveData = JSON.parse(localStorage.getItem('open-reign-save'))
      expect(saveData.turn).toBe(1)
    })
  })

  // ---------------------------------------------------------------
  // 8. Gauge Edge Cases
  // ---------------------------------------------------------------
  describe('Gauge Edge Cases', () => {
    beforeEach(() => {
      store.startGame()
    })

    it('effects cannot push above 100', () => {
      store.gauges.supplies = 95
      store.currentCard = {
        id: 'test_cap',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Test.',
        choices: {
          left: { text: 'L', effects: { supplies: +50 }, next: null },
          right: { text: 'R', effects: {}, next: null },
        },
      }

      store.choose('left')
      expect(store.gauges.supplies).toBe(100)
    })

    it('effects cannot push below 0 (triggers game over)', () => {
      store.gauges.resources = 5
      store.currentCard = {
        id: 'test_floor',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Test.',
        choices: {
          left: { text: 'L', effects: { resources: -50 }, next: null },
          right: { text: 'R', effects: {}, next: null },
        },
      }

      store.choose('left')
      expect(store.gauges.resources).toBe(0)
      expect(store.screen).toBe('gameover')
    })

    it('survivors cannot go below 0', () => {
      store.survivors = 1
      store.currentCard = {
        id: 'test_surv_floor',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Test.',
        choices: {
          left: { text: 'L', effects: { survivors: -10 }, next: null },
          right: { text: 'R', effects: {}, next: null },
        },
      }

      store.choose('left')
      expect(store.survivors).toBe(0)
    })

    it('multiple effects applied simultaneously', () => {
      store.gauges.supplies = 50
      store.gauges.wellbeing = 50
      store.gauges.resources = 50

      store.currentCard = {
        id: 'test_multi_fx',
        character: 'X',
        phase: 'early',
        weight: 1,
        conditions: {},
        text: 'Test.',
        choices: {
          left: { text: 'L', effects: { supplies: -10, wellbeing: +15, resources: -20 }, next: null },
          right: { text: 'R', effects: {}, next: null },
        },
      }

      store.choose('left')
      expect(store.gauges.supplies).toBe(40)
      expect(store.gauges.wellbeing).toBe(65)
      expect(store.gauges.resources).toBe(30)
    })
  })

  // ---------------------------------------------------------------
  // 9. Getters
  // ---------------------------------------------------------------
  describe('Getters', () => {
    beforeEach(() => {
      store.startGame()
    })

    it('gaugeLabels returns correct French labels (Vivres, Ressources, Discretion, Bien-etre)', () => {
      expect(store.gaugeLabels).toEqual({
        supplies: 'Vivres',
        resources: 'Ressources',
        discretion: 'Discrétion',
        wellbeing: 'Bien-être',
      })
    })

    it('gaugeIcons returns correct emojis', () => {
      expect(store.gaugeIcons).toEqual({
        supplies: '🍞',
        resources: '🔧',
        discretion: '🤫',
        wellbeing: '💚',
      })
    })

    it('isGameOver false when all > 0, true when any = 0', () => {
      store.gauges = { supplies: 50, resources: 50, discretion: 50, wellbeing: 50 }
      expect(store.isGameOver).toBe(false)

      store.gauges = { supplies: 0, resources: 50, discretion: 50, wellbeing: 50 }
      expect(store.isGameOver).toBe(true)

      store.gauges = { supplies: 50, resources: 50, discretion: 50, wellbeing: 0 }
      expect(store.isGameOver).toBe(true)
    })

    it('gameOverGauge returns correct key', () => {
      store.gauges = { supplies: 50, resources: 50, discretion: 50, wellbeing: 50 }
      expect(store.gameOverGauge).toBeNull()

      store.gauges = { supplies: 0, resources: 50, discretion: 50, wellbeing: 50 }
      expect(store.gameOverGauge).toBe('supplies')

      store.gauges = { supplies: 50, resources: 50, discretion: 0, wellbeing: 50 }
      expect(store.gameOverGauge).toBe('discretion')

      store.gauges = { supplies: 50, resources: 50, discretion: 50, wellbeing: 0 }
      expect(store.gameOverGauge).toBe('wellbeing')
    })

    it('phase calculation based on turn', () => {
      store.turn = 0
      expect(store.phase).toBe('early')

      store.turn = 14
      expect(store.phase).toBe('early')

      store.turn = 15
      expect(store.phase).toBe('mid')

      store.turn = 34
      expect(store.phase).toBe('mid')

      store.turn = 35
      expect(store.phase).toBe('late')

      store.turn = 100
      expect(store.phase).toBe('late')
    })
  })

  // ---------------------------------------------------------------
  // 10. Full Game Loop
  // ---------------------------------------------------------------
  describe('Full Game Loop', () => {
    it('start, play 10 turns, verify state coherence', () => {
      store.startGame()
      expect(store.screen).toBe('game')

      for (let i = 0; i < 10; i++) {
        if (store.screen !== 'game') break

        // Set high gauges so we don't get game over from card effects
        store.gauges = { supplies: 80, resources: 80, discretion: 80, wellbeing: 80 }
        setNeutralCard()
        store.choose(i % 2 === 0 ? 'left' : 'right')
      }

      // Verify state coherence
      expect(store.turn).toBe(10)
      for (const key of Object.keys(store.gauges)) {
        expect(store.gauges[key]).toBeGreaterThanOrEqual(0)
        expect(store.gauges[key]).toBeLessThanOrEqual(100)
      }
      expect(store.survivors).toBeGreaterThanOrEqual(0)
      expect(store.currentCard).not.toBeNull()
      expect(store.location).toBeTruthy()
    })

    it('rapid successive choose() calls do not corrupt state', () => {
      store.startGame()
      store.gauges = { supplies: 80, resources: 80, discretion: 80, wellbeing: 80 }

      for (let i = 0; i < 20; i++) {
        if (store.screen !== 'game') break
        setNeutralCard()
        store.choose(i % 2 === 0 ? 'left' : 'right')
      }

      // State should remain coherent
      for (const key of Object.keys(store.gauges)) {
        expect(store.gauges[key]).toBeGreaterThanOrEqual(0)
        expect(store.gauges[key]).toBeLessThanOrEqual(100)
      }
      expect(store.survivors).toBeGreaterThanOrEqual(0)
      expect(store.turn).toBeGreaterThan(0)
    })
  })
})
