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
  <div class="game-screen">
    <section class="gauges">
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

    <section class="info-bar">
      <span class="info-item">📍 {{ game.location }}</span>
      <span class="info-item">Jour {{ game.turn }}</span>
      <span class="info-item survivors-item">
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

    <section class="card-area">
      <SwipeCard
        v-if="game.currentCard"
        :key="game.currentCard.id"
        :card="game.currentCard"
        @preview="onPreview"
        @clear-preview="onClearPreview"
        @choose="onChoose"
      />
    </section>

    <section v-if="game.currentCard" class="choices">
      <div class="choice choice--left">
        <span class="choice-arrow">←</span>
        <span class="choice-text">{{ game.currentCard.choices?.left?.text }}</span>
      </div>
      <div class="choice choice--right">
        <span class="choice-text">{{ game.currentCard.choices?.right?.text }}</span>
        <span class="choice-arrow">→</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.game-screen {
  display: flex;
  flex-direction: column;
  height: 100dvh;
  padding: 0.75rem 0.75rem 0.5rem;
  gap: 0.5rem;
  position: relative;
}

/* Subtle grid background texture */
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

.gauges {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.info-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.35rem 0.25rem;
  font-size: 0.7rem;
  color: var(--text-dim);
  gap: 0.35rem;
}

.info-item {
  white-space: nowrap;
  background: var(--bg-panel);
  padding: 0.25rem 0.6rem;
  border-radius: 100px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 0.65rem;
  letter-spacing: 0.03rem;
}

.card-area {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: visible;
  position: relative;
}

.choices {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.4rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.choice {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.72rem;
  color: var(--text-dim);
  max-width: 48%;
}

.choice--left {
  text-align: left;
}

.choice--right {
  text-align: right;
  margin-left: auto;
}

.choice-arrow {
  font-size: 0.85rem;
  color: var(--accent);
  flex-shrink: 0;
}

.choice-text {
  line-height: 1.3;
}

.survivors-item {
  position: relative;
}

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
