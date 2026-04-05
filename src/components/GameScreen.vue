<script setup>
import { useGameStore } from '../stores/gameStore.js'
import GaugeBar from './GaugeBar.vue'
import SwipeCard from './SwipeCard.vue'

const game = useGameStore()

const gaugeKeys = ['supplies', 'resources', 'discretion', 'wellbeing']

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

function onChoose(direction) {
  game.choose(direction)
}

function getSurvivorsDelta() {
  if (!game.previewEffects) return 0
  return game.previewEffects.survivors ?? 0
}

</script>

<template>
  <div class="game-screen flex flex-col h-dvh px-3 pt-3 pb-2 gap-2 relative">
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
      <span class="info-item whitespace-nowrap bg-bg-panel px-2.5 py-1 rounded-full border border-white/[0.06] text-[0.65rem] tracking-wide">Jour {{ game.turn }}</span>
      <span class="info-item survivors-item relative whitespace-nowrap bg-bg-panel px-2.5 py-1 rounded-full border border-white/[0.06] text-[0.65rem] tracking-wide">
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
</style>
