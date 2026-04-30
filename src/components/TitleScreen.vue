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
  <div class="title-screen ts-fog flex flex-col items-center justify-center h-dvh px-6 py-8 text-center gap-4 relative overflow-hidden">
    <div class="title-content flex flex-col items-center gap-2 z-1">
      <pre
        class="camp-art text-base leading-tight text-accent mb-4 ts-camp-breathe ts-stagger-1"
        style="text-shadow: 0 0 10px var(--color-accent-glow)"
      >{{ asciiArt.camp }}</pre>

      <h1
        class="title text-[3.2rem] font-black text-text-bright tracking-[0.2rem] m-0 relative ts-glitch-flicker"
        style="text-shadow: 0 0 20px var(--color-accent-glow); font-family: var(--font-bd-display);"
      >OPEN REIGN</h1>
      <p class="subtitle text-lg text-accent tracking-[0.15rem] ts-stagger-3">France, 2035</p>
      <p class="tagline text-sm text-text-dim mt-1 ts-stagger-4">Survivez. Choisissez. Recommencez.</p>

      <div class="actions flex flex-col gap-3 mt-8 w-full max-w-[280px] ts-stagger-5">
        <button class="btn btn-primary ts-btn ts-btn-primary font-mono text-base py-3.5 px-6 border-2 border-accent bg-accent text-white rounded-sm cursor-pointer transition-all duration-200 tracking-[0.05rem] relative overflow-hidden" @click="onNewGame">
          Nouvelle Partie
        </button>
        <button
          v-if="hasSave"
          class="btn btn-secondary ts-btn ts-btn-secondary font-mono text-base py-3.5 px-6 border-2 border-text-dim bg-transparent text-text-main rounded-sm cursor-pointer transition-all duration-200 tracking-[0.05rem] relative overflow-hidden"
          @click="onContinue"
        >
          Continuer
        </button>
      </div>
    </div>

    <p class="footer-hint absolute bottom-6 text-xs text-text-dim tracking-[0.05rem] z-1 ts-footer-fade">Swipez pour decider du sort de votre camp</p>
  </div>
</template>

<style>
/* TitleScreen animations — unscoped, prefixed with ts- */

/* Fog layers */
.ts-fog::before,
.ts-fog::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.06;
}

.ts-fog::before {
  background:
    radial-gradient(ellipse 80% 40% at 20% 50%, var(--color-accent), transparent),
    radial-gradient(ellipse 60% 50% at 80% 60%, var(--color-accent), transparent);
  animation: ts-fog-drift 12s ease-in-out infinite alternate;
}

.ts-fog::after {
  background:
    radial-gradient(ellipse 70% 35% at 60% 40%, rgba(255,255,255,0.3), transparent),
    radial-gradient(ellipse 50% 60% at 30% 70%, var(--color-accent), transparent);
  animation: ts-fog-drift 16s ease-in-out 2s infinite alternate-reverse;
}

@keyframes ts-fog-drift {
  0% { transform: translateX(-8%) translateY(5%) scale(1); }
  50% { transform: translateX(5%) translateY(-3%) scale(1.05); }
  100% { transform: translateX(8%) translateY(-8%) scale(1.1); }
}

/* Camp art breathing */
.ts-camp-breathe {
  animation: ts-camp-breathe 4s ease-in-out infinite;
}

@keyframes ts-camp-breathe {
  0%, 100% { transform: scale(1); opacity: 0.85; }
  50% { transform: scale(1.03); opacity: 1; }
}

/* Glitch effect on title */
.ts-glitch-flicker {
  animation: ts-glitch-flicker 4s linear infinite;
}

.ts-glitch-flicker::before,
.ts-glitch-flicker::after {
  content: 'OPEN REIGN';
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.ts-glitch-flicker::before {
  color: var(--color-accent);
  animation: ts-glitch-clip-top 4s linear infinite;
  clip-path: inset(0 0 65% 0);
}

.ts-glitch-flicker::after {
  color: var(--color-ok);
  animation: ts-glitch-clip-bottom 4s linear infinite;
  clip-path: inset(65% 0 0 0);
}

@keyframes ts-glitch-flicker {
  0%, 92%, 94%, 96%, 100% { opacity: 1; }
  93% { opacity: 0.85; }
  95% { opacity: 0.9; }
}

@keyframes ts-glitch-clip-top {
  0%, 90%, 100% { transform: translate(0); }
  91% { transform: translate(-3px, 1px); }
  92% { transform: translate(2px, -1px); }
  93% { transform: translate(0); }
  95% { transform: translate(2px, 1px); }
  96% { transform: translate(0); }
}

@keyframes ts-glitch-clip-bottom {
  0%, 90%, 100% { transform: translate(0); }
  91% { transform: translate(3px, -1px); }
  92% { transform: translate(-2px, 1px); }
  93% { transform: translate(0); }
  95% { transform: translate(-2px, -1px); }
  96% { transform: translate(0); }
}

/* Button scan-line hover + neon pulse */
.ts-btn::before {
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

.ts-btn:hover::before {
  opacity: 1;
}

.ts-btn-primary:hover {
  background: transparent;
  color: var(--color-accent);
  box-shadow:
    0 0 15px var(--color-accent-glow),
    inset 0 0 15px var(--color-accent-dim);
  animation: ts-btn-neon-pulse 1.5s ease-in-out infinite alternate;
}

@keyframes ts-btn-neon-pulse {
  0% { box-shadow: 0 0 10px var(--color-accent-glow), inset 0 0 10px var(--color-accent-dim); }
  100% { box-shadow: 0 0 25px var(--color-accent-glow), inset 0 0 20px var(--color-accent-dim); }
}

.ts-btn-secondary:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
  box-shadow: 0 0 10px var(--color-accent-glow);
}

/* Staggered entrance */
.ts-stagger-1, .ts-stagger-3, .ts-stagger-4, .ts-stagger-5 {
  animation: ts-slide-in 0.6s ease-out both;
}
.ts-stagger-1 { animation-delay: 0s; }
.ts-stagger-3 { animation-delay: 0.4s; }
.ts-stagger-4 { animation-delay: 0.6s; }
.ts-stagger-5 { animation-delay: 0.8s; }

@keyframes ts-slide-in {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Floating embers */
.title-content::before {
  content: '';
  position: absolute;
  width: 2px;
  height: 2px;
  border-radius: 50%;
  box-shadow:
    40px 0 #e94560, 120px 30px #e94560, 200px -20px rgba(233,69,96,0.5),
    -60px 50px #e94560, -120px -40px rgba(233,69,96,0.3), 160px 60px #e94560;
  animation: ts-embers 6s ease-in-out infinite;
  pointer-events: none;
  opacity: 0.4;
}
@keyframes ts-embers {
  0% { transform: translateY(0); opacity: 0.4; }
  50% { transform: translateY(-40px); opacity: 0.7; }
  100% { transform: translateY(-80px); opacity: 0; }
}

/* Footer fade */
.ts-footer-fade {
  animation: ts-footer-fade 3s ease-in-out infinite alternate;
}

@keyframes ts-footer-fade {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
</style>
