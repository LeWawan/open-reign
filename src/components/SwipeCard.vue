<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { asciiArt } from '../data/asciiArt.js'

const props = defineProps({
  card: { type: Object, required: true },
})

const artDisplay = computed(() => asciiArt[props.card.art] || asciiArt.survivor)

const emit = defineEmits(['choose', 'preview', 'clear-preview'])

const SWIPE_THRESHOLD = 100
const PREVIEW_THRESHOLD = 30

const offsetX = ref(0)
const isDragging = ref(false)
const isExiting = ref(false)
const exitDirection = ref(null)
const startX = ref(0)
const cardEl = ref(null)

const rotation = computed(() => offsetX.value * 0.12)
const tiltY = computed(() => offsetX.value * 0.05)

const dragShadow = computed(() => {
  const x = offsetX.value
  if (Math.abs(x) < PREVIEW_THRESHOLD) return '0 4px 24px rgba(0, 0, 0, 0.4)'
  const intensity = Math.min(1, (Math.abs(x) - PREVIEW_THRESHOLD) / (SWIPE_THRESHOLD - PREVIEW_THRESHOLD))
  if (x < 0) {
    return `0 4px 24px rgba(0,0,0,0.4), 0 0 ${20 * intensity}px rgba(239, 68, 68, ${0.3 * intensity})`
  }
  return `0 4px 24px rgba(0,0,0,0.4), 0 0 ${20 * intensity}px rgba(74, 222, 128, ${0.3 * intensity})`
})

const cardStyle = computed(() => {
  if (isExiting.value) {
    const exitX = exitDirection.value === 'left' ? -400 : 400
    return {
      transform: `translateX(${exitX}px) rotate(${exitX * 0.12}deg)`,
      transition: 'transform 0.35s ease-out, opacity 0.35s ease-out',
      opacity: '0',
    }
  }
  if (isDragging.value) {
    return {
      transform: `perspective(800px) translateX(${offsetX.value}px) rotate(${rotation.value}deg) rotateY(${tiltY.value}deg)`,
      transition: 'none',
      boxShadow: dragShadow.value,
    }
  }
  return {
    transform: 'perspective(800px) translateX(0) rotate(0deg) rotateY(0deg)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  }
})

const hintLeft = computed(() => {
  if (offsetX.value < -PREVIEW_THRESHOLD) {
    return Math.min(1, (Math.abs(offsetX.value) - PREVIEW_THRESHOLD) / (SWIPE_THRESHOLD - PREVIEW_THRESHOLD))
  }
  return 0
})

const hintRight = computed(() => {
  if (offsetX.value > PREVIEW_THRESHOLD) {
    return Math.min(1, (offsetX.value - PREVIEW_THRESHOLD) / (SWIPE_THRESHOLD - PREVIEW_THRESHOLD))
  }
  return 0
})

function onPointerDown(e) {
  if (isExiting.value) return
  isDragging.value = true
  startX.value = e.clientX ?? e.touches?.[0]?.clientX ?? 0
  offsetX.value = 0
}

let lastEmittedDir = null

function onPointerMove(e) {
  if (!isDragging.value || isExiting.value) return
  const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0
  offsetX.value = clientX - startX.value

  const dir = offsetX.value < -PREVIEW_THRESHOLD ? 'left'
    : offsetX.value > PREVIEW_THRESHOLD ? 'right' : null

  if (dir !== lastEmittedDir) {
    lastEmittedDir = dir
    dir ? emit('preview', dir) : emit('clear-preview')
  }
}

function onPointerUp() {
  if (!isDragging.value || isExiting.value) return
  isDragging.value = false
  lastEmittedDir = null

  if (offsetX.value < -SWIPE_THRESHOLD) {
    triggerChoice('left')
  } else if (offsetX.value > SWIPE_THRESHOLD) {
    triggerChoice('right')
  } else {
    offsetX.value = 0
    emit('clear-preview')
  }
}

function triggerChoice(direction) {
  isExiting.value = true
  exitDirection.value = direction
  emit('clear-preview')
  setTimeout(() => {
    emit('choose', direction)
    isExiting.value = false
    exitDirection.value = null
    offsetX.value = 0
  }, 350)
}

function onKeyDown(e) {
  if (isExiting.value) return
  if (e.key === 'ArrowLeft') {
    e.preventDefault()
    emit('preview', 'left')
    triggerChoice('left')
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    emit('preview', 'right')
    triggerChoice('right')
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <div
    ref="cardEl"
    class="swipe-card"
    :style="cardStyle"
    @mousedown.prevent="onPointerDown"
    @mousemove.prevent="onPointerMove"
    @mouseup="onPointerUp"
    @mouseleave="onPointerUp"
    @touchstart.prevent="onPointerDown"
    @touchmove.prevent="onPointerMove"
    @touchend="onPointerUp"
    @touchcancel="onPointerUp"
  >
    <div class="card-hint card-hint--left" :style="{ opacity: hintLeft }">
      {{ card.choices?.left?.text || '<<<' }}
    </div>
    <div class="card-hint card-hint--right" :style="{ opacity: hintRight }">
      {{ card.choices?.right?.text || '>>>' }}
    </div>

    <div class="card-character">{{ card.character }}</div>

    <pre class="card-art">{{ artDisplay }}</pre>

    <p class="card-text">{{ card.text }}</p>
  </div>
</template>

<style scoped>
.swipe-card {
  position: relative;
  background: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-lg);
  padding: 1.25rem 1rem;
  width: 100%;
  max-width: 340px;
  min-height: 260px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  cursor: grab;
  user-select: none;
  touch-action: none;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
  transform-style: preserve-3d;
}

/* Weathered paper texture via noise-like pattern */
.swipe-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius-lg);
  pointer-events: none;
  background:
    radial-gradient(ellipse at 20% 15%, rgba(255,255,255,0.03), transparent 50%),
    radial-gradient(ellipse at 80% 85%, rgba(0,0,0,0.15), transparent 50%);
  mix-blend-mode: overlay;
}

/* Aged corner folds */
.swipe-card::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 24px;
  height: 24px;
  background: linear-gradient(225deg, var(--bg) 50%, rgba(255,255,255,0.04) 50%);
  border-radius: 0 var(--radius-lg) 0 0;
  pointer-events: none;
}

.swipe-card:active {
  cursor: grabbing;
}

.card-hint {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05rem;
  padding: 0.4rem 0.6rem;
  border-radius: var(--radius-sm);
  pointer-events: none;
  transition: opacity 0.15s ease;
  max-width: 40%;
  text-align: center;
}

.card-hint--left {
  left: -0.5rem;
  transform: translateY(-50%) translateX(-100%);
  color: var(--accent);
  border: 2px solid var(--accent);
  background: rgba(233, 69, 96, 0.15);
  box-shadow: 0 0 12px var(--accent-glow), inset 0 0 8px rgba(233, 69, 96, 0.1);
}

.card-hint--right {
  right: -0.5rem;
  transform: translateY(-50%) translateX(100%);
  color: var(--green);
  border: 2px solid var(--green);
  background: rgba(74, 222, 128, 0.15);
  box-shadow: 0 0 12px var(--green-glow), inset 0 0 8px rgba(74, 222, 128, 0.1);
}

.card-character {
  font-size: 0.8rem;
  color: var(--accent);
  font-weight: 600;
  letter-spacing: 0.05rem;
  text-transform: uppercase;
}

.card-art {
  font-size: 0.8rem;
  line-height: 1.15;
  color: var(--text-dim);
  text-align: center;
}

.card-text {
  font-size: 0.85rem;
  color: var(--text-bright);
  text-align: center;
  line-height: 1.45;
  padding: 0 0.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding-top: 0.6rem;
}
</style>
