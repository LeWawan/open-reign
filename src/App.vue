<script setup>
import { useGameStore } from './stores/gameStore.js'
import TitleScreen from './components/TitleScreen.vue'
import GameScreen from './components/GameScreen.vue'
import GameOverScreen from './components/GameOverScreen.vue'

const game = useGameStore()
</script>

<template>
  <TitleScreen v-if="game.screen === 'title'" />
  <GameScreen v-else-if="game.screen === 'game'" />
  <GameOverScreen v-else-if="game.screen === 'gameover'" />
</template>
