<script setup>
import { ref } from 'vue'
import { useGameStore } from '../stores/gameStore.js'
import GaugeBar from './GaugeBar.vue'
import SwipeCard from './SwipeCard.vue'

const game = useGameStore()

const flashColor = ref(null)
const survivorsBounce = ref(false)
const dayTick = ref(false)
const advancing = ref(false)

const MENU_ITEMS = [
  { key: 'action', icon: '⚔', label: 'Action' },
  { key: 'inventory', icon: '🎒', label: 'Inventaire' },
  { key: 'commit', icon: '+', label: 'Avancer', primary: true },
  { key: 'relation', icon: '👥', label: 'Relation' },
  { key: 'shelter', icon: '⌂', label: 'Abris' },
]

function onExitStart() {
  advancing.value = true
}

function getPreviewDelta(key) {
  if (!game.previewEffects) return 0
  return game.previewEffects[key] ?? 0
}

function onPreview(direction) {
  game.showPreview(direction)
}

function onClearPreview() {
  game.clearPreview()
}

let prevGauges = null
function snapshotGauges() {
  prevGauges = { ...game.gauges }
}

function onChoose(direction) {
  snapshotGauges()
  const prevSurvivors = game.survivors
  const prevTurn = game.turn
  advancing.value = false
  game.choose(direction)

  if (prevGauges) {
    let bigDelta = 0
    for (const key of game.gaugeOrder) {
      const d = game.gauges[key] - prevGauges[key]
      if (Math.abs(d) > Math.abs(bigDelta)) bigDelta = d
    }
    if (bigDelta <= -10) {
      flashColor.value = 'red'
      setTimeout(() => { flashColor.value = null }, 350)
    } else if (bigDelta >= 10) {
      flashColor.value = 'green'
      setTimeout(() => { flashColor.value = null }, 350)
    }
  }

  if (game.survivors !== prevSurvivors) {
    survivorsBounce.value = true
    setTimeout(() => { survivorsBounce.value = false }, 400)
  }

  if (game.turn !== prevTurn) {
    dayTick.value = true
    setTimeout(() => { dayTick.value = false }, 300)
  }
}

function onMenuClick(key) {
  navigator.vibrate?.(5)
  // Stub: in future, open modals for inventory/relation/shelter, etc.
  // For now the central "+" button is purely decorative — choices commit via card buttons/swipe.
  void key
}
</script>

<template>
  <div class="game-screen flex flex-col h-dvh px-3 pt-2 pb-2 gap-2 relative">
    <div v-if="flashColor" class="fixed inset-0 pointer-events-none z-50 animate-flash-out" :class="flashColor === 'red' ? 'bg-danger/20' : 'bg-ok/20'" />

    <section class="card-area flex-1 flex items-center justify-center overflow-visible relative py-2">
      <div
        v-if="game.currentCard"
        :key="`peek-back-${game.currentCard.id}`"
        class="peek peek--back"
        :class="{ rising: advancing }"
        aria-hidden="true"
      />
      <div
        v-if="game.currentCard"
        :key="`peek-mid-${game.currentCard.id}`"
        class="peek peek--mid"
        :class="{ rising: advancing }"
        aria-hidden="true"
      />
      <SwipeCard
        v-if="game.currentCard"
        :key="game.currentCard.id"
        :card="game.currentCard"
        class="relative z-10"
        @preview="onPreview"
        @clear-preview="onClearPreview"
        @exit-start="onExitStart"
        @choose="onChoose"
      />
    </section>

    <section class="action-bar flex items-center justify-around gap-1 px-1">
      <button
        v-for="item in MENU_ITEMS"
        :key="item.key"
        type="button"
        class="menu-btn"
        :class="{ 'menu-btn--primary': item.primary, 'menu-btn--bounce': item.key === 'commit' && dayTick }"
        :aria-label="item.label"
        @click="onMenuClick(item.key)"
      >
        <span class="menu-btn-icon">{{ item.icon }}</span>
      </button>
    </section>

    <section class="gauges flex flex-col gap-0.5 pt-1">
      <GaugeBar
        v-for="key in game.gaugeOrder"
        :key="key"
        :gauge-key="key"
        :label="game.gaugeLabels[key]"
        :value="game.gauges[key]"
        :icon="game.gaugeIcons[key]"
        :preview-delta="getPreviewDelta(key)"
      />
    </section>
  </div>
</template>

<style scoped>
/* BitLife bottom tab bar — white surface, flat icons */
.action-bar {
  background: white;
  border-radius: 1rem;
  padding: 0.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04);
}

.menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.6rem;
  height: 2.6rem;
  background: transparent;
  border: none;
  border-radius: 0.7rem;
  color: var(--text-dim);
  cursor: pointer;
  transition: transform 0.12s ease, background 0.18s ease, color 0.18s ease;
  font-size: 1.2rem;
}

.menu-btn:hover {
  background: rgba(0, 0, 0, 0.05);
  color: var(--text-bright);
}

.menu-btn:active {
  transform: scale(0.92);
}

.menu-btn--primary {
  width: 3.2rem;
  height: 3.2rem;
  background: var(--accent);
  color: white;
  font-size: 1.8rem;
  font-weight: 800;
  box-shadow: 0 4px 0 #b8364c, 0 6px 14px var(--accent-glow);
}

.menu-btn--primary:hover {
  background: color-mix(in srgb, var(--accent) 92%, white);
}

.menu-btn--primary:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 #b8364c, 0 3px 8px var(--accent-glow);
}

.menu-btn--bounce {
  animation: menu-bounce 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes menu-bounce {
  0% { transform: scale(1); }
  40% { transform: scale(1.18); }
  100% { transform: scale(1); }
}

.animate-flash-out {
  animation: flash-out 0.35s ease-out forwards;
}
@keyframes flash-out {
  from { opacity: 1; }
  to { opacity: 0; }
}

/* Peek cards — match new card height */
.peek {
  position: absolute;
  width: 100%;
  max-width: 340px;
  min-height: 460px;
  background: var(--bg-card);
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 1.25rem;
  pointer-events: none;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
              opacity 0.35s ease-out,
              filter 0.35s ease-out;
}

.peek--mid {
  transform: translateY(8px) scale(0.96);
  opacity: 0.55;
  filter: blur(0.5px);
  z-index: 2;
}

.peek--back {
  transform: translateY(16px) scale(0.92);
  opacity: 0.3;
  filter: blur(1px);
  z-index: 1;
}

.peek--mid.rising {
  transform: translateY(0) scale(1);
  opacity: 1;
  filter: blur(0);
}

.peek--back.rising {
  transform: translateY(8px) scale(0.96);
  opacity: 0.55;
  filter: blur(0.5px);
}

@media (prefers-reduced-motion: reduce) {
  .peek--mid, .peek--back {
    filter: none;
  }
}
</style>
