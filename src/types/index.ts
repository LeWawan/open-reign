/**
 * Types et interfaces globaux pour Open Reign
 */

export type Screen = 'title' | 'game' | 'gameover'

export type Phase = 'early' | 'mid' | 'late' | 'any' | 'gameover'

export type GaugeKey = 'supplies' | 'resources' | 'discretion' | 'wellbeing' | 'thirst'

export type SwipeDirection = 'left' | 'right'

export type Location = 
  | 'Paris' 
  | 'Lyon' 
  | 'Marseille' 
  | 'Bordeaux' 
  | 'Toulouse' 
  | 'Nantes' 
  | 'Lille' 
  | 'Strasbourg'

export interface Gauges {
  supplies: number
  resources: number
  discretion: number
  wellbeing: number
  thirst: number
}

export interface CardEffects extends Partial<Gauges> {
  survivors?: number
}

export interface CardChoice {
  text: string
  effects: CardEffects
  next: string | null
  gameover: string | null
}

export interface CardChoices {
  left: CardChoice | null
  right: CardChoice | null
}

export interface CardConditions {
  minSurvivors?: number
  maxSurvivors?: number
  minTurn?: number
  gauge?: GaugeKey
}

export interface Card {
  id: string
  character: string
  art: string
  phase: Phase
  conditions: CardConditions
  weight: number
  text: string
  choices: CardChoices
}

export interface SaveData {
  location: Location
  turn: number
  survivors: number
  gauges: Gauges
  usedCardIds: string[]
  currentCardId: string | undefined
  playerName?: string
}

export interface GameState {
  screen: Screen
  location: Location
  turn: number
  survivors: number
  gauges: Gauges
  currentCard: Card | null
  gameOverReason: string
  allCards: Card[]
  usedCardIds: Set<string>
  swipeDirection: SwipeDirection | null
  previewEffects: CardEffects | null
}

// Types pour les composables
export interface SwipeOptions {
  previewThreshold?: number
  swipeThreshold?: number
  enableKeyboard?: boolean
  enableVibration?: boolean
}

export interface SwipeHandlers {
  onPreview: (direction: SwipeDirection) => void
  onClearPreview: () => void
  onChoose: (direction: SwipeDirection) => void
}

export interface AnimationFlashColor {
  color: 'red' | 'green' | null
  timeout: number
}
