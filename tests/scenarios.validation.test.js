import { describe, it, expect } from 'vitest'
import { parseScenarioFile } from '../src/data/scenarioParser.js'
import earlyMd from '../src/data/scenarios/early.md?raw'
import midMd from '../src/data/scenarios/mid.md?raw'
import lateMd from '../src/data/scenarios/late.md?raw'
import gameoverMd from '../src/data/scenarios/gameover.md?raw'

const VALID_ART_KEYS = [
  'survivor', 'zombie', 'camp', 'bandit', 'food', 'storm', 'sun',
  'barricade', 'generator', 'medic', 'scout', 'trader', 'horde',
  'dog', 'radio', 'child', 'rain', 'night', 'explosion', 'wall',
  'farm', 'water'
]

const VALID_PHASES = ['early', 'mid', 'late', 'any', 'gameover']

const VALID_GAUGE_KEYS = ['supplies', 'resources', 'discretion', 'wellbeing']

const VALID_EFFECT_KEYS = [...VALID_GAUGE_KEYS, 'survivors']

function getChoiceEffectKeys(card) {
  const keys = []
  for (const side of ['left', 'right']) {
    if (card.choices[side]?.effects) {
      keys.push(...Object.keys(card.choices[side].effects))
    }
  }
  return keys
}

function getChoiceEffectValues(card) {
  const values = []
  for (const side of ['left', 'right']) {
    if (card.choices[side]?.effects) {
      values.push(...Object.values(card.choices[side].effects))
    }
  }
  return values
}

function getNextReferences(cards) {
  const refs = []
  for (const card of cards) {
    for (const side of ['left', 'right']) {
      if (card.choices[side]?.next) {
        refs.push(card.choices[side].next)
      }
    }
  }
  return refs
}

function runPhaseValidationSuite(phaseName, markdown, expectedPhase, minCards) {
  let cards

  describe(`${phaseName} scenarios`, () => {
    it('parses without errors', () => {
      expect(() => {
        cards = parseScenarioFile(markdown)
      }).not.toThrow()
    })

    it(`returns at least ${minCards} cards`, () => {
      cards = parseScenarioFile(markdown)
      expect(cards.length).toBeGreaterThanOrEqual(minCards)
    })

    it(`all cards have phase '${expectedPhase}'`, () => {
      cards = parseScenarioFile(markdown)
      for (const card of cards) {
        expect(card.phase).toBe(expectedPhase)
      }
    })

    it('all cards have unique IDs', () => {
      cards = parseScenarioFile(markdown)
      const ids = cards.map(c => c.id)
      expect(new Set(ids).size).toBe(ids.length)
    })

    it('all cards have a character name (not empty)', () => {
      cards = parseScenarioFile(markdown)
      for (const card of cards) {
        expect(card.character).toBeTruthy()
        expect(card.character.trim().length).toBeGreaterThan(0)
      }
    })

    it('all cards have valid art keys', () => {
      cards = parseScenarioFile(markdown)
      for (const card of cards) {
        expect(VALID_ART_KEYS).toContain(card.art)
      }
    })

    it('all cards have both left and right choices', () => {
      cards = parseScenarioFile(markdown)
      for (const card of cards) {
        expect(card.choices.left).toBeTruthy()
        expect(card.choices.right).toBeTruthy()
      }
    })

    it('all choice texts are non-empty strings', () => {
      cards = parseScenarioFile(markdown)
      for (const card of cards) {
        for (const side of ['left', 'right']) {
          expect(typeof card.choices[side].text).toBe('string')
          expect(card.choices[side].text.trim().length).toBeGreaterThan(0)
        }
      }
    })

    it('all effects use valid gauge keys or survivors', () => {
      cards = parseScenarioFile(markdown)
      for (const card of cards) {
        const keys = getChoiceEffectKeys(card)
        for (const key of keys) {
          expect(VALID_EFFECT_KEYS).toContain(key)
        }
      }
    })

    it('all effect values are numbers', () => {
      cards = parseScenarioFile(markdown)
      for (const card of cards) {
        const values = getChoiceEffectValues(card)
        for (const value of values) {
          expect(typeof value).toBe('number')
          expect(Number.isNaN(value)).toBe(false)
        }
      }
    })

    it('effect values are within reasonable range (-20 to +20)', () => {
      cards = parseScenarioFile(markdown)
      for (const card of cards) {
        const values = getChoiceEffectValues(card)
        for (const value of values) {
          expect(value).toBeGreaterThanOrEqual(-20)
          expect(value).toBeLessThanOrEqual(20)
        }
      }
    })

    it('all weights are positive numbers', () => {
      cards = parseScenarioFile(markdown)
      for (const card of cards) {
        expect(typeof card.weight).toBe('number')
        expect(card.weight).toBeGreaterThan(0)
      }
    })
  })
}

runPhaseValidationSuite('Early', earlyMd, 'early', 15)
runPhaseValidationSuite('Mid', midMd, 'mid', 14)
runPhaseValidationSuite('Late', lateMd, 'late', 13)

describe('Gameover scenarios', () => {
  let cards

  it('parses without errors', () => {
    expect(() => {
      cards = parseScenarioFile(gameoverMd)
    }).not.toThrow()
  })

  it('has exactly 4 cards', () => {
    cards = parseScenarioFile(gameoverMd)
    expect(cards.length).toBe(4)
  })

  it("all cards have phase 'gameover'", () => {
    cards = parseScenarioFile(gameoverMd)
    for (const card of cards) {
      expect(card.phase).toBe('gameover')
    }
  })

  it('has one card for each gauge (supplies, resources, discretion, wellbeing)', () => {
    cards = parseScenarioFile(gameoverMd)
    const gauges = cards.map(c => c.conditions.gauge)
    for (const gauge of VALID_GAUGE_KEYS) {
      expect(gauges).toContain(gauge)
    }
  })

  it('all IDs are unique', () => {
    cards = parseScenarioFile(gameoverMd)
    const ids = cards.map(c => c.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('all have valid art keys', () => {
    cards = parseScenarioFile(gameoverMd)
    for (const card of cards) {
      expect(VALID_ART_KEYS).toContain(card.art)
    }
  })
})

describe('Cross-file validation', () => {
  const allCards = [
    ...parseScenarioFile(earlyMd),
    ...parseScenarioFile(midMd),
    ...parseScenarioFile(lateMd),
    ...parseScenarioFile(gameoverMd)
  ]

  it('ALL IDs across all files are unique (no duplicates between files)', () => {
    const ids = allCards.map(c => c.id)
    const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i)
    expect(duplicates).toEqual([])
  })

  it('total card count is at least 47', () => {
    expect(allCards.length).toBeGreaterThanOrEqual(47)
  })

  it('all next references in choices point to existing card IDs', () => {
    const allIds = new Set(allCards.map(c => c.id))
    const nextRefs = getNextReferences(allCards)
    for (const ref of nextRefs) {
      expect(allIds.has(ref)).toBe(true)
    }
  })
})
