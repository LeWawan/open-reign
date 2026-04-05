import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('../../src/data/scenarios/early.md?raw', () => ({ default: '---\nid: t1\ncharacter: A\nphase: early\n---\nTest.\n\n> **left**: Gauche\n> supplies: -5\n\n> **right**: Droite\n> supplies: +5\n> wellbeing: +3' }))
vi.mock('../../src/data/scenarios/mid.md?raw', () => ({ default: '---\nid: t2\ncharacter: B\nphase: mid\n---\nTest.\n\n> **left**: L\n> supplies: -1\n\n> **right**: R\n> supplies: +1' }))
vi.mock('../../src/data/scenarios/late.md?raw', () => ({ default: '---\nid: t3\ncharacter: C\nphase: late\n---\nTest.\n\n> **left**: L\n> supplies: -1\n\n> **right**: R\n> supplies: +1' }))
vi.mock('../../src/data/scenarios/gameover.md?raw', () => ({ default: '---\nid: go1\ncharacter: N\nphase: gameover\nconditions:\n  gauge: supplies\n---\nGameover.\n\n> **left**: F\n> supplies: 0\n\n> **right**: F\n> supplies: 0' }))

import GameScreen from '../../src/components/GameScreen.vue'
import { useGameStore } from '../../src/stores/gameStore.js'

describe('GameScreen', () => {
  let wrapper
  let game

  function mountComponent() {
    return mount(GameScreen)
  }

  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
    game = useGameStore()
    game.startGame()
    wrapper = mountComponent()
  })

  it('renders 4 GaugeBar components', () => {
    const gauges = wrapper.findAll('.gauge')
    expect(gauges).toHaveLength(4)
  })

  it('renders info bar with location, jour, survivors', () => {
    const infoItems = wrapper.findAll('.info-item')
    expect(infoItems).toHaveLength(3)

    const texts = infoItems.map(el => el.text())
    expect(texts[0]).toContain(game.location)
    expect(texts[1]).toContain(`Jour ${game.turn}`)
    expect(texts[2]).toContain(String(game.survivors))
  })

  it('renders SwipeCard when currentCard exists', () => {
    expect(game.currentCard).not.toBeNull()
    const swipeCard = wrapper.find('.swipe-card')
    expect(swipeCard.exists()).toBe(true)
  })

  it('does not render SwipeCard when currentCard is null', async () => {
    game.currentCard = null
    await wrapper.vm.$nextTick()

    const swipeCard = wrapper.find('.swipe-card')
    expect(swipeCard.exists()).toBe(false)
  })

  it('shows choice texts for left and right', () => {
    const choiceLeft = wrapper.find('.choice--left .choice-text')
    const choiceRight = wrapper.find('.choice--right .choice-text')

    expect(choiceLeft.exists()).toBe(true)
    expect(choiceRight.exists()).toBe(true)
    expect(choiceLeft.text()).toBe(game.currentCard.choices.left.text)
    expect(choiceRight.text()).toBe(game.currentCard.choices.right.text)
  })

  it('getPreviewDelta returns correct value from store when preview is active', async () => {
    game.currentCard = {
      id: 'test_preview',
      character: 'X',
      phase: 'early',
      choices: {
        left: { text: 'L', effects: { supplies: -10, wellbeing: 5 }, next: null },
        right: { text: 'R', effects: { resources: 3 }, next: null },
      },
    }
    game.showPreview('left')
    await wrapper.vm.$nextTick()

    expect(game.previewEffects).toEqual({ supplies: -10, wellbeing: 5 })
  })

  it('getPreviewDelta returns 0 when no preview effects', () => {
    game.clearPreview()
    expect(game.previewEffects).toBeNull()

    const deltas = wrapper.findAll('.gauge-delta')
    expect(deltas).toHaveLength(0)
  })
})
