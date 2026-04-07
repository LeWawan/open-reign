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
  <div class="gameover-screen go-screen flex flex-col items-center justify-center h-dvh px-6 py-8 text-center relative go-shake">
    <div class="gameover-content flex flex-col items-center gap-4 max-w-[340px] z-1">
      <pre
        class="gameover-art text-base leading-tight text-accent go-fade-in"
        style="text-shadow: 0 0 12px var(--color-accent-glow)"
      >{{ art }}</pre>

      <h1
        class="gameover-title font-mono text-3xl font-bold text-accent tracking-[0.2rem] m-0 overflow-hidden whitespace-nowrap go-typewriter"
        style="text-shadow: 0 0 20px var(--color-accent-glow)"
      >FIN DE PARTIE</h1>

      <p class="gameover-reason text-sm text-text-main leading-relaxed px-4 py-3 bg-bg-panel rounded-lg border-l-[3px] border-accent go-slide-reason">{{ game.gameOverReason }}</p>

      <div class="gameover-stats flex gap-8 my-2">
        <div class="stat flex flex-col items-center gap-1 go-slide-stat-1">
          <span class="stat-value text-3xl font-bold text-text-bright">{{ game.turn }}</span>
          <span class="stat-label text-xs text-text-dim uppercase tracking-wider">jours survecus</span>
        </div>
        <div class="stat flex flex-col items-center gap-1 go-slide-stat-2">
          <span class="stat-value text-3xl font-bold text-text-bright">{{ game.survivors }}</span>
          <span class="stat-label text-xs text-text-dim uppercase tracking-wider">survivants</span>
        </div>
      </div>

      <button class="btn btn-primary go-btn go-btn-primary font-mono text-base py-3.5 px-8 border-2 border-accent bg-accent text-white rounded-sm cursor-pointer transition-all duration-200 tracking-[0.05rem] mt-2 relative overflow-hidden go-slide-btn" @click="onRestart">
        Recommencer
      </button>
    </div>
  </div>
</template>

<style>
/* GameOverScreen animations — unscoped, prefixed with go- */

/* Screen shake on mount */
.go-shake {
  animation: go-screen-shake 0.5s ease-out;
}

/* Red vignette overlay */
.go-screen::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(ellipse at center, transparent 40%, rgba(233, 69, 96, 0.12) 100%);
  z-index: 0;
}

@keyframes go-screen-shake {
  0% { transform: translate(0); }
  10% { transform: translate(-6px, 3px); }
  20% { transform: translate(5px, -4px); }
  30% { transform: translate(-4px, 2px); }
  40% { transform: translate(3px, -2px); }
  50% { transform: translate(-2px, 1px); }
  60% { transform: translate(1px, -1px); }
  70%, 100% { transform: translate(0); }
}

/* Art fade-in */
.go-fade-in {
  animation: go-fade-in 0.6s ease-out 0.3s both;
}

@keyframes go-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Typewriter title */
.go-typewriter {
  width: 0;
  border-right: 2px solid var(--color-accent);
  animation:
    go-typewriter 1s steps(14) 0.5s forwards,
    go-blink-caret 0.6s step-end 3 0.5s;
}

@keyframes go-typewriter {
  from { width: 0; }
  to { width: 100%; border-right-color: transparent; }
}

@keyframes go-blink-caret {
  50% { border-right-color: transparent; }
}

/* Fade-slide-up used by reason, stats, button */
@keyframes go-fade-slide-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

.go-slide-reason {
  animation: go-fade-slide-up 0.5s ease-out 1.6s both;
}

.go-slide-stat-1 {
  animation: go-fade-slide-up 0.5s ease-out 2s both;
}

.go-slide-stat-2 {
  animation: go-fade-slide-up 0.5s ease-out 2.3s both;
}

.go-slide-btn {
  animation: go-fade-slide-up 0.5s ease-out 2.7s both;
}

/* Button scan-line hover */
.go-btn::before {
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

.go-btn:hover::before {
  opacity: 1;
}

.go-btn-primary {
  animation: go-fade-slide-up 0.5s ease-out 2.7s both, go-btn-pulse 2s ease-in-out 3.2s infinite alternate;
}

.go-btn-primary:hover {
  background: transparent;
  color: var(--color-accent);
  box-shadow: 0 0 15px var(--color-accent-glow);
}

@keyframes go-btn-pulse {
  from { box-shadow: 0 0 5px var(--color-accent-glow); }
  to { box-shadow: 0 0 20px var(--color-accent-glow), 0 0 40px var(--color-accent-dim); }
}
</style>
