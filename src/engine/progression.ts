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

/** Шаг блуждания: возвращает аккорд текущей доли, продвигая внутреннее состояние.
 *  Первый выданный аккорд — тоника (pool[0]); он держится свою обычную длительность
 *  по пресету, затем начинается случайное блуждание по диатонике. */
function createWalk(pool: Chord[], preset: Preset, bpb: number, rng: () => number): () => Chord {
  let chord: Chord = pool[0]
  let beatsLeft = beatsPerChord(preset, bpb, rng)
  return () => {
    if (beatsLeft <= 0) {
      chord = pool[Math.floor(rng() * pool.length)]
      beatsLeft = beatsPerChord(preset, bpb, rng)
    }
    beatsLeft -= 1
    return chord
  }
}

/**
 * Чистый генератор окна прогрессии: `count` тактов, начиная с `startBar` (локальный индекс
 * внутри текущего тонического сегмента). Первый такт сегмента (`startBar = 0`) начинается
 * с тоники. Случайное равномерное блуждание по диатонике без уменьшённых; повтор допустим.
 * Один и тот же (seed, startBar) всегда даёт один и тот же отрезок — бесконечная прогрессия
 * генерируется «на лету» без зацикливания.
 */
export function generateBars(
  tonic: string,
  size: string,
  preset: Preset,
  seed: number,
  startBar: number,
  count: number,
): Plan {
  const t = parseTonic(tonic)
  const pool = diatonicChordsOf(t).filter((c) => c.quality !== 'diminished')
  const rng = createRng(seed)
  const bpb = beatsPerBar(size)
  const nextBeat = createWalk(pool, preset, bpb, rng)

  for (let i = 0; i < startBar * bpb; i++) nextBeat()

  const bars: Bar[] = []
  for (let b = 0; b < count; b++) {
    const bar: Chord[] = []
    for (let beat = 0; beat < bpb; beat++) bar.push(nextBeat())
    bars.push(bar)
  }
  return bars
}
