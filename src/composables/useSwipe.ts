import { ref, computed, onMounted, onUnmounted, type Ref, type ComputedRef } from 'vue'
import type { SwipeDirection, SwipeOptions, SwipeHandlers } from '@/types'
import { useVibration } from './useAnimations'

const DEFAULT_PREVIEW_THRESHOLD = 30
const DEFAULT_SWIPE_THRESHOLD = 100

export interface SwipeState {
  offsetX: Ref<number>
  isDragging: Ref<boolean>
  isExiting: Ref<boolean>
  exitDirection: Ref<SwipeDirection | null>
  rotation: ComputedRef<number>
  tiltY: ComputedRef<number>
  dragShadow: ComputedRef<string>
  hintLeft: ComputedRef<number>
  hintRight: ComputedRef<number>
}

/**
 * Composable pour gérer le swipe de carte (touch, mouse, clavier)
 * @param handlers - Handlers pour les événements de swipe
 * @param options - Options de configuration
 * @returns État et méthodes du swipe
 */
export function useSwipe(
  handlers: SwipeHandlers,
  options: SwipeOptions = {}
): SwipeState & {
  onPointerDown: (e: MouseEvent | TouchEvent) => void
  onPointerMove: (e: MouseEvent | TouchEvent) => void
  onPointerUp: () => void
  cardStyle: ComputedRef<Record<string, string>>
} {
  const {
    previewThreshold = DEFAULT_PREVIEW_THRESHOLD,
    swipeThreshold = DEFAULT_SWIPE_THRESHOLD,
    enableKeyboard = true,
    enableVibration = true
  } = options

  const vibration = useVibration()

  // State
  const offsetX = ref(0)
  const isDragging = ref(false)
  const isExiting = ref(false)
  const exitDirection = ref<SwipeDirection | null>(null)
  const startX = ref(0)
  let lastEmittedDirection: SwipeDirection | null = null

  // Computed values
  const rotation = computed(() => offsetX.value * 0.12)
  const tiltY = computed(() => offsetX.value * 0.05)

  const dragShadow = computed(() => {
    const x = offsetX.value
    if (Math.abs(x) < previewThreshold) {
      return '0 4px 24px rgba(0, 0, 0, 0.4)'
    }

    const intensity = Math.min(
      1,
      (Math.abs(x) - previewThreshold) / (swipeThreshold - previewThreshold)
    )

    if (x < 0) {
      return `0 4px 24px rgba(0,0,0,0.4), 0 0 ${20 * intensity}px rgba(239, 68, 68, ${0.3 * intensity})`
    }

    return `0 4px 24px rgba(0,0,0,0.4), 0 0 ${20 * intensity}px rgba(74, 222, 128, ${0.3 * intensity})`
  })

  const hintLeft = computed(() => {
    if (offsetX.value < -previewThreshold) {
      return Math.min(
        1,
        (Math.abs(offsetX.value) - previewThreshold) / (swipeThreshold - previewThreshold)
      )
    }
    return 0
  })

  const hintRight = computed(() => {
    if (offsetX.value > previewThreshold) {
      return Math.min(
        1,
        (offsetX.value - previewThreshold) / (swipeThreshold - previewThreshold)
      )
    }
    return 0
  })

  const cardStyle = computed(() => {
    if (isExiting.value) {
      const exitX = exitDirection.value === 'left' ? -400 : 400
      return {
        transform: `translateX(${exitX}px) rotate(${exitX * 0.12}deg)`,
        transition: 'transform 0.35s ease-out, opacity 0.35s ease-out',
        opacity: '0'
      }
    }

    if (isDragging.value) {
      return {
        transform: `perspective(800px) translateX(${offsetX.value}px) rotate(${rotation.value}deg) rotateY(${tiltY.value}deg)`,
        transition: 'none',
        boxShadow: dragShadow.value
      }
    }

    return {
      transform: 'perspective(800px) translateX(0) rotate(0deg) rotateY(0deg)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
    }
  })

  // Handlers
  function onPointerDown(e: MouseEvent | TouchEvent): void {
    if (isExiting.value) return

    isDragging.value = true
    
    if ('touches' in e) {
      startX.value = e.touches[0]?.clientX ?? 0
    } else {
      startX.value = e.clientX
    }
    
    offsetX.value = 0
  }

  function onPointerMove(e: MouseEvent | TouchEvent): void {
    if (!isDragging.value || isExiting.value) return

    const clientX = 'touches' in e 
      ? e.touches[0]?.clientX ?? 0
      : e.clientX

    offsetX.value = clientX - startX.value

    // Déterminer la direction
    const dir: SwipeDirection | null = 
      offsetX.value < -previewThreshold ? 'left'
      : offsetX.value > previewThreshold ? 'right'
      : null

    // Emettre preview si direction change
    if (dir !== lastEmittedDirection) {
      if (dir && !lastEmittedDirection && enableVibration) {
        vibration.light()
      }
      lastEmittedDirection = dir
      dir ? handlers.onPreview(dir) : handlers.onClearPreview()
    }
  }

  function onPointerUp(): void {
    if (!isDragging.value || isExiting.value) return

    isDragging.value = false
    lastEmittedDirection = null

    if (offsetX.value < -swipeThreshold) {
      triggerChoice('left')
    } else if (offsetX.value > swipeThreshold) {
      triggerChoice('right')
    } else {
      offsetX.value = 0
      handlers.onClearPreview()
    }
  }

  function triggerChoice(direction: SwipeDirection): void {
    if (enableVibration) {
      vibration.medium()
    }

    isExiting.value = true
    exitDirection.value = direction
    handlers.onClearPreview()

    setTimeout(() => {
      handlers.onChoose(direction)
      isExiting.value = false
      exitDirection.value = null
      offsetX.value = 0
    }, 350)
  }

  // Keyboard support
  function onKeyDown(e: KeyboardEvent): void {
    if (!enableKeyboard || isExiting.value) return

    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handlers.onPreview('left')
      triggerChoice('left')
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      handlers.onPreview('right')
      triggerChoice('right')
    }
  }

  // Lifecycle
  onMounted(() => {
    if (enableKeyboard) {
      window.addEventListener('keydown', onKeyDown)
    }
  })

  onUnmounted(() => {
    if (enableKeyboard) {
      window.removeEventListener('keydown', onKeyDown)
    }
  })

  return {
    offsetX,
    isDragging,
    isExiting,
    exitDirection,
    rotation,
    tiltY,
    dragShadow,
    hintLeft,
    hintRight,
    cardStyle,
    onPointerDown,
    onPointerMove,
    onPointerUp
  }
}
