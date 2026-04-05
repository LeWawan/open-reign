import { describe, it, expect } from 'vitest'
import { asciiArt } from '../src/data/asciiArt.js'
import { parseScenarioFile } from '../src/data/scenarioParser.js'
import earlyMd from '../src/data/scenarios/early.md?raw'
import midMd from '../src/data/scenarios/mid.md?raw'
import lateMd from '../src/data/scenarios/late.md?raw'
import gameoverMd from '../src/data/scenarios/gameover.md?raw'

const EXPECTED_KEYS = [
  'survivor', 'zombie', 'camp', 'bandit', 'food', 'storm', 'sun',
  'barricade', 'generator', 'medic', 'scout', 'trader', 'horde',
  'dog', 'radio', 'child', 'rain', 'night', 'explosion', 'wall',
  'farm', 'water'
]

describe('asciiArt module', () => {
  it('exports an object', () => {
    expect(typeof asciiArt).toBe('object')
    expect(asciiArt).not.toBeNull()
    expect(Array.isArray(asciiArt)).toBe(false)
  })

  it('has all 22 expected keys', () => {
    for (const key of EXPECTED_KEYS) {
      expect(asciiArt).toHaveProperty(key)
    }
    expect(Object.keys(asciiArt).length).toBe(22)
  })

  it('each key maps to a non-empty string', () => {
    for (const key of EXPECTED_KEYS) {
      expect(typeof asciiArt[key]).toBe('string')
      expect(asciiArt[key].length).toBeGreaterThan(0)
    }
  })

  it('each art string contains at least one non-whitespace character', () => {
    for (const key of EXPECTED_KEYS) {
      expect(asciiArt[key].trim().length).toBeGreaterThan(0)
    }
  })

  it('no key maps to undefined or null', () => {
    for (const key of EXPECTED_KEYS) {
      expect(asciiArt[key]).not.toBeUndefined()
      expect(asciiArt[key]).not.toBeNull()
    }
  })

  it('all scenario art references exist in asciiArt', () => {
    const allCards = [
      ...parseScenarioFile(earlyMd),
      ...parseScenarioFile(midMd),
      ...parseScenarioFile(lateMd),
      ...parseScenarioFile(gameoverMd)
    ]

    const artKeys = new Set(Object.keys(asciiArt))

    for (const card of allCards) {
      expect(artKeys.has(card.art)).toBe(true)
    }
  })
})
