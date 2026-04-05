import { defineStore } from 'pinia'
import { parseScenarioFile } from '../data/scenarioParser.js'
import scenarioEarly from '../data/scenarios/early.md?raw'
import scenarioMid from '../data/scenarios/mid.md?raw'
import scenarioLate from '../data/scenarios/late.md?raw'
import scenarioGameover from '../data/scenarios/gameover.md?raw'

const LOCATIONS = ['Paris', 'Lyon', 'Marseille', 'Bordeaux', 'Toulouse', 'Nantes', 'Lille', 'Strasbourg']

const SAVE_KEY = 'open-reign-save'

function getInitialGauges() {
  return {
    supplies: 60,
    resources: 50,
    discretion: 80,
    wellbeing: 65
  }
}

export const useGameStore = defineStore('game', {
  state: () => ({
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
    previewEffects: null
  }),

  getters: {
    phase(state) {
      if (state.turn < 15) return 'early'
      if (state.turn < 35) return 'mid'
      return 'late'
    },

    gaugeLabels() {
      return {
        supplies: 'Vivres',
        resources: 'Ressources',
        discretion: 'Discrétion',
        wellbeing: 'Bien-être'
      }
    },

    gaugeIcons() {
      return {
        supplies: '🍞',
        resources: '🔧',
        discretion: '🤫',
        wellbeing: '💚'
      }
    },

    isGameOver(state) {
      return Object.values(state.gauges).some(v => v <= 0)
    },

    gameOverGauge(state) {
      for (const [key, val] of Object.entries(state.gauges)) {
        if (val <= 0) return key
      }
      return null
    }
  },

  actions: {
    loadScenarios() {
      const early = parseScenarioFile(scenarioEarly)
      const mid = parseScenarioFile(scenarioMid)
      const late = parseScenarioFile(scenarioLate)
      const gameover = parseScenarioFile(scenarioGameover)
      this.allCards = [...early, ...mid, ...late, ...gameover]
    },

    startGame() {
      this.location = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)]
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

    drawCard(retried = false) {
      const phase = this.phase
      const eligible = this.allCards.filter(card => {
        if (card.phase === 'gameover') return false
        if (card.weight <= 0) return false
        if (this.usedCardIds.has(card.id)) return false

        const phaseMatch = card.phase === 'any' || card.phase === phase
        if (!phaseMatch) return false

        const cond = card.conditions
        if (cond.minSurvivors && this.survivors < cond.minSurvivors) return false
        if (cond.maxSurvivors && this.survivors > cond.maxSurvivors) return false
        if (cond.minTurn && this.turn < cond.minTurn) return false

        return true
      })

      if (eligible.length === 0) {
        if (retried) {
          const fallback = this.allCards.filter(
            c => c.phase !== 'gameover' && c.weight > 0 && (c.phase === phase || c.phase === 'any')
          )
          if (fallback.length === 0) return
          this.currentCard = fallback[Math.floor(Math.random() * fallback.length)]
          return
        }
        this.usedCardIds.clear()
        return this.drawCard(true)
      }

      const totalWeight = eligible.reduce((sum, c) => sum + c.weight, 0)
      let random = Math.random() * totalWeight
      for (const card of eligible) {
        random -= card.weight
        if (random <= 0) {
          this.currentCard = card
          return
        }
      }
      this.currentCard = eligible[eligible.length - 1]
    },

    showPreview(direction) {
      if (!this.currentCard) return
      this.swipeDirection = direction
      this.previewEffects = this.currentCard.choices[direction]?.effects || {}
    },

    clearPreview() {
      this.swipeDirection = null
      this.previewEffects = null
    },

    choose(direction) {
      if (!this.currentCard) return

      const choice = this.currentCard.choices[direction]
      if (!choice) return

      for (const [key, value] of Object.entries(choice.effects)) {
        if (key === 'survivors') {
          this.survivors = Math.max(0, this.survivors + value)
        } else if (this.gauges[key] !== undefined) {
          this.gauges[key] = Math.max(0, Math.min(100, this.gauges[key] + value))
        }
      }

      this.usedCardIds.add(this.currentCard.id)
      this.turn++
      this.swipeDirection = null
      this.previewEffects = null

      if (choice.gameover) {
        this.gameOverReason = choice.gameover
        this.screen = 'gameover'
        this.clearSave()
        return
      }

      if (this.isGameOver) {
        const gauge = this.gameOverGauge
        const gameoverCard = this.allCards.find(
          c => c.phase === 'gameover' && c.conditions.gauge === gauge
        )
        this.gameOverReason = gameoverCard
          ? gameoverCard.text
          : `Votre camp s'est effondré. La jauge ${this.gaugeLabels[gauge]} est tombée à zéro.`
        this.screen = 'gameover'
        this.clearSave()
        return
      }

      if (choice.next) {
        const nextCard = this.allCards.find(c => c.id === choice.next)
        if (nextCard) {
          this.currentCard = nextCard
          this.saveGame()
          return
        }
      }

      this.drawCard()
      this.saveGame()
    },

    saveGame() {
      const save = {
        location: this.location,
        turn: this.turn,
        survivors: this.survivors,
        gauges: { ...this.gauges },
        usedCardIds: [...this.usedCardIds],
        currentCardId: this.currentCard?.id
      }
      localStorage.setItem(SAVE_KEY, JSON.stringify(save))
    },

    loadGame() {
      const raw = localStorage.getItem(SAVE_KEY)
      if (!raw) return false

      try {
        const save = JSON.parse(raw)

        if (typeof save.turn !== 'number' || save.turn < 0) return false
        if (typeof save.survivors !== 'number') return false
        if (!save.gauges || typeof save.gauges !== 'object') return false
        if (!LOCATIONS.includes(save.location)) return false

        const initialGauges = getInitialGauges()
        for (const key of Object.keys(initialGauges)) {
          if (typeof save.gauges[key] !== 'number') return false
          save.gauges[key] = Math.max(0, Math.min(100, save.gauges[key]))
        }

        this.loadScenarios()
        this.location = save.location
        this.turn = save.turn
        this.survivors = Math.max(0, save.survivors)
        this.gauges = save.gauges
        this.usedCardIds = new Set(Array.isArray(save.usedCardIds) ? save.usedCardIds : [])
        this.gameOverReason = ''
        this.swipeDirection = null
        this.previewEffects = null

        const card = this.allCards.find(c => c.id === save.currentCardId)
        if (card) {
          this.currentCard = card
        } else {
          this.drawCard()
        }
        this.screen = 'game'
        return true
      } catch {
        return false
      }
    },

    hasSave() {
      return !!localStorage.getItem(SAVE_KEY)
    },

    clearSave() {
      localStorage.removeItem(SAVE_KEY)
    }
  }
})
