import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'

// Mock scenario imports BEFORE importing components
vi.mock('../../src/data/scenarios/early.md?raw', () => ({ default: '---\nid: t1\ncharacter: A\nphase: early\n---\nTest.\n\n> **left**: L\n> supplies: -1\n\n> **right**: R\n> supplies: +1' }))
vi.mock('../../src/data/scenarios/mid.md?raw', () => ({ default: '---\nid: t2\ncharacter: B\nphase: mid\n---\nTest.\n\n> **left**: L\n> supplies: -1\n\n> **right**: R\n> supplies: +1' }))
vi.mock('../../src/data/scenarios/late.md?raw', () => ({ default: '---\nid: t3\ncharacter: C\nphase: late\n---\nTest.\n\n> **left**: L\n> supplies: -1\n\n> **right**: R\n> supplies: +1' }))
vi.mock('../../src/data/scenarios/gameover.md?raw', () => ({ default: '---\nid: go1\ncharacter: N\nphase: gameover\nconditions:\n  gauge: supplies\n---\nGameover.\n\n> **left**: F\n> supplies: 0\n\n> **right**: F\n> supplies: 0' }))

import GameOverScreen from '../../src/components/GameOverScreen.vue'
import { useGameStore } from '../../src/stores/gameStore.js'
import { asciiArt } from '../../src/data/asciiArt.js'

describe('GameOverScreen', () => {
  let wrapper
  let game

  function mountComponent() {
    return mount(GameOverScreen)
  }

  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
    game = useGameStore()
  })

  it('renders the "FIN DE PARTIE" title', () => {
    wrapper = mountComponent()
    const title = wrapper.find('.gameover-title')
    expect(title.exists()).toBe(true)
    expect(title.text()).toBe('FIN DE PARTIE')
  })

  it('displays the game over reason from the store', () => {
    game.gameOverReason = 'Votre camp a manque de nourriture.'
    wrapper = mountComponent()

    const reason = wrapper.find('.gameover-reason')
    expect(reason.exists()).toBe(true)
    expect(reason.text()).toBe('Votre camp a manque de nourriture.')
  })

  it('shows zombie ASCII art when turn <= 20', () => {
    game.turn = 10
    wrapper = mountComponent()

    const art = wrapper.find('.gameover-art')
    expect(art.text()).toContain('\\O/')
  })

  it('shows explosion ASCII art when turn > 20', () => {
    game.turn = 21
    wrapper = mountComponent()

    const art = wrapper.find('.gameover-art')
    expect(art.text()).toContain('\\|/')
  })

  it('displays the turn count', () => {
    game.turn = 14
    wrapper = mountComponent()

    const statValues = wrapper.findAll('.stat-value')
    expect(statValues[0].text()).toBe('14')
  })

  it('displays the survivor count', () => {
    game.survivors = 7
    wrapper = mountComponent()

    const statValues = wrapper.findAll('.stat-value')
    expect(statValues[1].text()).toBe('7')
  })

  it('shows the "Recommencer" button', () => {
    wrapper = mountComponent()
    const btn = wrapper.find('.btn-primary')
    expect(btn.exists()).toBe(true)
    expect(btn.text()).toBe('Recommencer')
  })

  it('calls game.startGame() when clicking "Recommencer"', async () => {
    wrapper = mountComponent()
    const startSpy = vi.spyOn(game, 'startGame')

    await wrapper.find('.btn-primary').trigger('click')

    expect(startSpy).toHaveBeenCalledOnce()
  })
})
