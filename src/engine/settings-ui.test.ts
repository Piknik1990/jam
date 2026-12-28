import { describe, expect, it } from 'vitest'
import { clampTempo, TEMPO_MIN, tonicToString } from './settings-ui'
import { TONIC_OPTIONS } from './session'

describe('clampTempo', () => {
  it('держит значения в границах [20, 300]', () => {
    expect(clampTempo(0)).toBe(20)
    expect(clampTempo(-50)).toBe(20)
    expect(clampTempo(500)).toBe(300)
    expect(clampTempo(20)).toBe(20)
    expect(clampTempo(300)).toBe(300)
  })

  it('округляет до целого', () => {
    expect(clampTempo(120.4)).toBe(120)
    expect(clampTempo(120.5)).toBe(121)
    expect(clampTempo(299.6)).toBe(300)
    expect(clampTempo(19.6)).toBe(20)
  })

  it('не-число → минимум', () => {
    expect(clampTempo(NaN)).toBe(TEMPO_MIN)
    expect(clampTempo(Infinity)).toBe(TEMPO_MIN)
    expect(clampTempo(-Infinity)).toBe(TEMPO_MIN)
  })
})

describe('tonicToString', () => {
  it('даёт каноническую диезную строку — член TONIC_OPTIONS', () => {
    for (let pitch = 0; pitch < 12; pitch++) {
      const major = tonicToString(pitch, false)
      const minor = tonicToString(pitch, true)
      expect(TONIC_OPTIONS).toContain(major)
      expect(TONIC_OPTIONS).toContain(minor)
    }
  })
})
