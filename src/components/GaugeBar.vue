<script setup>
import { computed, watch, ref } from 'vue'

const props = defineProps({
  gaugeKey: { type: String, default: '' },
  label: { type: String, required: true },
  value: { type: Number, required: true },
  icon: { type: String, default: '' },
  previewDelta: { type: Number, default: 0 },
})

const gaugeColor = computed(() => {
  const map = {
    supplies: 'var(--gauge-supplies)',
    resources: 'var(--gauge-resources)',
    discretion: 'var(--gauge-discretion)',
    wellbeing: 'var(--gauge-wellbeing)',
  }
  return map[props.gaugeKey] || 'var(--text-dim)'
})

const gaugeGlow = computed(() => {
  const map = {
    supplies: 'var(--gauge-supplies-glow)',
    resources: 'var(--gauge-resources-glow)',
    discretion: 'var(--gauge-discretion-glow)',
    wellbeing: 'var(--gauge-wellbeing-glow)',
  }
  return map[props.gaugeKey] || 'transparent'
})

const previewColor = computed(() => {
  if (props.previewDelta > 0) return 'var(--green)'
  if (props.previewDelta < 0) return 'var(--red)'
  return 'transparent'
})

const previewValue = computed(() => {
  return Math.max(0, Math.min(100, props.value + props.previewDelta))
})

const isLow = computed(() => props.value <= 20)
const isCritical = computed(() => props.value <= 15)
const sparkActive = ref(false)

watch(() => props.value, () => {
  sparkActive.value = true
  setTimeout(() => { sparkActive.value = false }, 400)
})
</script>

<template>
  <div
    class="gauge"
    :class="[
      `gauge--${gaugeKey}`,
      {
        'gauge--low': isLow,
        'gauge--critical': isCritical,
        'gauge--discretion': gaugeKey === 'discretion',
        'gauge--spark': sparkActive,
      },
    ]"
    :style="{ '--g-color': gaugeColor, '--g-glow': gaugeGlow }"
  >
    <div class="gauge-header">
      <span class="gauge-icon">{{ icon }}</span>
      <span class="gauge-label">{{ label }}</span>
      <span class="gauge-value">{{ value }}%</span>
      <span
        v-if="previewDelta !== 0"
        class="gauge-delta"
        :class="previewDelta > 0 ? 'delta-up' : 'delta-down'"
      >
        {{ previewDelta > 0 ? '+' : '' }}{{ previewDelta }}
      </span>
    </div>
    <div class="gauge-track" role="progressbar" :aria-valuenow="value" aria-valuemin="0" aria-valuemax="100" :aria-label="label">
      <div
        class="gauge-fill"
        :style="{ width: value + '%' }"
      />
      <div
        v-if="previewDelta !== 0"
        class="gauge-preview"
        :style="{
          left: Math.min(value, previewValue) + '%',
          width: Math.abs(previewDelta) + '%',
          backgroundColor: previewColor,
        }"
      />
    </div>
  </div>
</template>

<style scoped>
.gauge {
  --g-color: var(--text-dim);
  --g-glow: transparent;
  width: 100%;
  padding: 0.15rem 0;
}

.gauge + .gauge {
  border-top: 1px solid rgba(255, 255, 255, 0.03);
  margin-top: 0.1rem;
}

.gauge-header {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.65rem;
  margin-bottom: 2px;
}

.gauge-icon {
  font-size: 0.7rem;
  width: 1rem;
  text-align: center;
  transition: filter 0.3s ease;
}

.gauge-label {
  color: var(--text-dim);
  flex: 1;
  font-size: 0.55rem;
  text-transform: uppercase;
  letter-spacing: 0.04rem;
  opacity: 0.7;
}

.gauge-value {
  color: var(--g-color);
  font-weight: 700;
  font-size: 0.65rem;
  min-width: 2.2rem;
  text-align: right;
  transition: color 0.3s ease;
}

/* Delta */
.gauge-delta {
  font-size: 0.65rem;
  font-weight: 800;
  padding: 0 0.15rem;
  border-radius: 2px;
  animation: delta-pulse 0.5s ease infinite alternate;
}

.delta-up {
  color: var(--green);
  background: rgba(74, 222, 128, 0.1);
}

.delta-down {
  color: var(--red);
  background: rgba(239, 68, 68, 0.1);
}

@keyframes delta-pulse {
  from { opacity: 0.6; }
  to { opacity: 1; }
}

/* Track */
.gauge-track {
  position: relative;
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  overflow: hidden;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.4);
  transition: box-shadow 0.3s ease;
}

/* Fill */
.gauge-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: 4px;
  transition: width 0.5s ease;
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--g-color) 90%, white) 0%,
    var(--g-color) 50%,
    color-mix(in srgb, var(--g-color) 80%, black) 100%
  );
  box-shadow: 0 0 6px var(--g-glow);
}

/* Preview */
.gauge-preview {
  position: absolute;
  top: 0;
  height: 100%;
  border-radius: 4px;
  opacity: 0.45;
  z-index: 1;
  animation: preview-blink 0.8s ease infinite alternate;
}

@keyframes preview-blink {
  from { opacity: 0.2; }
  to { opacity: 0.55; }
}

/* Spark (value change) */
.gauge--spark .gauge-track {
  animation: gauge-spark 0.4s ease-out;
}

@keyframes gauge-spark {
  0% { box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.4), 0 0 8px var(--g-glow); }
  100% { box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.4); }
}

/* Low (<= 20%) */
.gauge--low .gauge-fill {
  animation: low-pulse 1.2s ease infinite alternate;
}

@keyframes low-pulse {
  from { opacity: 0.6; }
  to { opacity: 1; }
}

/* Critical (<= 15%) */
.gauge--critical .gauge-track {
  box-shadow:
    inset 0 1px 2px rgba(0, 0, 0, 0.4),
    0 0 8px rgba(239, 68, 68, 0.3);
  animation: critical-glow 0.8s ease-in-out infinite alternate;
}

.gauge--critical .gauge-fill {
  background: linear-gradient(180deg, #ff6b6b, var(--red), #8b1a1a);
  box-shadow: 0 0 10px rgba(239, 68, 68, 0.5);
}

.gauge--critical .gauge-icon {
  animation: icon-shake 0.4s ease-in-out infinite;
}

.gauge--critical .gauge-value {
  color: var(--red);
  animation: critical-flash 0.8s ease-in-out infinite alternate;
}

@keyframes critical-glow {
  from { box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.4), 0 0 4px rgba(239, 68, 68, 0.2); }
  to { box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.4), 0 0 12px rgba(239, 68, 68, 0.5); }
}

@keyframes icon-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-1px) rotate(-2deg); }
  75% { transform: translateX(1px) rotate(2deg); }
}

@keyframes critical-flash {
  from { opacity: 0.6; }
  to { opacity: 1; }
}

/* Discretion — subtle stealth identity */
.gauge--discretion .gauge-label {
  font-style: italic;
}

.gauge--discretion .gauge-icon {
  animation: stealth-pulse 3s ease-in-out infinite;
}

@keyframes stealth-pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .gauge-delta,
  .gauge--critical .gauge-icon,
  .gauge--critical .gauge-track,
  .gauge--critical .gauge-value,
  .gauge--discretion .gauge-icon,
  .gauge--low .gauge-fill,
  .gauge--spark .gauge-track,
  .gauge-preview {
    animation: none !important;
  }
}
</style>
