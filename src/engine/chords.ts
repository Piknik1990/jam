export type Quality = 'major' | 'minor' | 'diminished'

export interface Chord {
  root: number
  quality: Quality
}

/** Такт — массив долей (аккорд на каждой доле). */
export type Bar = Chord[]

/** План джема — последовательность тактов. */
export type Plan = Bar[]

export interface Segment {
  chord: Chord
  beats: number
}

export const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

export const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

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

export function spellChord(chord: Chord, useFlats = false): string {
  const names = useFlats ? FLAT_NAMES : SHARP_NAMES
  const name = names[chord.root]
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

/** Объединяет соседние доли с одинаковым аккордом в сегменты. */
export function mergeSegments(bar: Bar): Segment[] {
  const segments: Segment[] = []
  for (const chord of bar) {
    const last = segments[segments.length - 1]
    if (last && last.chord.root === chord.root && last.chord.quality === chord.quality) {
      last.beats += 1
    } else {
      segments.push({ chord, beats: 1 })
    }
  }
  return segments
}
