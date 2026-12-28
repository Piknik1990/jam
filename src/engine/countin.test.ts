import { describe, expect, it } from 'vitest'
import { advanceCountin, nextPauseState } from './countin'

describe('advanceCountin', () => {
  // 2 фразы × 4 такта × 4 доли (размер 4/4).
  const leadInBeats = 32

  it('lights the first beat when the count-in starts', () => {
    expect(advanceCountin(-leadInBeats, leadInBeats)).toEqual({ litBeats: 1, done: false })
  })

  it('lights one beat per metronome tick while the count-in runs', () => {
    expect(advanceCountin(-leadInBeats + 3, leadInBeats)).toEqual({ litBeats: 4, done: false })
  })

  it('lights all beats on the last count-in beat', () => {
    expect(advanceCountin(-1, leadInBeats)).toEqual({ litBeats: leadInBeats, done: false })
  })

  it('reports done at the song start beat (0)', () => {
    expect(advanceCountin(0, leadInBeats)).toEqual({ litBeats: leadInBeats, done: true })
  })

  it('clamps litBeats within [0, leadInBeats]', () => {
    expect(advanceCountin(-leadInBeats - 5, leadInBeats)).toEqual({ litBeats: 0, done: false })
    expect(advanceCountin(5, leadInBeats)).toEqual({ litBeats: leadInBeats, done: true })
  })

  it('reports done immediately when leadInBeats is non-positive or non-finite', () => {
    expect(advanceCountin(-3, 0)).toEqual({ litBeats: 0, done: true })
    expect(advanceCountin(-3, -5)).toEqual({ litBeats: 0, done: true })
    expect(advanceCountin(-3, Number.NaN)).toEqual({ litBeats: 0, done: true })
    expect(advanceCountin(-3, Number.POSITIVE_INFINITY)).toEqual({ litBeats: 0, done: true })
  })
})

describe('nextPauseState', () => {
  it('freezes the count-in when pausing during count-in', () => {
    expect(nextPauseState('countin', 3)).toEqual({ phase: 'paused', litBeats: 3 })
  })

  it('pauses playing without moving the count', () => {
    expect(nextPauseState('playing', 32)).toEqual({ phase: 'paused', litBeats: 32 })
  })

  it('resets the count-in to zero when resuming from pause', () => {
    expect(nextPauseState('paused', 4)).toEqual({ phase: 'countin', litBeats: 0 })
  })
})
