import { beatsPerBar, type Preset } from './session'
import { diatonicChordsOf, parseTonic, type Bar, type Chord, type Plan } from './chords'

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
 *  rare = раз в квадрат (bpb²), normal = раз в такт (bpb),
 *  fast = каждый удар (несколько раз в такт),
 *  combo = случайный выбор из трёх вариантов на каждой смене. */
function beatsPerChord(preset: Preset, bpb: number, rng: () => number): number {
  const rare = bpb * bpb
  const normal = bpb
  const fast = 1
  if (preset === 'rare') return rare
  if (preset === 'fast') return fast
  if (preset === 'combo') {
    const options = [rare, normal, fast]
    return options[Math.floor(rng() * options.length)]
  }
  return normal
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

  const bars: Bar[] = []
  let chord: Chord = pool[0]
  let beatsLeft = 0
  for (let b = 0; b < totalBars; b++) {
    const bar: Chord[] = []
    for (let beat = 0; beat < bpb; beat++) {
      if (beatsLeft <= 0) {
        chord = pool[Math.floor(rng() * pool.length)]
        beatsLeft = beatsPerChord(preset, bpb, rng)
      }
      bar.push(chord)
      beatsLeft -= 1
    }
    bars.push(bar)
  }
  return bars
}
