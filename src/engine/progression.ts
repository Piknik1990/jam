import { beatsPerBar } from './session'
import { diatonicChordsOf, parseTonic, type Bar, type Chord, type Plan } from './chords'

export type Preset = 'rare' | 'normal' | 'fast'

/** Детерминированный PRNG (mulberry32) — возвращает числа в [0, 1). */
function createRng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Сколько долей держится один аккорд при заданном пресете.
 *  rare = раз в квадрат (квадрат = bpb тактов × bpb долей = bpb²). */
function beatsPerChord(preset: Preset, beatsPerBarCount: number): number {
  if (preset === 'rare') return beatsPerBarCount * beatsPerBarCount
  if (preset === 'fast') return Math.max(1, Math.floor(beatsPerBarCount / 2))
  return beatsPerBarCount
}

/**
 * Чистый генератор плана: случайное равномерное блуждание по диатоническим
 * трезвучиям тональности (без уменьшённых), повтор текущего аккорда допустим.
 */
export function generatePlan(
  tonic: string,
  size: string,
  preset: Preset,
  seed: number,
): Plan {
  const t = parseTonic(tonic)
  const pool = diatonicChordsOf(t).filter((c) => c.quality !== 'diminished')
  const rng = createRng(seed)
  const bpb = beatsPerBar(size)
  const totalBars = bpb * 2
  const bpc = beatsPerChord(preset, bpb)

  const bars: Bar[] = []
  let chord: Chord = pool[0]
  let beatsLeft = 0
  for (let b = 0; b < totalBars; b++) {
    const bar: Chord[] = []
    for (let beat = 0; beat < bpb; beat++) {
      if (beatsLeft <= 0) {
        chord = pool[Math.floor(rng() * pool.length)]
        beatsLeft = bpc
      }
      bar.push(chord)
      beatsLeft -= 1
    }
    bars.push(bar)
  }
  return bars
}
