import { useSyncExternalStore } from 'react'

/**
 * Живая подписка на prefers-reduced-motion. Иллюстрации стартового экрана
 * (5.6) рендерят SMIL-анимации только когда движение разрешено; при
 * prefers-reduced-motion анимации не монтируются и сцены замирают на
 * базовом (игровом) кадре.
 */
const QUERY = '(prefers-reduced-motion: reduce)'

/** Один MediaQueryList на всё приложение — не создаём заново на каждый рендер. */
let media: MediaQueryList | null = null

function getMedia(): MediaQueryList | null {
  if (media === null && typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    media = window.matchMedia(QUERY)
  }
  return media
}

export function subscribe(onChange: () => void): () => void {
  const m = getMedia()
  if (!m) return () => {}
  const listener = () => onChange()
  // Современный путь; старые Safari — устаревший addListener.
  if (typeof m.addEventListener === 'function') {
    m.addEventListener('change', listener)
    return () => m.removeEventListener('change', listener)
  }
  m.addListener(listener)
  return () => m.removeListener(listener)
}

export function getSnapshot(): boolean {
  const m = getMedia()
  return m ? m.matches : false
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
