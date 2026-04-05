<script setup>
import { useGameStore } from '../stores/gameStore.js'
import { asciiArt } from '../data/asciiArt.js'
import { computed } from 'vue'

const game = useGameStore()
const hasSave = computed(() => game.hasSave())

function onNewGame() {
  game.startGame()
}

function onContinue() {
  game.loadGame()
}
</script>

<template>
  <div class="title-screen">
    <div class="title-content">
      <pre class="camp-art">{{ asciiArt.camp }}</pre>

      <h1 class="title">OPEN REIGN</h1>
      <p class="subtitle">France, 2035</p>
      <p class="tagline">Survivez. Choisissez. Recommencez.</p>

      <div class="actions">
        <button class="btn btn-primary" @click="onNewGame">
          Nouvelle Partie
        </button>
        <button
          v-if="hasSave"
          class="btn btn-secondary"
          @click="onContinue"
        >
          Continuer
        </button>
      </div>
    </div>

    <p class="footer-hint">Swipez pour decider du sort de votre camp</p>
  </div>
</template>

<style scoped>
.title-screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100dvh;
  padding: 2rem 1.5rem;
  text-align: center;
  gap: 1rem;
  position: relative;
  overflow: hidden;
}

/* Animated fog layers */
.title-screen::before,
.title-screen::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.06;
}

.title-screen::before {
  background:
    radial-gradient(ellipse 80% 40% at 20% 50%, var(--accent), transparent),
    radial-gradient(ellipse 60% 50% at 80% 60%, var(--accent), transparent);
  animation: fog-drift 12s ease-in-out infinite alternate;
}

.title-screen::after {
  background:
    radial-gradient(ellipse 70% 35% at 60% 40%, rgba(255,255,255,0.3), transparent),
    radial-gradient(ellipse 50% 60% at 30% 70%, var(--accent), transparent);
  animation: fog-drift 16s ease-in-out 2s infinite alternate-reverse;
}

@keyframes fog-drift {
  0% { transform: translateX(-8%) translateY(5%) scale(1); }
  50% { transform: translateX(5%) translateY(-3%) scale(1.05); }
  100% { transform: translateX(8%) translateY(-8%) scale(1.1); }
}

.title-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  z-index: 1;
}

.camp-art {
  font-size: 1rem;
  line-height: 1.2;
  color: var(--accent);
  text-shadow: 0 0 10px var(--accent-glow);
  margin-bottom: 1rem;
  animation: camp-breathe 4s ease-in-out infinite;
}

@keyframes camp-breathe {
  0%, 100% { transform: scale(1); opacity: 0.85; }
  50% { transform: scale(1.03); opacity: 1; }
}

.title {
  font-family: var(--mono);
  font-size: 2.8rem;
  font-weight: 700;
  color: var(--text-bright);
  letter-spacing: 0.3rem;
  text-shadow: 0 0 20px var(--accent-glow);
  margin: 0;
  position: relative;
  animation: glitch-flicker 4s linear infinite;
}

.title::before,
.title::after {
  content: 'OPEN REIGN';
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.title::before {
  color: var(--accent);
  animation: glitch-clip-top 4s linear infinite;
  clip-path: inset(0 0 65% 0);
}

.title::after {
  color: var(--green);
  animation: glitch-clip-bottom 4s linear infinite;
  clip-path: inset(65% 0 0 0);
}

@keyframes glitch-flicker {
  0%, 92%, 94%, 96%, 100% { opacity: 1; }
  93% { opacity: 0.85; }
  95% { opacity: 0.9; }
}

@keyframes glitch-clip-top {
  0%, 90%, 100% { transform: translate(0); }
  91% { transform: translate(-3px, 1px); }
  92% { transform: translate(2px, -1px); }
  93% { transform: translate(0); }
  95% { transform: translate(2px, 1px); }
  96% { transform: translate(0); }
}

@keyframes glitch-clip-bottom {
  0%, 90%, 100% { transform: translate(0); }
  91% { transform: translate(3px, -1px); }
  92% { transform: translate(-2px, 1px); }
  93% { transform: translate(0); }
  95% { transform: translate(-2px, -1px); }
  96% { transform: translate(0); }
}

.subtitle {
  font-size: 1.2rem;
  color: var(--accent);
  letter-spacing: 0.15rem;
}

.tagline {
  font-size: 0.85rem;
  color: var(--text-dim);
  margin-top: 0.25rem;
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 2rem;
  width: 100%;
  max-width: 280px;
}

.btn {
  font-family: var(--mono);
  font-size: 1rem;
  padding: 0.85rem 1.5rem;
  border: 2px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.2s ease;
  letter-spacing: 0.05rem;
  position: relative;
  overflow: hidden;
}

/* Scan-line hover effect on buttons */
.btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(255, 255, 255, 0.04) 2px,
    rgba(255, 255, 255, 0.04) 4px
  );
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.btn:hover::before {
  opacity: 1;
}

.btn-primary {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

.btn-primary:hover {
  background: transparent;
  color: var(--accent);
  box-shadow:
    0 0 15px var(--accent-glow),
    inset 0 0 15px var(--accent-dim);
  animation: btn-neon-pulse 1.5s ease-in-out infinite alternate;
}

@keyframes btn-neon-pulse {
  0% { box-shadow: 0 0 10px var(--accent-glow), inset 0 0 10px var(--accent-dim); }
  100% { box-shadow: 0 0 25px var(--accent-glow), inset 0 0 20px var(--accent-dim); }
}

.btn-secondary {
  background: transparent;
  color: var(--text);
  border-color: var(--text-dim);
}

.btn-secondary:hover {
  border-color: var(--accent);
  color: var(--accent);
  box-shadow: 0 0 10px var(--accent-glow);
}

.footer-hint {
  position: absolute;
  bottom: 1.5rem;
  font-size: 0.75rem;
  color: var(--text-dim);
  letter-spacing: 0.05rem;
  z-index: 1;
  animation: footer-fade 3s ease-in-out infinite alternate;
}

@keyframes footer-fade {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
</style>
