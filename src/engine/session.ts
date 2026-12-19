export type JamMode = 'random' | 'manual'

export type Preset = 'rare' | 'normal' | 'fast' | 'combo'

export interface SessionSettings {
  mode: JamMode
  tempo: number
  tonic: string
  size: string
  useFlats: boolean
  seed: number
  preset: Preset
  clickEnabled: boolean
  modulationEnabled: boolean
  nextTonic: string | null
}

export const defaultSettings: Readonly<SessionSettings> = Object.freeze({
  mode: 'random',
  tempo: 100,
  tonic: 'Am',
  size: '4/4',
  useFlats: false,
  seed: 0,
  preset: 'normal',
  clickEnabled: false,
  modulationEnabled: false,
  nextTonic: null,
})

export const TONIC_OPTIONS: readonly string[] = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B',
  'Cm', 'C#m', 'Dm', 'D#m', 'Em', 'Fm', 'F#m', 'Gm', 'G#m', 'Am', 'A#m', 'Bm',
]

export const SIZE_NUMERATORS: readonly number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]

export const SIZE_DENOMINATORS: readonly number[] = [1, 2, 4, 8, 16]

export const RANDOM_TEMPO_MIN = 80
export const RANDOM_TEMPO_MAX = 160

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function randomSeed(): number {
  return Math.floor(Math.random() * 0x7fffffff)
}

export const PRESETS: readonly Preset[] = ['rare', 'normal', 'fast', 'combo']

export function randomPreset(): Preset {
  return PRESETS[randomInt(0, PRESETS.length - 1)]
}

export function randomTonic(exclude?: string): string {
  let tonic = TONIC_OPTIONS[randomInt(0, TONIC_OPTIONS.length - 1)]
  while (exclude !== undefined && tonic === exclude) {
    tonic = TONIC_OPTIONS[randomInt(0, TONIC_OPTIONS.length - 1)]
  }
  return tonic
}

/** Генерирует случайные поля (темп/тоника/размер/seed/пресет) как частичный патч — setSettings сольёт их, не сбрасывая useFlats. */
export function generateRandomSettings(): Partial<SessionSettings> {
  return {
    mode: 'random',
    tempo: randomInt(RANDOM_TEMPO_MIN, RANDOM_TEMPO_MAX),
    tonic: randomTonic(),
    size: '4/4',
    seed: randomSeed(),
    preset: randomPreset(),
  }
}

export function barsPerSquare(size: string): number {
  return Number(size.split('/')[0])
}

export function beatsPerBar(size: string): number {
  return Number(size.split('/')[0])
}

export function barDurationMs(size: string, tempo: number): number {
  const [numerator, denominator] = size.split('/').map(Number)
  return (numerator * (60 / tempo) * (4 / denominator)) * 1000
}

export function beatDurationSec(size: string, tempo: number): number {
  const denominator = Number(size.split('/')[1])
  return (60 / tempo) * (4 / denominator)
}

/** Период модуляции в тактах: ~5 минут, округлённые до ближайшей границы квадрата. */
export function modulationPeriodBars(size: string, tempo: number): number {
  const perSquare = barsPerSquare(size)
  const barDurationSec = barDurationMs(size, tempo) / 1000
  const squares = Math.max(1, Math.round(300 / barDurationSec / perSquare))
  return squares * perSquare
}

export type Phase = 'setup' | 'countin' | 'playing' | 'paused'

export interface Session {
  getSettings: () => SessionSettings
  setSettings: (patch: Partial<SessionSettings>) => void
  getPhase: () => Phase
  setPhase: (phase: Phase) => void
  getGlobalBar: () => number
  setGlobalBar: (bar: number) => void
  subscribe: (listener: () => void) => () => void
}

export function createSession(
  initial: SessionSettings = { ...defaultSettings },
): Session {
  let settings: SessionSettings = { ...initial }
  let phase: Phase = 'setup'
  let globalBar = 0
  const listeners = new Set<() => void>()
  const notify = () => {
    for (const listener of listeners) listener()
  }

  return {
    getSettings: () => settings,
    setSettings: (patch) => {
      settings = { ...settings, ...patch }
      notify()
    },
    getPhase: () => phase,
    setPhase: (next) => {
      phase = next
      notify()
    },
    getGlobalBar: () => globalBar,
    setGlobalBar: (bar) => {
      if (globalBar === bar) return
      globalBar = bar
      notify()
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}
