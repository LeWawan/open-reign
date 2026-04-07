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
const hasEntered = ref(false)

onMounted(() => {
  requestAnimationFrame(() => { hasEntered.value = true })
})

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
    if (dir && !lastEmittedDir) navigator.vibrate?.(5)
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
  navigator.vibrate?.(15)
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
    class="swipe-card relative bg-bg-card border border-white/[0.08] rounded-xl px-4 py-5 w-full max-w-[340px] min-h-[260px] flex flex-col items-center gap-2.5 cursor-grab select-none touch-none shadow-lg"
    :class="{ 'card-entering': !hasEntered, 'card-entered': hasEntered }"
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
    <div class="card-hint card-hint--left absolute top-1/2 text-xs font-bold uppercase tracking-wide px-2.5 py-1.5 rounded pointer-events-none max-w-[40%] text-center" :style="{ opacity: hintLeft }">
      {{ card.choices?.left?.text || '<<<' }}
    </div>
    <div class="card-hint card-hint--right absolute top-1/2 text-xs font-bold uppercase tracking-wide px-2.5 py-1.5 rounded pointer-events-none max-w-[40%] text-center" :style="{ opacity: hintRight }">
      {{ card.choices?.right?.text || '>>>' }}
    </div>

    <div class="card-character text-xs text-accent font-semibold tracking-wide uppercase">{{ card.character }}</div>

    <pre class="card-art text-xs leading-tight text-text-dim text-center">{{ artDisplay }}</pre>

    <p class="card-text text-sm text-text-bright text-center leading-relaxed px-1">{{ card.text }}</p>
  </div>
</template>

<style scoped>
/* Preserve 3D for card tilt effect */
.swipe-card {
  transform-style: preserve-3d;
}

/* Weathered paper texture */
.swipe-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius-xl);
  pointer-events: none;
  background:
    radial-gradient(ellipse at 20% 15%, rgba(255,255,255,0.03), transparent 50%),
    radial-gradient(ellipse at 80% 85%, rgba(0,0,0,0.15), transparent 50%);
  mix-blend-mode: overlay;
}

/* Aged corner fold */
.swipe-card::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 24px;
  height: 24px;
  background: linear-gradient(225deg, var(--bg) 50%, rgba(255,255,255,0.04) 50%);
  border-radius: 0 var(--radius-xl) 0 0;
  pointer-events: none;
}

.swipe-card:active {
  cursor: grabbing;
}

/* Card entrance bounce */
.card-entering {
  opacity: 0;
  transform: translateY(30px) scale(0.95);
}
.card-entered {
  animation: card-enter 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
@keyframes card-enter {
  from { opacity: 0; transform: translateY(30px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* Hint positioning and transitions */
.card-hint {
  transition: opacity 0.15s ease, transform 0.2s ease;
}
.card-hint--left, .card-hint--right {
  transition: opacity 0.15s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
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

/* Card text separator */
.card-text {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding-top: 0.6rem;
}
</style>
