export type Quality = 'major' | 'minor' | 'diminished'

import { barsPerSquare } from './session'

export interface Chord {
  root: number
  quality: Quality
}

const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

const LETTER_INDEX: Record<string, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
}

const MINOR_OFFSETS: [number, Quality][] = [
  [0, 'minor'],
  [2, 'diminished'],
  [3, 'major'],
  [5, 'minor'],
  [7, 'minor'],
  [8, 'major'],
  [10, 'major'],
]

const MAJOR_OFFSETS: [number, Quality][] = [
  [0, 'major'],
  [2, 'minor'],
  [4, 'minor'],
  [5, 'major'],
  [7, 'major'],
  [9, 'minor'],
  [11, 'diminished'],
]

export function spellChord(chord: Chord): string {
  const name = SHARP_NAMES[chord.root]
  if (chord.quality === 'major') return name
  if (chord.quality === 'minor') return name + 'm'
  return name + 'dim'
}

export function parseTonic(tonic: string): Chord {
  const match = tonic.match(/^([A-G])([#b]?)(m?)$/i)
  if (!match) return { root: 9, quality: 'minor' }
  const letter = match[1].toUpperCase()
  const accidental = match[2]
  const minor = match[3] === 'm'
  const letterIndex = LETTER_INDEX[letter] ?? 0
  const accidentalOffset = accidental === '#' ? 1 : accidental === 'b' ? -1 : 0
  return {
    root: (letterIndex + accidentalOffset + 12) % 12,
    quality: minor ? 'minor' : 'major',
  }
}

export function diatonicChordsOf(tonic: Chord): Chord[] {
  const offsets = tonic.quality === 'minor' ? MINOR_OFFSETS : MAJOR_OFFSETS
  return offsets.map(([offset, quality]) => ({
    root: (tonic.root + offset) % 12,
    quality,
  }))
}

export function diatonicChords(tonic: string): Chord[] {
  return diatonicChordsOf(parseTonic(tonic))
}

/** Пример квадрата для отображения: цикл i–iv–v–III (минор) / I–IV–V–vi (мажор). Epic 3 заменит генератором. */
export function sampleSquare(tonic: string, size: string): Chord[] {
  const t = parseTonic(tonic)
  const d = diatonicChordsOf(t)
  const pattern = t.quality === 'minor' ? [0, 3, 4, 2] : [0, 3, 4, 5]
  const count = barsPerSquare(size)
  return Array.from({ length: count }, (_, i) => d[pattern[i % pattern.length]])
}
