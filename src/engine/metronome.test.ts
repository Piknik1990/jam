import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Metronome } from './metronome'

/** Управляемое «текущее время» AudioContext (секунды). */
let now = 0

class FakeAudioContext {
  get currentTime(): number {
    return now
  }
  state = 'running'
  destination = {}
  createGain() {
    return {
      gain: {
        setValueAtTime(): void {},
        exponentialRampToValueAtTime(): void {},
      },
      connect(): void {},
    }
  }
  resume(): Promise<void> {
    this.state = 'running'
    return Promise.resolve()
  }
}

beforeEach(() => {
  now = 0
  vi.stubGlobal('AudioContext', FakeAudioContext)
  // Без реальных таймеров: планировщик клика в этих тестах не нужен.
  vi.stubGlobal('setInterval', () => 1)
  vi.stubGlobal('clearInterval', () => {})
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Metronome lead-in', () => {
  it('returns negative beats during the count-in and 0 at song start (4/4)', () => {
    const m = new Metronome()
    m.start(0.5, 8)
    expect(m.getBeatIndex()).toBe(-8)

    now = 1.0 // 2 доли
    expect(m.getBeatIndex()).toBe(-6)
    now = 3.5 // 7 долей
    expect(m.getBeatIndex()).toBe(-1)
    now = 4.0 // 8 долей — старт песни
    expect(m.getBeatIndex()).toBe(0)
    now = 5.0 // 10 долей
    expect(m.getBeatIndex()).toBe(2)
  })

  it('keeps getSongBeat static during the count-in and growing after (3/4)', () => {
    const m = new Metronome()
    const leadInBeats = 18 // 3/4: 2 фразы × 3 такта × 3 доли
    m.start(0.5, leadInBeats)

    expect(m.getSongBeat()).toBe(0)
    now = 0.5 * 9 // 9 долей отсчёта
    expect(m.getBeatIndex()).toBe(-9)
    expect(m.getSongBeat()).toBe(0) // статична в отсчёте

    now = 0.5 * 18 // старт песни
    expect(m.getBeatIndex()).toBe(0)
    expect(m.getSongBeat()).toBe(0)

    now = 0.5 * 20 // 2 доли в песне
    expect(m.getBeatIndex()).toBe(2)
    expect(m.getSongBeat()).toBe(2)
  })
})

describe('Metronome pause (song-position accumulation)', () => {
  it('does not advance the song position when pausing during the count-in', () => {
    const m = new Metronome()
    m.start(0.5, 8)
    now = 1.0 // sessionBeat = -6
    expect(m.getBeatIndex()).toBe(-6)

    m.pause()
    expect(m.getSongBeat()).toBe(0) // позиция песни не изменилась

    // Возобновление: отсчёт заново, песня стартует с прежней позиции.
    now = 0
    m.start(0.5, 8)
    now = 4.0 // старт песни
    expect(m.getBeatIndex()).toBe(0)
    now = 5.0
    expect(m.getSongBeat()).toBe(2)
  })

  it('advances the resume position only after the song started (sessionBeat >= 0)', () => {
    const m = new Metronome()
    m.start(0.5, 4)
    now = 3.0 // sessionBeat = 2
    expect(m.getBeatIndex()).toBe(2)
    expect(m.getSongBeat()).toBe(2)

    m.pause()
    expect(m.getSongBeat()).toBe(3) // resume со следующей доли (2 + 1)

    // Возобновление с новой позиции.
    now = 0
    m.start(0.5, 4)
    now = 2.0 // 4 доли отсчёта — старт песни
    expect(m.getBeatIndex()).toBe(0)
    expect(m.getSongBeat()).toBe(3) // статична в отсчёте

    now = 3.0 // sessionBeat = 2
    expect(m.getSongBeat()).toBe(5) // 3 + 2
  })
})
