import { computed, type ComputedRef } from 'vue'
import type { Phase } from '@/types'

/**
 * Composable pour gérer les phases du jeu en fonction du tour actuel
 * @param turn - Ref ou ComputedRef du tour actuel
 * @returns Phase actuelle calculée
 */
export function useGamePhase(turn: ComputedRef<number> | { value: number }): ComputedRef<Phase> {
  return computed(() => {
    const currentTurn = 'value' in turn ? turn.value : turn
    
    if (currentTurn < 15) return 'early'
    if (currentTurn < 35) return 'mid'
    return 'late'
  })
}

/**
 * Vérifie si une phase donnée correspond à la phase actuelle ou à 'any'
 * @param cardPhase - Phase de la carte
 * @param currentPhase - Phase actuelle du jeu
 * @returns true si la carte est éligible pour cette phase
 */
export function isPhaseMatch(cardPhase: Phase, currentPhase: Phase): boolean {
  return cardPhase === 'any' || cardPhase === currentPhase
}

/**
 * Retourne les bornes de tours pour une phase donnée
 * @param phase - Phase du jeu
 * @returns Objet avec min et max tours
 */
export function getPhaseTurnRange(phase: Phase): { min: number; max: number | null } {
  switch (phase) {
    case 'early':
      return { min: 0, max: 14 }
    case 'mid':
      return { min: 15, max: 34 }
    case 'late':
      return { min: 35, max: null }
    case 'any':
      return { min: 0, max: null }
    case 'gameover':
      return { min: 0, max: null }
  }
}
