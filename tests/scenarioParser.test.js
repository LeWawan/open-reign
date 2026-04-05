import { describe, it, expect } from 'vitest'
import { parseCard, parseScenarioFile } from '../src/data/scenarioParser.js'

describe('parseCard', () => {
  it('parse une carte simple avec frontmatter et choix', () => {
    const md = `---
id: test_001
character: Le Conseiller
art: survivor
phase: early
weight: 2
---

Sire, le peuple réclame du pain.

> **left**: Qu'ils mangent de la brioche
> food: -10
> morale: +5

> **right**: Distribuez les réserves
> food: +5
> morale: -10
`

    const card = parseCard(md)

    expect(card.id).toBe('test_001')
    expect(card.character).toBe('Le Conseiller')
    expect(card.art).toBe('survivor')
    expect(card.phase).toBe('early')
    expect(card.weight).toBe(2)
    expect(card.text).toBe('Sire, le peuple réclame du pain.')

    expect(card.choices.left.text).toBe("Qu'ils mangent de la brioche")
    expect(card.choices.left.effects).toEqual({ food: -10, morale: 5 })

    expect(card.choices.right.text).toBe('Distribuez les réserves')
    expect(card.choices.right.effects).toEqual({ food: 5, morale: -10 })
  })

  it('parse les conditions', () => {
    const md = `---
id: test_002
character: Scout
phase: mid
conditions:
  minSurvivors: 3
  weather: storm
---

Il pleut des cordes dehors.

> **left**: On reste
> morale: -5

> **right**: On sort quand même
> food: +10
> energy: -10
`

    const card = parseCard(md)
    expect(card.conditions.minSurvivors).toBe(3)
    expect(card.conditions.weather).toBe('storm')
  })

  it('parse le champ next pour le chaînage', () => {
    const md = `---
id: test_003
character: Médecin
phase: any
---

On a trouvé des médicaments.

> **left**: Gardez tout pour nous
> morale: -5
> next: test_004

> **right**: Partagez avec les voisins
> morale: +5
`

    const card = parseCard(md)
    expect(card.choices.left.next).toBe('test_004')
    expect(card.choices.right.next).toBeNull()
  })

  it('parse le champ gameover', () => {
    const md = `---
id: test_go
character: Narrateur
phase: any
---

C'est la fin.

> **left**: Se battre
> ammo: -20

> **right**: Fuir
> gameover: Vous avez fui le camp. La honte vous consume.
`

    const card = parseCard(md)
    expect(card.choices.right.gameover).toBe('Vous avez fui le camp. La honte vous consume.')
  })

  it('parse le champ survivors', () => {
    const md = `---
id: test_surv
character: Éclaireur
phase: early
---

Un survivant demande à rejoindre le camp.

> **left**: Refuser
> morale: -5

> **right**: Accepter
> food: -5
> survivors: +1
`

    const card = parseCard(md)
    expect(card.choices.right.effects.survivors).toBe(1)
    expect(card.choices.right.effects.food).toBe(-5)
  })

  it('utilise des valeurs par défaut pour les champs manquants', () => {
    const md = `---
id: test_default
---

Texte minimal.

> **left**: Gauche
> food: -1

> **right**: Droite
> food: +1
`

    const card = parseCard(md)
    expect(card.character).toBe('Inconnu')
    expect(card.art).toBe('survivor')
    expect(card.phase).toBe('early')
    expect(card.weight).toBe(1)
    expect(card.conditions).toEqual({})
  })

  it('parse a card with empty effects (no effect lines)', () => {
    const md = `---
id: test_empty_fx
character: Bob
phase: early
---

Rien ne se passe.

> **left**: Attendre
> **right**: Partir
`

    const card = parseCard(md)
    expect(card.choices.left.effects).toEqual({})
    expect(card.choices.right.effects).toEqual({})
    expect(card.choices.left.text).toBe('Attendre')
    expect(card.choices.right.text).toBe('Partir')
  })

  it('parse a card with multiline text before choices', () => {
    const md = `---
id: test_multiline
character: Sage
phase: mid
---

Le vent souffle fort.
Les arbres se plient.
Le camp tremble.

> **left**: Se cacher
> morale: -5

> **right**: Renforcer le camp
> materials: -10
`

    const card = parseCard(md)
    expect(card.text).toBe('Le vent souffle fort.\nLes arbres se plient.\nLe camp tremble.')
  })

  it('parse a card with only left choice (no right)', () => {
    const md = `---
id: test_left_only
character: Test
phase: early
---

Une seule option.

> **left**: La seule voie
> food: -5
`

    const card = parseCard(md)
    expect(card.choices.left).not.toBeNull()
    expect(card.choices.left.text).toBe('La seule voie')
    expect(card.choices.right).toBeNull()
  })

  it('parse a card with only right choice (no left)', () => {
    const md = `---
id: test_right_only
character: Test
phase: early
---

Droite seulement.

> **right**: Aller a droite
> morale: +5
`

    const card = parseCard(md)
    expect(card.choices.right).not.toBeNull()
    expect(card.choices.right.text).toBe('Aller a droite')
    expect(card.choices.left).toBeNull()
  })

  it('parse frontmatter with empty conditions block (conditions: {})', () => {
    const md = `---
id: test_empty_cond
character: X
phase: early
conditions:
---

Texte.

> **left**: L
> food: -1

> **right**: R
> food: +1
`

    const card = parseCard(md)
    expect(card.conditions).toEqual({})
  })
})

describe('parseScenarioFile', () => {
  it('parse plusieurs cartes séparées par ===', () => {
    const md = `---
id: multi_001
character: Alice
phase: early
---

Première carte.

> **left**: Choix A
> food: -5

> **right**: Choix B
> food: +5

===

---
id: multi_002
character: Bob
phase: early
---

Deuxième carte.

> **left**: Choix C
> morale: -5

> **right**: Choix D
> morale: +5
`

    const cards = parseScenarioFile(md)
    expect(cards).toHaveLength(2)
    expect(cards[0].id).toBe('multi_001')
    expect(cards[0].character).toBe('Alice')
    expect(cards[1].id).toBe('multi_002')
    expect(cards[1].character).toBe('Bob')
  })

  it('=== separator with extra whitespace still splits cards', () => {
    const md = `---
id: ws_001
character: A
phase: early
---

Carte une.

> **left**: L
> food: -1

> **right**: R
> food: +1

===

---
id: ws_002
character: B
phase: early
---

Carte deux.

> **left**: L
> morale: -1

> **right**: R
> morale: +1
`

    const cards = parseScenarioFile(md)
    expect(cards).toHaveLength(2)
    expect(cards[0].id).toBe('ws_001')
    expect(cards[1].id).toBe('ws_002')
  })
})
