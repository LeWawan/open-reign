import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'

// Mock scenario imports BEFORE importing components
vi.mock('../../src/data/scenarios/early.md?raw', () => ({ default: '---\nid: t1\ncharacter: A\nphase: early\n---\nTest.\n\n> **left**: L\n> supplies: -1\n\n> **right**: R\n> supplies: +1' }))
vi.mock('../../src/data/scenarios/mid.md?raw', () => ({ default: '---\nid: t2\ncharacter: B\nphase: mid\n---\nTest.\n\n> **left**: L\n> supplies: -1\n\n> **right**: R\n> supplies: +1' }))
vi.mock('../../src/data/scenarios/late.md?raw', () => ({ default: '---\nid: t3\ncharacter: C\nphase: late\n---\nTest.\n\n> **left**: L\n> supplies: -1\n\n> **right**: R\n> supplies: +1' }))
vi.mock('../../src/data/scenarios/gameover.md?raw', () => ({ default: '---\nid: go1\ncharacter: N\nphase: gameover\nconditions:\n  gauge: supplies\n---\nGameover.\n\n> **left**: F\n> supplies: 0\n\n> **right**: F\n> supplies: 0' }))

import TitleScreen from '../../src/components/TitleScreen.vue'
import { useGameStore } from '../../src/stores/gameStore.js'
import { asciiArt } from '../../src/data/asciiArt.js'

describe('TitleScreen', () => {
  let wrapper
  let game

  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
    game = useGameStore()
    wrapper = mount(TitleScreen)
  })

  it('renders the title "OPEN REIGN"', () => {
    const title = wrapper.find('.title')
    expect(title.exists()).toBe(true)
    expect(title.text()).toBe('OPEN REIGN')
  })

  it('renders the subtitle "France, 2035"', () => {
    const subtitle = wrapper.find('.subtitle')
    expect(subtitle.exists()).toBe(true)
    expect(subtitle.text()).toBe('France, 2035')
  })

  it('renders the tagline', () => {
    const tagline = wrapper.find('.tagline')
    expect(tagline.exists()).toBe(true)
    expect(tagline.text()).toBe('Survivez. Choisissez. Recommencez.')
  })

  it('shows the camp ASCII art', () => {
    const art = wrapper.find('.camp-art')
    expect(art.exists()).toBe(true)
    expect(art.text()).toContain('/\\')
  })

  it('always shows the "Nouvelle Partie" button', () => {
    const btn = wrapper.find('.btn-primary')
    expect(btn.exists()).toBe(true)
    expect(btn.text()).toBe('Nouvelle Partie')
  })

  it('does NOT show the "Continuer" button when no save exists', () => {
    const secondary = wrapper.find('.btn-secondary')
    expect(secondary.exists()).toBe(false)
  })

  it('shows the "Continuer" button when a save exists', async () => {
    localStorage.setItem('open-reign-save', JSON.stringify({
      turn: 5,
      survivors: 3,
      gauges: { supplies: 50, resources: 50, discretion: 50, wellbeing: 50 },
      usedCardIds: [],
    }))

    // Remount so the computed picks up the localStorage change
    wrapper = mount(TitleScreen)

    const secondary = wrapper.find('.btn-secondary')
    expect(secondary.exists()).toBe(true)
    expect(secondary.text()).toBe('Continuer')
  })

  it('calls game.startGame() when clicking "Nouvelle Partie"', async () => {
    const startSpy = vi.spyOn(game, 'startGame')

    await wrapper.find('.btn-primary').trigger('click')

    expect(startSpy).toHaveBeenCalledOnce()
  })

  it('calls game.loadGame() when clicking "Continuer"', async () => {
    localStorage.setItem('open-reign-save', JSON.stringify({
      turn: 5,
      survivors: 3,
      gauges: { supplies: 50, resources: 50, discretion: 50, wellbeing: 50 },
      usedCardIds: [],
    }))

    wrapper = mount(TitleScreen)
    const loadSpy = vi.spyOn(game, 'loadGame')

    await wrapper.find('.btn-secondary').trigger('click')

    expect(loadSpy).toHaveBeenCalledOnce()
  })

  it('shows the footer hint text', () => {
    const footer = wrapper.find('.footer-hint')
    expect(footer.exists()).toBe(true)
    expect(footer.text()).toBe('Swipez pour decider du sort de votre camp')
  })
})
