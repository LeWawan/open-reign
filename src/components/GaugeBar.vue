<script setup>
import { computed, watch, ref, onMounted } from 'vue'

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
const changeDir = ref(null)
const displayValue = ref(props.value)
let rafId = null

watch(() => props.value, (newVal, oldVal) => {
  sparkActive.value = true
  setTimeout(() => { sparkActive.value = false }, 400)

  // Flash direction
  changeDir.value = newVal > oldVal ? 'up' : 'down'
  setTimeout(() => { changeDir.value = null }, 600)

  // Animated counter
  if (rafId) cancelAnimationFrame(rafId)
  const start = oldVal ?? newVal
  const diff = newVal - start
  const duration = 400
  const startTime = performance.now()
  function tick(now) {
    const t = Math.min(1, (now - startTime) / duration)
    displayValue.value = Math.round(start + diff * t)
    if (t < 1) rafId = requestAnimationFrame(tick)
  }
  rafId = requestAnimationFrame(tick)
})
</script>

<template>
  <div
    class="gauge w-full py-0.5"
    :class="[
      `gauge--${gaugeKey}`,
      {
        'gauge--flash-up': changeDir === 'up',
        'gauge--flash-down': changeDir === 'down',
        'gauge--low': isLow,
        'gauge--critical': isCritical,
        'gauge--discretion': gaugeKey === 'discretion',
        'gauge--spark': sparkActive,
      },
    ]"
    :style="{ '--g-color': gaugeColor, '--g-glow': gaugeGlow }"
  >
    <div class="gauge-header flex items-center gap-1 text-[0.65rem] mb-0.5">
      <span class="gauge-icon text-[0.7rem] w-4 text-center transition-[filter] duration-300">{{ icon }}</span>
      <span class="gauge-label text-text-dim flex-1 text-[0.55rem] uppercase tracking-wider opacity-70">{{ label }}</span>
      <span
        class="gauge-value font-bold text-[0.65rem] min-w-[2.2rem] text-right transition-colors duration-300"
        :style="{ color: 'var(--g-color)' }"
      >{{ displayValue }}%</span>
      <span
        v-if="previewDelta !== 0"
        class="gauge-delta text-[0.65rem] font-extrabold px-0.5 rounded-sm"
        :class="previewDelta > 0 ? 'delta-up text-ok bg-ok/10' : 'delta-down text-danger bg-danger/10'"
      >
        {{ previewDelta > 0 ? '+' : '' }}{{ previewDelta }}
      </span>
    </div>
    <div
      class="gauge-track relative w-full h-2 bg-white/5 rounded overflow-hidden shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)] transition-shadow duration-300"
      role="progressbar"
      :aria-valuenow="value"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-label="label"
    >
      <div
        class="gauge-fill absolute top-0 left-0 h-full rounded transition-[width] duration-500"
        :style="{ width: value + '%' }"
      />
      <div
        v-if="previewDelta !== 0"
        class="gauge-preview absolute top-0 h-full rounded z-[1]"
        :style="{
          left: Math.min(value, previewValue) + '%',
          width: Math.abs(previewDelta) + '%',
          backgroundColor: previewColor,
        }"
      />
    </div>
  </div>
</template>

<style>
/* Sibling separator */
.gauge + .gauge {
  border-top: 1px solid rgba(255, 255, 255, 0.03);
  margin-top: 0.1rem;
}

/* Flash on value change */
.gauge--flash-up {
  animation: gauge-flash-green 0.6s ease-out;
}
.gauge--flash-down {
  animation: gauge-flash-red 0.6s ease-out;
}
@keyframes gauge-flash-green {
  0% { background-color: rgba(74, 222, 128, 0.15); }
  100% { background-color: transparent; }
}
@keyframes gauge-flash-red {
  0% { background-color: rgba(239, 68, 68, 0.15); }
  100% { background-color: transparent; }
}

/* Fill gradient and glow */
.gauge-fill {
  transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--g-color) 90%, white) 0%,
    var(--g-color) 50%,
    color-mix(in srgb, var(--g-color) 80%, black) 100%
  );
  box-shadow: 0 0 6px var(--g-glow);
}

/* Delta pop-in + pulse */
.gauge-delta {
  animation: delta-pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), delta-pulse 0.5s ease 0.3s infinite alternate;
}
@keyframes delta-pop {
  0% { transform: scale(0); opacity: 0; }
  60% { transform: scale(1.25); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
}

@keyframes delta-pulse {
  from { opacity: 0.6; }
  to { opacity: 1; }
}

/* Preview blink animation */
.gauge-preview {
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

/* Discretion — stealth identity */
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
