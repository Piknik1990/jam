import { describe, expect, it } from 'vitest'
import { generateBars } from './progression'
import { beatsPerBar, type Preset } from './session'
import { parseTonic, type Chord } from './chords'

const PRESETS: readonly Preset[] = ['rare', 'normal', 'fast', 'combo']

function flatten(plan: Chord[][]): Chord[] {
  return plan.flat()
}

/** Число подряд идущих долей с начала плана, равных тонике. */
function leadingTonicBeats(plan: Chord[][], tonic: Chord): number {
  const beats = flatten(plan)
  let n = 0
  while (n < beats.length && beats[n].root === tonic.root && beats[n].quality === tonic.quality) {
    n += 1
  }
  return n
}

/** Минимальная длительность первого аккорда по пресету (combo может выбрать fast = 1 долю). */
function minHeldBeats(preset: Preset, bpb: number): number {
  switch (preset) {
    case 'rare':
      return bpb * bpb
    case 'normal':
      return bpb
    case 'fast':
      return 1
    case 'combo':
      return 1
  }
}

describe('generateBars — тонический сегмент', () => {
  it('первый аккорд сегмента = тоника для всех пресетов', () => {
    const tonic = parseTonic('Am')
    for (const preset of PRESETS) {
      const plan = generateBars('Am', '4/4', preset, 12345, 0, 2)
      expect(plan[0][0], `preset=${preset}`).toEqual(tonic)
    }
  })

  it('первый аккорд держится beatsPerChord долей до начала блуждания', () => {
    const tonic = parseTonic('Am')
    const bpb = beatsPerBar('4/4')
    for (const preset of PRESETS) {
      const plan = generateBars('Am', '4/4', preset, 777, 0, 8)
      // `>=` потому что после смены блуждание может случайно снова выбрать тонику.
      expect(leadingTonicBeats(plan, tonic), `preset=${preset}`).toBeGreaterThanOrEqual(
        minHeldBeats(preset, bpb),
      )
    }
  })

  it('детерминизм: одинаковые входы → одинаковый план', () => {
    const a = generateBars('G', '3/4', 'combo', 42, 3, 4)
    const b = generateBars('G', '3/4', 'combo', 42, 3, 4)
    expect(b).toEqual(a)
  })

  it('startBar=k продолжает блуждание, тоника не навязывается заново (k > 0)', () => {
    for (const preset of PRESETS) {
      const full = generateBars('Am', '4/4', preset, 2024, 0, 8)
      for (let k = 1; k < 8; k++) {
        const windowed = generateBars('Am', '4/4', preset, 2024, k, 1)
        // Окно с startBar=k обязано совпадать с k-м тактом полного плана;
        // если бы тоника навязывалась на каждом окне, оно равнялось бы full[0].
        expect(windowed[0], `preset=${preset}, k=${k}`).toEqual(full[k])
      }
    }
  })
})
