import type { SaveData, Location, Gauges } from '@/types'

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

/**
 * Composable pour gérer le localStorage de manière typée et validée
 */
export function useLocalStorage(saveKey: string) {
  /**
   * Sauvegarde les données du jeu dans le localStorage
   */
  function save(data: SaveData): void {
    try {
      localStorage.setItem(saveKey, JSON.stringify(data))
    } catch (error) {
      if (import.meta.env.MODE !== 'test') {
        console.error('Erreur lors de la sauvegarde:', error)
      }
    }
  }

  /**
   * Charge et valide les données du jeu depuis le localStorage
   * @returns SaveData validé ou null si invalide/inexistant
   */
  function load(): SaveData | null {
    const raw = localStorage.getItem(saveKey)
    if (!raw) return null

    try {
      const data = JSON.parse(raw) as unknown

      // Validation stricte du format
      if (!isValidSaveData(data)) {
        if (import.meta.env.MODE !== 'test') {
          console.warn('Sauvegarde invalide détectée, ignorée')
        }
        return null
      }

      // Normalisation des valeurs
      return normalizeSaveData(data)
    } catch (error) {
      // En production, logger l'erreur. En test, on l'ignore pour éviter le bruit
      if (import.meta.env.MODE !== 'test') {
        console.error('Erreur lors du chargement:', error)
      }
      return null
    }
  }

  /**
   * Vérifie si une sauvegarde existe
   */
  function exists(): boolean {
    return localStorage.getItem(saveKey) !== null
  }

  /**
   * Supprime la sauvegarde
   */
  function clear(): void {
    localStorage.removeItem(saveKey)
  }

  return {
    save,
    load,
    exists,
    clear
  }
}

/**
 * Validation de type guard pour SaveData
 */
function isValidSaveData(data: unknown): data is SaveData {
  if (typeof data !== 'object' || data === null) return false

  const d = data as Record<string, unknown>

  // Validation des champs requis
  if (typeof d.turn !== 'number' || d.turn < 0) return false
  if (typeof d.survivors !== 'number') return false
  if (typeof d.location !== 'string') return false
  if (!LOCATIONS.includes(d.location as Location)) return false

  // Validation des jauges
  if (typeof d.gauges !== 'object' || d.gauges === null) return false
  const gauges = d.gauges as Record<string, unknown>
  const requiredGauges = ['supplies', 'resources', 'discretion', 'wellbeing']
  for (const key of requiredGauges) {
    if (typeof gauges[key] !== 'number') return false
  }

  // Validation des usedCardIds
  if (!Array.isArray(d.usedCardIds)) return false
  if (!d.usedCardIds.every(id => typeof id === 'string')) return false

  // currentCardId est optionnel
  if (d.currentCardId !== undefined && typeof d.currentCardId !== 'string') {
    return false
  }

  return true
}

/**
 * Normalise les données sauvegardées (clamp des valeurs, etc.)
 */
function normalizeSaveData(data: SaveData): SaveData {
  const out: SaveData = {
    location: data.location,
    turn: Math.max(0, Math.floor(data.turn)),
    survivors: Math.max(0, Math.floor(data.survivors)),
    gauges: normalizeGauges(data.gauges),
    usedCardIds: data.usedCardIds,
    currentCardId: data.currentCardId
  }
  if (data.playerName !== undefined) out.playerName = data.playerName
  return out
}

/**
 * Normalise les valeurs de jauges entre 0 et 100
 */
function normalizeGauges(gauges: Gauges): Gauges {
  return {
    supplies: clamp(gauges.supplies ?? 60, 0, 100),
    resources: clamp(gauges.resources ?? 50, 0, 100),
    discretion: clamp(gauges.discretion ?? 80, 0, 100),
    wellbeing: clamp(gauges.wellbeing ?? 65, 0, 100),
    thirst: clamp(gauges.thirst ?? 75, 0, 100)
  }
}

/**
 * Limite une valeur entre min et max
 */
function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}
