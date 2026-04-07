<script setup>
import { ref, watch } from 'vue'
import { useGameStore } from '../stores/gameStore.js'
import GaugeBar from './GaugeBar.vue'
import SwipeCard from './SwipeCard.vue'

const game = useGameStore()

const gaugeKeys = ['supplies', 'resources', 'discretion', 'wellbeing']
const flashColor = ref(null)
const survivorsBounce = ref(false)
const dayTick = ref(false)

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
  game.choose(direction)

  // Screen flash based on biggest gauge change
  if (prevGauges) {
    let bigDelta = 0
    for (const key of gaugeKeys) {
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

  // Survivors bounce
  if (game.survivors !== prevSurvivors) {
    survivorsBounce.value = true
    setTimeout(() => { survivorsBounce.value = false }, 400)
  }

  // Day tick
  if (game.turn !== prevTurn) {
    dayTick.value = true
    setTimeout(() => { dayTick.value = false }, 300)
  }
}

function getSurvivorsDelta() {
  if (!game.previewEffects) return 0
  return game.previewEffects.survivors ?? 0
}

</script>

<template>
  <div class="game-screen flex flex-col h-dvh px-3 pt-3 pb-2 gap-2 relative">
    <!-- Screen flash overlay -->
    <div v-if="flashColor" class="fixed inset-0 pointer-events-none z-50 animate-flash-out" :class="flashColor === 'red' ? 'bg-danger/20' : 'bg-ok/20'" />
    <section class="gauges flex flex-col gap-1 pb-2 border-b border-white/5">
      <GaugeBar
        v-for="key in gaugeKeys"
        :key="key"
        :gauge-key="key"
        :label="game.gaugeLabels[key]"
        :value="game.gauges[key]"
        :icon="game.gaugeIcons[key]"
        :preview-delta="getPreviewDelta(key)"
      />
    </section>

    <section class="info-bar flex justify-between items-center py-1 px-1 text-xs text-text-dim gap-1">
      <span class="info-item whitespace-nowrap bg-bg-panel px-2.5 py-1 rounded-full border border-white/[0.06] text-[0.65rem] tracking-wide">📍 {{ game.location }}</span>
      <span class="info-item whitespace-nowrap bg-bg-panel px-2.5 py-1 rounded-full border border-white/[0.06] text-[0.65rem] tracking-wide" :class="{ 'day-tick': dayTick }">Jour {{ game.turn }}</span>
      <span class="info-item survivors-item relative whitespace-nowrap bg-bg-panel px-2.5 py-1 rounded-full border border-white/[0.06] text-[0.65rem] tracking-wide" :class="{ 'survivors-bounce': survivorsBounce }">
        👥 {{ game.survivors }}
        <span
          v-if="getSurvivorsDelta() !== 0"
          class="survivors-delta"
          :class="getSurvivorsDelta() > 0 ? 'delta-up' : 'delta-down'"
        >
          {{ getSurvivorsDelta() > 0 ? '+' : '' }}{{ getSurvivorsDelta() }}
        </span>
      </span>
    </section>

    <section class="card-area flex-1 flex items-center justify-center overflow-visible relative">
      <SwipeCard
        v-if="game.currentCard"
        :key="game.currentCard.id"
        :card="game.currentCard"
        @preview="onPreview"
        @clear-preview="onClearPreview"
        @choose="onChoose"
      />
    </section>

    <section v-if="game.currentCard" class="choices flex justify-between gap-3 py-2 border-t border-white/5">
      <div class="choice choice--left flex items-center gap-1 text-[0.72rem] text-text-dim max-w-[48%] text-left">
        <span class="choice-arrow text-sm text-accent shrink-0">←</span>
        <span class="choice-text leading-tight">{{ game.currentCard.choices?.left?.text }}</span>
      </div>
      <div class="choice choice--right flex items-center gap-1 text-[0.72rem] text-text-dim max-w-[48%] text-right ml-auto">
        <span class="choice-text leading-tight">{{ game.currentCard.choices?.right?.text }}</span>
        <span class="choice-arrow text-sm text-accent shrink-0">→</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Grid background texture */
.game-screen::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
  background-size: 24px 24px;
  mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent);
}

/* Survivors delta animation */
.survivors-delta {
  font-size: 0.6rem;
  font-weight: 800;
  margin-left: 0.2rem;
  padding: 0 0.15rem;
  border-radius: 2px;
  animation: survivors-pulse 0.5s ease infinite alternate;
}

.survivors-delta.delta-up {
  color: var(--green);
  background: rgba(74, 222, 128, 0.12);
}

.survivors-delta.delta-down {
  color: var(--red);
  background: rgba(239, 68, 68, 0.12);
}

@keyframes survivors-pulse {
  from { opacity: 0.6; }
  to { opacity: 1; }
}

/* Screen flash */
.animate-flash-out {
  animation: flash-out 0.35s ease-out forwards;
}
@keyframes flash-out {
  from { opacity: 1; }
  to { opacity: 0; }
}

/* Survivors bounce */
.survivors-bounce {
  animation: bounce-pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes bounce-pop {
  0% { transform: scale(1); }
  40% { transform: scale(1.3); }
  100% { transform: scale(1); }
}

/* Day tick */
.day-tick {
  animation: day-jitter 0.3s ease-out;
}
@keyframes day-jitter {
  0% { transform: translateY(0); }
  25% { transform: translateY(-3px); }
  50% { transform: translateY(1px); }
  100% { transform: translateY(0); }
}

/* Choice buttons breathing glow */
.choice button {
  animation: choice-breathe 2s ease-in-out infinite alternate;
}
@keyframes choice-breathe {
  from { border-color: rgba(255,255,255,0.06); }
  to { border-color: rgba(255,255,255,0.15); }
}
</style>
