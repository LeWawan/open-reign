<script setup>
import { useGameStore } from '../stores/gameStore.js'
import { asciiArt } from '../data/asciiArt.js'
import { computed } from 'vue'

const game = useGameStore()

const art = computed(() => {
  return game.turn > 20 ? asciiArt.explosion : asciiArt.zombie
})

function onRestart() {
  game.startGame()
}
</script>

<template>
  <div class="gameover-screen">
    <div class="gameover-content">
      <pre class="gameover-art">{{ art }}</pre>

      <h1 class="gameover-title">FIN DE PARTIE</h1>

      <p class="gameover-reason">{{ game.gameOverReason }}</p>

      <div class="gameover-stats">
        <div class="stat">
          <span class="stat-value">{{ game.turn }}</span>
          <span class="stat-label">tours survecus</span>
        </div>
        <div class="stat">
          <span class="stat-value">{{ game.survivors }}</span>
          <span class="stat-label">survivants</span>
        </div>
      </div>

      <button class="btn btn-primary" @click="onRestart">
        Recommencer
      </button>
    </div>
  </div>
</template>

<style scoped>
.gameover-screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100dvh;
  padding: 2rem 1.5rem;
  text-align: center;
  position: relative;
  animation: screen-shake 0.5s ease-out;
}

/* Red vignette overlay */
.gameover-screen::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(ellipse at center, transparent 40%, rgba(233, 69, 96, 0.12) 100%);
  z-index: 0;
}

@keyframes screen-shake {
  0% { transform: translate(0); }
  10% { transform: translate(-6px, 3px); }
  20% { transform: translate(5px, -4px); }
  30% { transform: translate(-4px, 2px); }
  40% { transform: translate(3px, -2px); }
  50% { transform: translate(-2px, 1px); }
  60% { transform: translate(1px, -1px); }
  70%, 100% { transform: translate(0); }
}

.gameover-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  max-width: 340px;
  z-index: 1;
}

.gameover-art {
  font-size: 1rem;
  line-height: 1.2;
  color: var(--accent);
  text-shadow: 0 0 12px var(--accent-glow);
  animation: fade-in 0.6s ease-out 0.3s both;
}

/* Typewriter effect for the title */
.gameover-title {
  font-family: var(--mono);
  font-size: 2rem;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 0.2rem;
  text-shadow: 0 0 20px var(--accent-glow);
  margin: 0;
  overflow: hidden;
  white-space: nowrap;
  width: 0;
  animation:
    typewriter 1s steps(14) 0.5s forwards,
    blink-caret 0.6s step-end 3 0.5s;
  border-right: 2px solid var(--accent);
}

@keyframes typewriter {
  from { width: 0; }
  to { width: 100%; border-right-color: transparent; }
}

@keyframes blink-caret {
  50% { border-right-color: transparent; }
}

.gameover-reason {
  font-size: 0.9rem;
  color: var(--text);
  line-height: 1.5;
  padding: 0.75rem 1rem;
  background: var(--bg-panel);
  border-radius: var(--radius-md);
  border-left: 3px solid var(--accent);
  animation: fade-slide-up 0.5s ease-out 1.6s both;
}

.gameover-stats {
  display: flex;
  gap: 2rem;
  margin: 0.5rem 0;
}

/* Stagger animation for stats */
.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  animation: fade-slide-up 0.5s ease-out both;
}

.stat:nth-child(1) {
  animation-delay: 2s;
}

.stat:nth-child(2) {
  animation-delay: 2.3s;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-bright);
}

.stat-label {
  font-size: 0.7rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.05rem;
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fade-slide-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

.btn {
  font-family: var(--mono);
  font-size: 1rem;
  padding: 0.85rem 2rem;
  border: 2px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.2s ease;
  letter-spacing: 0.05rem;
  margin-top: 0.5rem;
  animation: fade-slide-up 0.5s ease-out 2.7s both;
  position: relative;
  overflow: hidden;
}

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
  box-shadow: 0 0 15px var(--accent-glow);
}
</style>
