import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('../src/data/scenarios/early.md?raw', () => ({
  default: `---
id: early_test_001
character: Marc
art: survivor
phase: early
weight: 10
---

Un survivant approche du camp.

> **left**: Le repousser
> wellbeing: -5

> **right**: L'accueillir
> supplies: -10
> survivors: +1

===

---
id: early_test_002
character: Sophie
art: food
phase: early
weight: 10
---

Les reserves diminuent.

> **left**: Rationner
> supplies: +5
> wellbeing: -10

> **right**: Garder les rations normales
> supplies: -10
> wellbeing: +5
`
}))

vi.mock('../src/data/scenarios/mid.md?raw', () => ({
  default: `---
id: mid_test_001
character: Jean
art: zombie
phase: mid
weight: 10
---

Des zombies approchent.

> **left**: Se cacher
> wellbeing: -10
> discretion: +5

> **right**: Les combattre
> discretion: -15
> wellbeing: +5
`
}))

vi.mock('../src/data/scenarios/late.md?raw', () => ({
  default: `---
id: late_test_001
character: Luc
art: horde
phase: late
weight: 10
---

Une horde massive approche.

> **left**: Fuir
> gameover: Le camp est perdu.

> **right**: Defendre
> discretion: -20
> resources: -10
`
}))

vi.mock('../src/data/scenarios/gameover.md?raw', () => ({
  default: `---
id: go_supplies
character: Narrateur
art: food
phase: gameover
conditions:
  gauge: supplies
---

La famine a eu raison du camp.

> **left**: Fin
> supplies: 0

> **right**: Fin
> supplies: 0

===

---
id: go_resources
character: Narrateur
art: camp
phase: gameover
conditions:
  gauge: resources
---

Sans ressources, le camp s'ecroule.

> **left**: Fin
> resources: 0

> **right**: Fin
> resources: 0

===

---
id: go_discretion
character: Narrateur
art: horde
phase: gameover
conditions:
  gauge: discretion
---

Le camp a ete repere. Les zombies deferlent.

> **left**: Fin
> discretion: 0

> **right**: Fin
> discretion: 0

===

---
id: go_wellbeing
character: Narrateur
art: night
phase: gameover
conditions:
  gauge: wellbeing
---

Le bien-etre est au plus bas. Les survivants desertent.

> **left**: Fin
> wellbeing: 0

> **right**: Fin
> wellbeing: 0
`
}))

describe('gameStore', () => {
  let store

  beforeEach(async () => {
    setActivePinia(createPinia())
    const { useGameStore } = await import('../src/stores/gameStore.js')
    store = useGameStore()
    localStorage.clear()
  })

  it('initialise correctement une nouvelle partie', () => {
    store.startGame()

    expect(store.screen).toBe('game')
    expect(store.turn).toBe(0)
    expect(store.survivors).toBe(2)
    expect(store.gauges.supplies).toBe(60)
    expect(store.gauges.resources).toBe(50)
    expect(store.gauges.discretion).toBe(80)
    expect(store.gauges.wellbeing).toBe(65)
    expect(store.currentCard).not.toBeNull()
    expect(store.location).toBeTruthy()
  })

  it('calcule la phase correctement', () => {
    store.startGame()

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
  })

  it('applique les effets du choix', () => {
    store.startGame()
    store.currentCard = {
      id: 'test_effect',
      character: 'Test',
      art: 'survivor',
      phase: 'early',
      choices: {
        left: { text: 'Gauche', effects: { supplies: -10, wellbeing: 5 }, next: null },
        right: { text: 'Droite', effects: { supplies: 10, wellbeing: -5 }, next: null }
      }
    }

    const initialSupplies = store.gauges.supplies
    const initialWellbeing = store.gauges.wellbeing

    store.choose('left')

    expect(store.gauges.supplies).toBe(initialSupplies - 10)
    expect(store.gauges.wellbeing).toBe(initialWellbeing + 5)
  })

  it('gere les survivants dans les effets', () => {
    store.startGame()
    store.currentCard = {
      id: 'test_surv',
      character: 'Test',
      art: 'survivor',
      phase: 'early',
      choices: {
        left: { text: 'Gauche', effects: {}, next: null },
        right: { text: 'Droite', effects: { survivors: 1 }, next: null }
      }
    }

    const initialSurvivors = store.survivors
    store.choose('right')
    expect(store.survivors).toBe(initialSurvivors + 1)
  })

  it('clamp les jauges entre 0 et 100', () => {
    store.startGame()
    store.gauges.supplies = 5
    store.currentCard = {
      id: 'test_clamp',
      character: 'Test',
      art: 'survivor',
      phase: 'early',
      choices: {
        left: { text: 'Gauche', effects: { supplies: -50 }, next: null },
        right: { text: 'Droite', effects: {}, next: null }
      }
    }

    store.choose('left')
    expect(store.gauges.supplies).toBe(0)
  })

  it('declenche le game over quand une jauge tombe a 0', () => {
    store.startGame()
    store.gauges.supplies = 5
    store.currentCard = {
      id: 'test_go',
      character: 'Test',
      art: 'survivor',
      phase: 'early',
      choices: {
        left: { text: 'Gauche', effects: { supplies: -50 }, next: null },
        right: { text: 'Droite', effects: {}, next: null }
      }
    }

    store.choose('left')
    expect(store.screen).toBe('gameover')
    expect(store.gameOverReason).toBeTruthy()
  })

  it('sauvegarde et charge une partie', () => {
    store.startGame()
    store.turn = 5
    store.gauges.supplies = 40
    store.saveGame()

    expect(store.hasSave()).toBe(true)

    store.screen = 'title'
    store.turn = 0

    const loaded = store.loadGame()
    expect(loaded).toBe(true)
    expect(store.screen).toBe('game')
    expect(store.turn).toBe(5)
    expect(store.gauges.supplies).toBe(40)
  })

  it('incremente le tour apres un choix', () => {
    store.startGame()
    const initialTurn = store.turn

    store.currentCard = {
      id: 'test_turn',
      character: 'Test',
      art: 'survivor',
      phase: 'early',
      choices: {
        left: { text: 'Gauche', effects: {}, next: null },
        right: { text: 'Droite', effects: {}, next: null }
      }
    }

    store.choose('right')
    expect(store.turn).toBe(initialTurn + 1)
  })

  it('preview montre les effets du choix', () => {
    store.startGame()
    store.currentCard = {
      id: 'test_preview',
      character: 'Test',
      art: 'survivor',
      phase: 'early',
      choices: {
        left: { text: 'Gauche', effects: { supplies: -10 }, next: null },
        right: { text: 'Droite', effects: { wellbeing: +5 }, next: null }
      }
    }

    store.showPreview('left')
    expect(store.swipeDirection).toBe('left')
    expect(store.previewEffects).toEqual({ supplies: -10 })

    store.clearPreview()
    expect(store.swipeDirection).toBeNull()
    expect(store.previewEffects).toBeNull()
  })
})
