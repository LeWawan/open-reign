import { ref } from 'vue'

export type FlashColor = 'red' | 'green' | null

/**
 * Composable pour gérer les animations d'écran (flash, shake, etc.)
 */
export function useScreenFlash() {
  const flashColor = ref<FlashColor>(null)

  /**
   * Déclenche un flash d'écran
   * @param color - Couleur du flash ('red' ou 'green')
   * @param duration - Durée en ms (défaut: 350ms)
   */
  function flash(color: 'red' | 'green', duration: number = 350): void {
    flashColor.value = color
    setTimeout(() => {
      flashColor.value = null
    }, duration)
  }

  /**
   * Flash rouge (pour effets négatifs)
   */
  function flashRed(duration?: number): void {
    flash('red', duration)
  }

  /**
   * Flash vert (pour effets positifs)
   */
  function flashGreen(duration?: number): void {
    flash('green', duration)
  }

  return {
    flashColor,
    flash,
    flashRed,
    flashGreen
  }
}

/**
 * Composable pour gérer l'animation bounce d'un élément
 */
export function useBounce() {
  const isBouncing = ref(false)

  /**
   * Déclenche une animation bounce
   * @param duration - Durée en ms (défaut: 400ms)
   */
  function bounce(duration: number = 400): void {
    isBouncing.value = true
    setTimeout(() => {
      isBouncing.value = false
    }, duration)
  }

  return {
    isBouncing,
    bounce
  }
}

/**
 * Composable pour gérer l'animation tick/jitter
 */
export function useTick() {
  const isTicking = ref(false)

  /**
   * Déclenche une animation tick
   * @param duration - Durée en ms (défaut: 300ms)
   */
  function tick(duration: number = 300): void {
    isTicking.value = true
    setTimeout(() => {
      isTicking.value = false
    }, duration)
  }

  return {
    isTicking,
    tick
  }
}

/**
 * Composable pour animer un compteur avec requestAnimationFrame
 */
export function useAnimatedCounter(initialValue: number = 0) {
  const displayValue = ref(initialValue)
  let rafId: number | null = null

  /**
   * Anime la valeur du compteur
   * @param targetValue - Valeur cible
   * @param duration - Durée de l'animation en ms (défaut: 400ms)
   */
  function animateTo(targetValue: number, duration: number = 400): void {
    if (rafId !== null) {
      cancelAnimationFrame(rafId)
    }

    const startValue = displayValue.value
    const diff = targetValue - startValue
    const startTime = performance.now()

    function tick(now: number): void {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / duration)
      
      displayValue.value = Math.round(startValue + diff * progress)

      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = null
      }
    }

    rafId = requestAnimationFrame(tick)
  }

  /**
   * Arrête l'animation en cours
   */
  function stop(): void {
    if (rafId !== null) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
  }

  return {
    displayValue,
    animateTo,
    stop
  }
}

/**
 * Composable pour gérer la vibration haptique (si disponible)
 */
export function useVibration() {
  const isSupported = 'vibrate' in navigator

  /**
   * Déclenche une vibration
   * @param pattern - Pattern de vibration (nombre ou tableau)
   */
  function vibrate(pattern: number | number[]): void {
    if (!isSupported) return

    try {
      navigator.vibrate(pattern)
    } catch (error) {
      console.warn('Vibration failed:', error)
    }
  }

  /**
   * Vibration légère (pour preview)
   */
  function light(): void {
    vibrate(5)
  }

  /**
   * Vibration moyenne (pour sélection)
   */
  function medium(): void {
    vibrate(15)
  }

  /**
   * Vibration forte (pour erreur)
   */
  function heavy(): void {
    vibrate([20, 10, 20])
  }

  return {
    isSupported,
    vibrate,
    light,
    medium,
    heavy
  }
}
