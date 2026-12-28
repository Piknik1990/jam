import type { Phase } from './session'

/** Первый такт отсчёта подготовки. */
export const COUNTIN_START = 1

export interface CountinProgress {
  litBars: number
  done: boolean
}

/**
 * Один шаг отсчёта подготовки (wall-clock таймер в JamScreen).
 * done = текущий litBars уже превысил totalBars — отсчёт досчитал.
 * Иначе зажигает следующий такт (litBars + 1).
 */
export function advanceCountin(litBars: number, totalBars: number): CountinProgress {
  const done = litBars > totalBars
  return { litBars: done ? litBars : litBars + 1, done }
}

export interface PauseTransition {
  phase: Phase
  litBars: number
}

/**
 * Чистая машина паузы (Design Notes 5.3):
 *   playing → paused, countin → paused (отсчёт замирает),
 *   paused → countin (отсчёт начинается заново с первого такта).
 */
export function nextPauseState(phase: Phase, litBars: number): PauseTransition {
  if (phase === 'paused') return { phase: 'countin', litBars: COUNTIN_START }
  return { phase: 'paused', litBars }
}
