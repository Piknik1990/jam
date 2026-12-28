import { describe, expect, it } from 'vitest'
import { advanceCountin, COUNTIN_START, nextPauseState } from './countin'

describe('advanceCountin', () => {
  it('lights the next bar while the count-in is not done', () => {
    expect(advanceCountin(1, 8)).toEqual({ litBars: 2, done: false })
    expect(advanceCountin(7, 8)).toEqual({ litBars: 8, done: false })
  })

  it('reaches done when litBars exceeds totalBars', () => {
    expect(advanceCountin(8, 8)).toEqual({ litBars: 9, done: false })
    expect(advanceCountin(9, 8)).toEqual({ litBars: 9, done: true })
  })

  it('completes a full count-in of totalBars bars before reporting done', () => {
    let litBars = COUNTIN_START
    let done = false
    for (let i = 0; i < 8; i++) {
      const step = advanceCountin(litBars, 8)
      litBars = step.litBars
      done = step.done
    }
    expect(litBars).toBe(9)
    expect(done).toBe(false)
    expect(advanceCountin(litBars, 8).done).toBe(true)
  })
})

describe('nextPauseState', () => {
  it('freezes the count-in when pausing during count-in', () => {
    expect(nextPauseState('countin', 3)).toEqual({ phase: 'paused', litBars: 3 })
  })

  it('pauses playing without moving the count', () => {
    expect(nextPauseState('playing', 5)).toEqual({ phase: 'paused', litBars: 5 })
  })

  it('resets to bar 1 when resuming from pause', () => {
    expect(nextPauseState('paused', 4)).toEqual({ phase: 'countin', litBars: COUNTIN_START })
  })
})
