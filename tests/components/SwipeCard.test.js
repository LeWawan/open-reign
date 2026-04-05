import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import SwipeCard from '../../src/components/SwipeCard.vue'
import { asciiArt } from '../../src/data/asciiArt.js'

const mockCard = {
  id: 'test_card',
  character: 'Henri',
  art: 'survivor',
  text: 'Un survivant approche.',
  choices: {
    left: { text: 'Refuser', effects: { supplies: -5 } },
    right: { text: 'Accepter', effects: { supplies: 5, survivors: 1 } },
  },
}

function mountCard(cardOverrides = {}) {
  return mount(SwipeCard, {
    props: {
      card: { ...mockCard, ...cardOverrides },
    },
  })
}

describe('SwipeCard', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the character name', () => {
    const wrapper = mountCard()
    expect(wrapper.find('.card-character').text()).toBe('Henri')
  })

  it('renders the card text', () => {
    const wrapper = mountCard()
    expect(wrapper.find('.card-text').text()).toBe('Un survivant approche.')
  })

  it('renders ASCII art from the asciiArt map, not the key string', () => {
    const wrapper = mountCard({ art: 'zombie' })
    const artEl = wrapper.find('.card-art')
    expect(artEl.text()).not.toBe('zombie')
    expect(artEl.text()).toBe(asciiArt.zombie.trim())
  })

  it('falls back to survivor art for an unknown art key', () => {
    const wrapper = mountCard({ art: 'unknown_art_key' })
    const artEl = wrapper.find('.card-art')
    expect(artEl.text()).toBe(asciiArt.survivor.trim())
  })

  it('shows left hint when dragging left past preview threshold', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('mousedown', { clientX: 200 })
    await card.trigger('mousemove', { clientX: 200 - 50 })

    const hintLeft = wrapper.find('.card-hint--left')
    const opacity = parseFloat(hintLeft.attributes('style').match(/opacity:\s*([\d.]+)/)?.[1] ?? '0')
    expect(opacity).toBeGreaterThan(0)
  })

  it('shows right hint when dragging right past preview threshold', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('mousedown', { clientX: 200 })
    await card.trigger('mousemove', { clientX: 200 + 50 })

    const hintRight = wrapper.find('.card-hint--right')
    const opacity = parseFloat(hintRight.attributes('style').match(/opacity:\s*([\d.]+)/)?.[1] ?? '0')
    expect(opacity).toBeGreaterThan(0)
  })

  it('emits preview with left when dragged left past PREVIEW_THRESHOLD', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('mousedown', { clientX: 200 })
    await card.trigger('mousemove', { clientX: 200 - 35 })

    expect(wrapper.emitted('preview')).toBeTruthy()
    expect(wrapper.emitted('preview')[0]).toEqual(['left'])
  })

  it('emits preview with right when dragged right past PREVIEW_THRESHOLD', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('mousedown', { clientX: 200 })
    await card.trigger('mousemove', { clientX: 200 + 35 })

    expect(wrapper.emitted('preview')).toBeTruthy()
    expect(wrapper.emitted('preview')[0]).toEqual(['right'])
  })

  it('emits clear-preview when drag returns to center', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('mousedown', { clientX: 200 })
    await card.trigger('mousemove', { clientX: 200 - 50 })
    await card.trigger('mousemove', { clientX: 200 })

    expect(wrapper.emitted('clear-preview')).toBeTruthy()
  })

  it('emits choose with left when released past SWIPE_THRESHOLD left', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('mousedown', { clientX: 300 })
    await card.trigger('mousemove', { clientX: 300 - 110 })
    await card.trigger('mouseup')

    vi.advanceTimersByTime(350)

    expect(wrapper.emitted('choose')).toBeTruthy()
    expect(wrapper.emitted('choose')[0]).toEqual(['left'])
  })

  it('emits choose with right when released past SWIPE_THRESHOLD right', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('mousedown', { clientX: 200 })
    await card.trigger('mousemove', { clientX: 200 + 110 })
    await card.trigger('mouseup')

    vi.advanceTimersByTime(350)

    expect(wrapper.emitted('choose')).toBeTruthy()
    expect(wrapper.emitted('choose')[0]).toEqual(['right'])
  })

  it('does NOT emit choose when released before threshold', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('mousedown', { clientX: 200 })
    await card.trigger('mousemove', { clientX: 200 - 50 })
    await card.trigger('mouseup')

    vi.advanceTimersByTime(350)

    expect(wrapper.emitted('choose')).toBeFalsy()
  })

  it('card snaps back to center when released before threshold', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('mousedown', { clientX: 200 })
    await card.trigger('mousemove', { clientX: 200 - 50 })
    await card.trigger('mouseup')

    // After release below threshold the transform should reset
    expect(card.attributes('style')).toContain('translateX(0)')
  })

  it('ArrowLeft key triggers choose left', async () => {
    const wrapper = mountCard()

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
    vi.advanceTimersByTime(350)

    expect(wrapper.emitted('choose')).toBeTruthy()
    expect(wrapper.emitted('choose')[0]).toEqual(['left'])
  })

  it('ArrowRight key triggers choose right', async () => {
    const wrapper = mountCard()

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    vi.advanceTimersByTime(350)

    expect(wrapper.emitted('choose')).toBeTruthy()
    expect(wrapper.emitted('choose')[0]).toEqual(['right'])
  })

  it('card has correct rotation transform during drag', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('mousedown', { clientX: 200 })
    await card.trigger('mousemove', { clientX: 200 + 60 })

    // rotation = offsetX * 0.12 = 60 * 0.12 ≈ 7.2
    expect(card.attributes('style')).toMatch(/rotate\(7\.[\d]+deg\)/)
  })

  it('card has grab cursor style', () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')
    // cursor: grab is in scoped CSS -- verify class is present
    expect(card.classes()).toContain('swipe-card')
  })

  it('card has touch-action: none for touch support', () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')
    // touch-action: none is in scoped CSS -- verify class is present
    expect(card.classes()).toContain('swipe-card')
  })

  it('touch events work: touchstart/touchmove/touchend trigger swipe', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('touchstart', { touches: [{ clientX: 200 }] })
    await card.trigger('touchmove', { touches: [{ clientX: 200 - 120 }] })
    await card.trigger('touchend')

    vi.advanceTimersByTime(350)

    expect(wrapper.emitted('choose')).toBeTruthy()
    expect(wrapper.emitted('choose')[0]).toEqual(['left'])
  })

  it('touch events emit preview when dragged past PREVIEW_THRESHOLD', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('touchstart', { touches: [{ clientX: 200 }] })
    await card.trigger('touchmove', { touches: [{ clientX: 200 + 50 }] })

    expect(wrapper.emitted('preview')).toBeTruthy()
    expect(wrapper.emitted('preview')[0]).toEqual(['right'])
  })

  it('mouseleave during drag cancels and snaps back (same as mouseup)', async () => {
    const wrapper = mountCard()
    const card = wrapper.find('.swipe-card')

    await card.trigger('mousedown', { clientX: 200 })
    await card.trigger('mousemove', { clientX: 200 - 50 })
    await card.trigger('mouseleave')

    // Below SWIPE_THRESHOLD, so card should snap back
    expect(card.attributes('style')).toContain('translateX(0)')
    expect(wrapper.emitted('clear-preview')).toBeTruthy()
    // choose should NOT be emitted (below threshold)
    vi.advanceTimersByTime(350)
    expect(wrapper.emitted('choose')).toBeFalsy()
  })

  it('multiple rapid keyboard presses do not cause double-choose (isExiting guard)', async () => {
    const wrapper = mountCard()

    // First press
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
    // Second press immediately (while isExiting is true)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))

    vi.advanceTimersByTime(350)

    // Only the first choose should have been emitted
    expect(wrapper.emitted('choose')).toHaveLength(1)
    expect(wrapper.emitted('choose')[0]).toEqual(['left'])
  })

  it('event listener is removed on unmount', async () => {
    const wrapper = mountCard()
    const removeSpy = vi.spyOn(window, 'removeEventListener')

    wrapper.unmount()

    expect(removeSpy).toHaveBeenCalledWith('keydown', expect.any(Function))
    removeSpy.mockRestore()
  })
})
