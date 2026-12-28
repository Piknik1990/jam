import { describe, expect, it } from 'vitest'
import { modulationCountdown } from './session'

describe('modulationCountdown', () => {
  it('counts 4 phrases at the warning start', () => {
    expect(modulationCountdown(100, 84, 4)).toBe(4)
  })

  it('ceils partial phrases', () => {
    expect(modulationCountdown(100, 95, 4)).toBe(2)
  })

  it('counts down to 1', () => {
    expect(modulationCountdown(100, 97, 4)).toBe(1)
  })

  it('clamps to at least 1 at the boundary', () => {
    expect(modulationCountdown(100, 99, 4)).toBe(1)
    expect(modulationCountdown(100, 100, 4)).toBe(1)
  })
})
