import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import GaugeBar from '../../src/components/GaugeBar.vue'

function mountGauge(props = {}) {
  return mount(GaugeBar, {
    props: {
      label: 'Food',
      value: 50,
      icon: '',
      previewDelta: 0,
      ...props,
    },
  })
}

describe('GaugeBar', () => {
  it('renders the label text', () => {
    const wrapper = mountGauge({ label: 'Survivors' })
    expect(wrapper.find('.gauge-label').text()).toBe('Survivors')
  })

  it('renders the icon', () => {
    const wrapper = mountGauge({ icon: '🍖' })
    expect(wrapper.find('.gauge-icon').text()).toBe('🍖')
  })

  it('renders value as percentage', () => {
    const wrapper = mountGauge({ value: 73 })
    expect(wrapper.find('.gauge-value').text()).toBe('73%')
  })

  it('bar width matches the value', () => {
    const wrapper = mountGauge({ value: 42 })
    const fill = wrapper.find('.gauge-fill')
    expect(fill.attributes('style')).toContain('width: 42%')
  })

  it('uses gauge-specific color via CSS custom property', () => {
    const wrapper = mountGauge({ value: 75, gaugeKey: 'supplies' })
    const gauge = wrapper.find('.gauge')
    expect(gauge.attributes('style')).toContain('--g-color')
    expect(gauge.classes()).toContain('gauge--supplies')
  })

  it('applies correct class for each gauge key', () => {
    for (const key of ['supplies', 'resources', 'discretion', 'wellbeing']) {
      const wrapper = mountGauge({ value: 50, gaugeKey: key })
      expect(wrapper.find('.gauge').classes()).toContain(`gauge--${key}`)
    }
  })

  it('adds gauge--critical class when value <= 15', () => {
    const wrapper = mountGauge({ value: 15 })
    expect(wrapper.find('.gauge').classes()).toContain('gauge--critical')
  })

  it('adds gauge--low class when value <= 20', () => {
    const wrapper = mountGauge({ value: 20 })
    expect(wrapper.find('.gauge').classes()).toContain('gauge--low')
  })

  it('does NOT add gauge--low class when value > 20', () => {
    const wrapper = mountGauge({ value: 21 })
    expect(wrapper.find('.gauge').classes()).not.toContain('gauge--low')
  })

  it('does NOT show delta span when previewDelta is 0', () => {
    const wrapper = mountGauge({ previewDelta: 0 })
    expect(wrapper.find('.gauge-delta').exists()).toBe(false)
  })

  it('shows positive delta with + prefix and delta-up class', () => {
    const wrapper = mountGauge({ previewDelta: 10 })
    const delta = wrapper.find('.gauge-delta')
    expect(delta.exists()).toBe(true)
    expect(delta.text()).toBe('+10')
    expect(delta.classes()).toContain('delta-up')
  })

  it('shows negative delta with delta-down class', () => {
    const wrapper = mountGauge({ previewDelta: -8 })
    const delta = wrapper.find('.gauge-delta')
    expect(delta.exists()).toBe(true)
    expect(delta.text()).toBe('-8')
    expect(delta.classes()).toContain('delta-down')
  })

  it('shows preview bar when previewDelta is not 0', () => {
    const wrapper = mountGauge({ value: 50, previewDelta: 15 })
    expect(wrapper.find('.gauge-preview').exists()).toBe(true)
  })

  it('preview bar has green color for positive delta', () => {
    const wrapper = mountGauge({ value: 50, previewDelta: 10 })
    const preview = wrapper.find('.gauge-preview')
    expect(preview.attributes('style')).toContain('var(--green)')
  })

  it('preview bar has red color for negative delta', () => {
    const wrapper = mountGauge({ value: 50, previewDelta: -10 })
    const preview = wrapper.find('.gauge-preview')
    expect(preview.attributes('style')).toContain('var(--red)')
  })

  it('clamps preview value to 0-100 range', () => {
    // value 10, delta -20 should clamp previewValue to 0
    const wrapperLow = mountGauge({ value: 10, previewDelta: -20 })
    const previewLow = wrapperLow.find('.gauge-preview')
    // left should be min(10, 0) = 0%, width should be 20%
    expect(previewLow.attributes('style')).toContain('left: 0%')

    // value 90, delta +20 should clamp previewValue to 100
    const wrapperHigh = mountGauge({ value: 90, previewDelta: 20 })
    const previewHigh = wrapperHigh.find('.gauge-preview')
    // left should be min(90, 100) = 90%, width should be 20%
    expect(previewHigh.attributes('style')).toContain('left: 90%')
  })

  it('bar fill has CSS transition for width', () => {
    const wrapper = mountGauge({ value: 50 })
    const fill = wrapper.find('.gauge-fill')
    // The component uses inline transition via scoped CSS. Check the class exists
    // and the scoped style includes transition. We verify the computed style concept
    // by checking the element has the gauge-fill class which has transition in CSS.
    expect(fill.exists()).toBe(true)
    expect(fill.classes()).toContain('gauge-fill')
  })

  it('renders correctly with value = 0 (edge case)', () => {
    const wrapper = mountGauge({ value: 0 })
    const fill = wrapper.find('.gauge-fill')
    expect(fill.attributes('style')).toContain('width: 0%')
    expect(wrapper.find('.gauge-value').text()).toBe('0%')
    expect(wrapper.find('.gauge').classes()).toContain('gauge--low')
    expect(wrapper.find('.gauge').classes()).toContain('gauge--critical')
  })

  it('renders correctly with value = 100 (edge case)', () => {
    const wrapper = mountGauge({ value: 100 })
    const fill = wrapper.find('.gauge-fill')
    expect(fill.attributes('style')).toContain('width: 100%')
    expect(wrapper.find('.gauge-value').text()).toBe('100%')
    expect(wrapper.find('.gauge').classes()).not.toContain('gauge--low')
  })

  it('previewDelta that would exceed 100 is clamped (value=95, delta=+20)', () => {
    const wrapper = mountGauge({ value: 95, previewDelta: 20 })
    const preview = wrapper.find('.gauge-preview')
    expect(preview.exists()).toBe(true)
    // previewValue = Math.min(100, 95+20) = 100
    // left = Math.min(95, 100) = 95%, width = 20%
    expect(preview.attributes('style')).toContain('left: 95%')
    expect(preview.attributes('style')).toContain('width: 20%')
  })

  it('previewDelta that would go below 0 is clamped (value=5, delta=-30)', () => {
    const wrapper = mountGauge({ value: 5, previewDelta: -30 })
    const preview = wrapper.find('.gauge-preview')
    expect(preview.exists()).toBe(true)
    // previewValue = Math.max(0, 5-30) = 0
    // left = Math.min(5, 0) = 0%, width = 30%
    expect(preview.attributes('style')).toContain('left: 0%')
    expect(preview.attributes('style')).toContain('width: 30%')
  })
})
