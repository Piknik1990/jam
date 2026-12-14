export type JamMode = 'random' | 'manual'

export interface SessionSettings {
  mode: JamMode
  tempo: number
  tonic: string
  size: string
}

export const defaultSettings: Readonly<SessionSettings> = Object.freeze({
  mode: 'random',
  tempo: 100,
  tonic: 'Am',
  size: '4/4',
})

export const TONIC_OPTIONS: readonly string[] = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B',
  'Cm', 'C#m', 'Dm', 'D#m', 'Em', 'Fm', 'F#m', 'Gm', 'G#m', 'Am', 'A#m', 'Bm',
]

export const SIZE_NUMERATORS: readonly number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]

export const SIZE_DENOMINATORS: readonly number[] = [1, 2, 4, 8, 16]

const RANDOM_SIZES: readonly string[] = ['4/4', '3/4']

export const RANDOM_TEMPO_MIN = 80
export const RANDOM_TEMPO_MAX = 160

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function generateRandomSettings(): SessionSettings {
  return {
    mode: 'random',
    tempo: randomInt(RANDOM_TEMPO_MIN, RANDOM_TEMPO_MAX),
    tonic: TONIC_OPTIONS[randomInt(0, TONIC_OPTIONS.length - 1)],
    size: RANDOM_SIZES[randomInt(0, RANDOM_SIZES.length - 1)],
  }
}

export interface Session {
  getSettings: () => SessionSettings
  setSettings: (patch: Partial<SessionSettings>) => void
  subscribe: (listener: () => void) => () => void
}

export function createSession(
  initial: SessionSettings = { ...defaultSettings },
): Session {
  let settings: SessionSettings = { ...initial }
  const listeners = new Set<() => void>()

  return {
    getSettings: () => settings,
    setSettings: (patch) => {
      settings = { ...settings, ...patch }
      for (const listener of listeners) listener()
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}
