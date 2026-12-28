import type { Phase } from './session'

export interface CountinProgress {
  /** Сколько долей отсчёта уже зажжено (0..leadInBeats). */
  litBeats: number
  /** true — отсчёт завершён (старт песни). */
  done: boolean
}

/**
 * Прогресс отсчёта подготовки по текущему биту метронома (AD-3, единый источник).
 * beatIndex < 0 — идёт отсчёт (от -leadInBeats до -1);
 * beatIndex >= 0 — отсчёт завершён (первая доля песни).
 * Доли загораются по одной в тик метронома и остаются горящими до конца отсчёта.
 */
export function advanceCountin(beatIndex: number, leadInBeats: number): CountinProgress {
  if (!Number.isFinite(leadInBeats) || leadInBeats <= 0) return { litBeats: 0, done: true }
  if (beatIndex >= 0) return { litBeats: leadInBeats, done: true }
  const litBeats = Math.max(0, Math.min(leadInBeats, beatIndex + leadInBeats + 1))
  return { litBeats, done: false }
}

export interface PauseTransition {
  phase: Phase
  litBeats: number
}

/**
 * Чистая машина паузы (Design Notes 5.3):
 *   playing → paused, countin → paused (отсчёт замирает),
 *   paused → countin (отсчёт начинается заново с нуля).
 */
export function nextPauseState(phase: Phase, litBeats: number): PauseTransition {
  if (phase === 'paused') return { phase: 'countin', litBeats: 0 }
  return { phase: 'paused', litBeats }
}
