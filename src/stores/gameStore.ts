import { defineStore } from 'pinia'
import { computed } from 'vue'
import { parseScenarioFile } from '../data/scenarioParser'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { useGamePhase } from '@/composables/useGamePhase'
import { useCardFiltering } from '@/composables/useCardFiltering'
import type { 
  Screen, 
  Location, 
  Card, 
  Gauges, 
  GaugeKey, 
  SwipeDirection, 
  CardEffects,
  SaveData 
} from '@/types'

import scenarioEarly from '../data/scenarios/early.md?raw'
import scenarioMid from '../data/scenarios/mid.md?raw'
import scenarioLate from '../data/scenarios/late.md?raw'
import scenarioGameover from '../data/scenarios/gameover.md?raw'

const LOCATIONS: readonly Location[] = [
  'Paris',
  'Lyon',
  'Marseille',
  'Bordeaux',
  'Toulouse',
  'Nantes',
  'Lille',
  'Strasbourg'
] as const

const SAVE_KEY = 'open-reign-save'

function getInitialGauges(): Gauges {
  return {
    supplies: 60,
    resources: 50,
    discretion: 80,
    wellbeing: 65,
    thirst: 75
  }
}

const DAILY_DECAY: Partial<Record<GaugeKey, number>> = {
  supplies: -3,
  thirst: -5
}

interface GameStoreState {
  screen: Screen
  location: Location | ''
  turn: number
  survivors: number
  gauges: Gauges
  currentCard: Card | null
  gameOverReason: string
  allCards: Card[]
  usedCardIds: Set<string>
  swipeDirection: SwipeDirection | null
  previewEffects: CardEffects | null
  playerName: string
}

export const useGameStore = defineStore('game', {
  state: (): GameStoreState => ({
    screen: 'title',
    location: '',
    turn: 0,
    survivors: 2,
    gauges: getInitialGauges(),
    currentCard: null,
    gameOverReason: '',
    allCards: [],
    usedCardIds: new Set(),
    swipeDirection: null,
    previewEffects: null,
    playerName: ''
  }),

  getters: {
    phase(state) {
      const turnRef = computed(() => state.turn)
      return useGamePhase(turnRef).value
    },

    gaugeLabels(): Record<GaugeKey, string> {
      return {
        wellbeing: 'Santé',
        thirst: 'Soif',
        resources: 'Énergie',
        supplies: 'Faim',
        discretion: 'Moral'
      }
    },

    gaugeIcons(): Record<GaugeKey, string> {
      return {
        wellbeing: '❤',
        thirst: '💧',
        resources: '⚡',
        supplies: '🍞',
        discretion: '🧠'
      }
    },

    gaugeOrder(): GaugeKey[] {
      return ['wellbeing', 'thirst', 'resources', 'supplies', 'discretion']
    },

    isGameOver(state): boolean {
      return Object.values(state.gauges).some(v => v <= 0)
    },

    gameOverGauge(state): GaugeKey | null {
      for (const [key, val] of Object.entries(state.gauges)) {
        if (val <= 0) return key as GaugeKey
      }
      return null
    }
  },

  actions: {
    loadScenarios(): void {
      const early = parseScenarioFile(scenarioEarly)
      const mid = parseScenarioFile(scenarioMid)
      const late = parseScenarioFile(scenarioLate)
      const gameover = parseScenarioFile(scenarioGameover)
      this.allCards = [...early, ...mid, ...late, ...gameover]
    },

    startGame(): void {
      const randomIndex = Math.floor(Math.random() * LOCATIONS.length)
      const location = LOCATIONS[randomIndex]
      
      if (!location) {
        throw new Error('Failed to select location')
      }

      this.location = location
      this.turn = 0
      this.survivors = 2
      this.gauges = getInitialGauges()
      this.usedCardIds = new Set()
      this.gameOverReason = ''
      this.swipeDirection = null
      this.previewEffects = null
      this.loadScenarios()
      this.drawCard()
      this.screen = 'game'
    },

    setPlayerName(name: string): void {
      this.playerName = name.trim().slice(0, 20)
    },

    drawCard(): void {
      const { drawCardWithFallback } = useCardFiltering()
      
      const card = drawCardWithFallback(this.allCards, {
        phase: this.phase,
        survivors: this.survivors,
        turn: this.turn,
        usedCardIds: this.usedCardIds
      })

      this.currentCard = card
    },

    showPreview(direction: SwipeDirection): void {
      if (!this.currentCard) return
      this.swipeDirection = direction
      this.previewEffects = this.currentCard.choices[direction]?.effects || {}
    },

    clearPreview(): void {
      this.swipeDirection = null
      this.previewEffects = null
    },

    choose(direction: SwipeDirection): void {
      if (!this.currentCard) return

      const choice = this.currentCard.choices[direction]
      if (!choice) return

      // Appliquer les effets
      for (const [key, value] of Object.entries(choice.effects)) {
        if (key === 'survivors') {
          this.survivors = Math.max(0, this.survivors + value)
        } else if (key in this.gauges) {
          const gaugeKey = key as GaugeKey
          this.gauges[gaugeKey] = Math.max(0, Math.min(100, this.gauges[gaugeKey] + value))
        }
      }

      this.usedCardIds.add(this.currentCard.id)
      this.turn++

      // Daily decay (Soif & Faim) per game design doc
      for (const [key, delta] of Object.entries(DAILY_DECAY)) {
        const gaugeKey = key as GaugeKey
        if (gaugeKey in this.gauges) {
          this.gauges[gaugeKey] = Math.max(0, Math.min(100, this.gauges[gaugeKey] + delta))
        }
      }

      this.swipeDirection = null
      this.previewEffects = null

      // Game over personnalisé
      if (choice.gameover) {
        this.gameOverReason = choice.gameover
        this.screen = 'gameover'
        this.clearSave()
        return
      }

      // Game over par jauge
      if (this.isGameOver) {
        const gauge = this.gameOverGauge
        const gameoverCard = this.allCards.find(
          c => c.phase === 'gameover' && c.conditions.gauge === gauge
        )
        this.gameOverReason = gameoverCard
          ? gameoverCard.text
          : `Votre camp s'est effondré. La jauge ${gauge ? this.gaugeLabels[gauge] : 'inconnue'} est tombée à zéro.`
        this.screen = 'gameover'
        this.clearSave()
        return
      }

      // Carte suivante spécifique
      if (choice.next) {
        const nextCard = this.allCards.find(c => c.id === choice.next)
        if (nextCard) {
          this.currentCard = nextCard
          this.saveGame()
          return
        }
      }

      // Carte aléatoire
      this.drawCard()
      this.saveGame()
    },

    saveGame(): void {
      if (!this.location) return

      const save: SaveData = {
        location: this.location,
        turn: this.turn,
        survivors: this.survivors,
        gauges: { ...this.gauges },
        usedCardIds: [...this.usedCardIds],
        currentCardId: this.currentCard?.id,
        playerName: this.playerName
      }

      const storage = useLocalStorage(SAVE_KEY)
      storage.save(save)
    },

    loadGame(): boolean {
      const storage = useLocalStorage(SAVE_KEY)
      const save = storage.load()

      if (!save) return false

      this.loadScenarios()
      this.location = save.location
      this.turn = save.turn
      this.survivors = save.survivors
      // Migration: ensure thirst gauge exists for older saves
      this.gauges = { ...getInitialGauges(), ...save.gauges }
      this.usedCardIds = new Set(save.usedCardIds)
      this.gameOverReason = ''
      this.swipeDirection = null
      this.previewEffects = null
      this.playerName = save.playerName ?? ''

      const card = this.allCards.find(c => c.id === save.currentCardId)
      if (card) {
        this.currentCard = card
      } else {
        this.drawCard()
      }

      this.screen = 'game'
      return true
    },

    hasSave(): boolean {
      const storage = useLocalStorage(SAVE_KEY)
      return storage.exists()
    },

    clearSave(): void {
      const storage = useLocalStorage(SAVE_KEY)
      storage.clear()
    }
  }
})
