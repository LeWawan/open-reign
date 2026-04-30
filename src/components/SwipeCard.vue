<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useGameStore } from '../stores/gameStore.js'

const props = defineProps({
  card: { type: Object, required: true },
})

const game = useGameStore()
const playerName = computed(() => game.playerName || 'SURVIVANT')

const ART_EMOJI_MAP = {
  barricade: '🧱',
  generator: '⚡',
  water: '💧',
  survivor: '🧑',
  combat: '⚔️',
  zombie: '🧟',
  food: '🥫',
  shelter: '🏚️',
  scavenge: '🔦',
  stranger: '🚶',
  weapon: '🔫',
  medicine: '💊',
  fire: '🔥',
  rain: '🌧️',
  night: '🌙',
  default: '🃏',
}

const artEmoji = computed(() => ART_EMOJI_MAP[props.card.art] || ART_EMOJI_MAP.default)

const emit = defineEmits(['choose', 'preview', 'clear-preview', 'exit-start'])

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

const swipeIntensity = computed(() => {
  const x = Math.abs(offsetX.value)
  if (x < PREVIEW_THRESHOLD) return 0
  return Math.min(1, (x - PREVIEW_THRESHOLD) / (SWIPE_THRESHOLD - PREVIEW_THRESHOLD))
})

const tintStyle = computed(() => {
  if (swipeIntensity.value === 0) return { opacity: 0 }
  const isLeft = offsetX.value < 0
  const color = isLeft ? '233, 69, 96' : '34, 197, 94'
  return {
    opacity: swipeIntensity.value * 0.45,
    background: `radial-gradient(ellipse at ${isLeft ? '15%' : '85%'} 50%, rgba(${color}, 0.35), rgba(${color}, 0.08) 65%, transparent 95%)`,
  }
})

const dragShadow = computed(() => {
  const x = offsetX.value
  if (Math.abs(x) < PREVIEW_THRESHOLD) return '0 6px 20px rgba(0, 0, 0, 0.45)'
  const intensity = swipeIntensity.value
  const rgb = x < 0 ? '233, 69, 96' : '74, 222, 128'
  return `0 6px 20px rgba(0,0,0,0.45), 0 0 ${24 * intensity}px rgba(${rgb}, ${0.4 * intensity})`
})

const cardStyle = computed(() => {
  if (isExiting.value) {
    const exitX = exitDirection.value === 'left' ? -420 : 420
    return {
      transform: `translateX(${exitX}px) rotate(${exitX * 0.1}deg)`,
      transition: 'transform 0.35s ease-out, opacity 0.35s ease-out',
      opacity: '0',
    }
  }
  if (isDragging.value) {
    return {
      transform: `translateX(${offsetX.value}px) rotate(${rotation.value}deg)`,
      transition: 'none',
      boxShadow: dragShadow.value,
    }
  }
  return {
    transform: 'translateX(0) rotate(0deg)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  }
})

function onPointerDown(e) {
  if (isExiting.value) return
  if (e.target.closest('button')) return
  e.preventDefault()
  isDragging.value = true
  startX.value = e.clientX ?? e.touches?.[0]?.clientX ?? 0
  offsetX.value = 0
}

let lastEmittedDir = null

function onPointerMove(e) {
  if (!isDragging.value || isExiting.value) return
  e.preventDefault()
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
  if (isExiting.value) return
  navigator.vibrate?.(15)
  isExiting.value = true
  exitDirection.value = direction
  emit('clear-preview')
  emit('exit-start', direction)
  setTimeout(() => {
    emit('choose', direction)
    isExiting.value = false
    exitDirection.value = null
    offsetX.value = 0
  }, 350)
}

function onChoiceHover(direction) {
  emit('preview', direction)
}

function onChoiceLeave() {
  emit('clear-preview')
}

function onKeyDown(e) {
  if (isExiting.value) return
  if (e.key === 'ArrowLeft' || e.key === '1') {
    e.preventDefault()
    emit('preview', 'left')
    triggerChoice('left')
  } else if (e.key === 'ArrowRight' || e.key === '2') {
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
    class="swipe-card relative w-full max-w-[340px] min-h-[460px] flex flex-col cursor-grab select-none touch-none"
    :class="{ 'card-entering': !hasEntered, 'card-entered': hasEntered }"
    :style="cardStyle"
    @mousedown="onPointerDown"
    @mousemove="onPointerMove"
    @mouseup="onPointerUp"
    @mouseleave="onPointerUp"
    @touchstart="onPointerDown"
    @touchmove="onPointerMove"
    @touchend="onPointerUp"
    @touchcancel="onPointerUp"
  >
    <div class="card-tint absolute inset-0 rounded-xl pointer-events-none z-30 transition-opacity duration-150" :style="tintStyle" />

    <div class="card-body relative flex-1 flex flex-col px-4 pt-4 pb-4 gap-3">
      <div class="card-meta flex items-center justify-between">
        <span class="card-day-badge text-[0.7rem] font-extrabold tracking-wide uppercase text-text-dim">
          Jour {{ game.turn }} · {{ game.location || 'Rue principale' }}
        </span>
        <span class="card-character-tag text-[0.65rem] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/10 text-accent">
          {{ card.character }}
        </span>
      </div>

      <div class="card-illus relative w-full aspect-[5/3] rounded-2xl overflow-hidden flex items-center justify-center">
        <div class="illus-emoji text-[4.5rem] leading-none drop-shadow-sm select-none">
          {{ artEmoji }}
        </div>
      </div>

      <p class="card-text text-[0.95rem] font-semibold text-text-bright leading-snug flex-1">{{ card.text }}</p>

      <div class="card-choices flex flex-col gap-2 mt-auto">
        <button
          v-if="card.choices?.left"
          type="button"
          class="choice-btn choice-btn--left"
          @mouseenter="onChoiceHover('left')"
          @mouseleave="onChoiceLeave"
          @click.stop="triggerChoice('left')"
        >
          <span class="choice-label">{{ card.choices.left.text }}</span>
        </button>
        <button
          v-if="card.choices?.right"
          type="button"
          class="choice-btn choice-btn--right"
          @mouseenter="onChoiceHover('right')"
          @mouseleave="onChoiceLeave"
          @click.stop="triggerChoice('right')"
        >
          <span class="choice-label">{{ card.choices.right.text }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.swipe-card {
  background: var(--bg-card);
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 1.25rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04);
  overflow: hidden;
}

.card-day-badge,
.card-character-tag {
  font-family: var(--font-bd-display);
}

.swipe-card:active {
  cursor: grabbing;
}

.card-illus {
  background: linear-gradient(135deg, #fff7ed 0%, #fde68a 50%, #fca5a5 100%);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.05);
}

.card-entering {
  opacity: 0;
  transform: translateY(8px) scale(0.96);
}
.card-entered {
  animation: card-enter 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
@keyframes card-enter {
  from { opacity: 0; transform: translateY(8px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* BitLife-style pill buttons — flat, bold, full-width */
.choice-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 0.85rem 1rem;
  border: none;
  border-radius: 999px;
  font-family: var(--font-bd);
  font-size: 0.9rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.18s ease, filter 0.18s ease;
  position: relative;
  z-index: 20;
  text-align: center;
  color: white;
}

.choice-btn--left {
  background: var(--accent);
  box-shadow: 0 4px 0 #b8364c, 0 6px 14px var(--accent-glow);
}

.choice-btn--right {
  background: var(--green);
  box-shadow: 0 4px 0 #166534, 0 6px 14px var(--green-glow);
}

.choice-btn:hover {
  filter: brightness(1.08);
}

.choice-btn:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 currentColor, 0 3px 8px rgba(0, 0, 0, 0.15);
}

.choice-label {
  line-height: 1.2;
}

.card-text {
  font-weight: 600;
}
</style>
