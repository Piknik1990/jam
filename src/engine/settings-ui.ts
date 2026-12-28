import { SHARP_NAMES } from './chords'

export const TEMPO_MIN = 20
export const TEMPO_MAX = 300

/** Приводит темп к валидному виду: [20, 300], целое число; не-число → минимум. */
export function clampTempo(value: number): number {
  if (!Number.isFinite(value)) return TEMPO_MIN
  return Math.min(TEMPO_MAX, Math.max(TEMPO_MIN, Math.round(value)))
}

/** Каноническое имя тоники (всегда диезы) из высоты 0–11 и лада. */
export function tonicToString(pitch: number, minor: boolean): string {
  return `${SHARP_NAMES[pitch]}${minor ? 'm' : ''}`
}
