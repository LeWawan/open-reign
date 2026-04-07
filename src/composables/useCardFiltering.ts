import type { Card, Phase, CardConditions } from '@/types'
import { isPhaseMatch } from './useGamePhase'

export interface GameContext {
  phase: Phase
  survivors: number
  turn: number
  usedCardIds: Set<string>
}

/**
 * Composable pour filtrer et tirer des cartes selon les conditions
 */
export function useCardFiltering() {
  /**
   * Filtre les cartes éligibles selon le contexte de jeu
   * @param allCards - Toutes les cartes disponibles
   * @param context - Contexte actuel du jeu
   * @returns Cartes éligibles
   */
  function getEligibleCards(
    allCards: Card[],
    context: GameContext
  ): Card[] {
    return allCards.filter(card => {
      // Exclure les cartes de game over
      if (card.phase === 'gameover') return false

      // Exclure les cartes avec poids <= 0
      if (card.weight <= 0) return false

      // Exclure les cartes déjà utilisées
      if (context.usedCardIds.has(card.id)) return false

      // Vérifier la correspondance de phase
      if (!isPhaseMatch(card.phase, context.phase)) return false

      // Vérifier les conditions
      if (!checkConditions(card.conditions, context)) return false

      return true
    })
  }

  /**
   * Tire une carte aléatoire selon les poids
   * @param eligibleCards - Cartes éligibles
   * @returns Carte tirée ou null si aucune carte disponible
   */
  function drawRandomCard(eligibleCards: Card[]): Card | null {
    if (eligibleCards.length === 0) return null

    const totalWeight = eligibleCards.reduce((sum, card) => sum + card.weight, 0)
    let random = Math.random() * totalWeight

    for (const card of eligibleCards) {
      random -= card.weight
      if (random <= 0) {
        return card
      }
    }

    // Fallback au cas où (ne devrait jamais arriver)
    return eligibleCards[eligibleCards.length - 1] ?? null
  }

  /**
   * Tire une carte avec fallback si aucune carte éligible
   * @param allCards - Toutes les cartes disponibles
   * @param context - Contexte actuel du jeu
   * @param hasRetried - Indique si on a déjà réessayé après avoir vidé usedCardIds
   * @returns Carte tirée ou null
   */
  function drawCardWithFallback(
    allCards: Card[],
    context: GameContext,
    hasRetried: boolean = false
  ): Card | null {
    const eligible = getEligibleCards(allCards, context)

    if (eligible.length > 0) {
      return drawRandomCard(eligible)
    }

    // Premier fallback: vider usedCardIds et réessayer
    if (!hasRetried) {
      return drawCardWithFallback(
        allCards,
        { ...context, usedCardIds: new Set() },
        true
      )
    }

    // Deuxième fallback: toute carte de la bonne phase avec poids > 0
    const fallbackCards = allCards.filter(
      card =>
        card.phase !== 'gameover' &&
        card.weight > 0 &&
        (card.phase === context.phase || card.phase === 'any')
    )

    return drawRandomCard(fallbackCards)
  }

  return {
    getEligibleCards,
    drawRandomCard,
    drawCardWithFallback
  }
}

/**
 * Vérifie si les conditions d'une carte sont remplies
 */
function checkConditions(
  conditions: CardConditions,
  context: Pick<GameContext, 'survivors' | 'turn'>
): boolean {
  if (conditions.minSurvivors !== undefined) {
    if (context.survivors < conditions.minSurvivors) return false
  }

  if (conditions.maxSurvivors !== undefined) {
    if (context.survivors > conditions.maxSurvivors) return false
  }

  if (conditions.minTurn !== undefined) {
    if (context.turn < conditions.minTurn) return false
  }

  return true
}
