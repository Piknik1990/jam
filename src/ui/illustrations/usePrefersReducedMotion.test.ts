import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

type ChangeHandler = () => void

interface FakeMediaQueryList {
  matches: boolean
  listeners: Set<ChangeHandler>
  addEventListener(type: 'change', cb: ChangeHandler): void
  removeEventListener(type: 'change', cb: ChangeHandler): void
}

function makeMediaQueryList(matches: boolean): FakeMediaQueryList {
  const mql: FakeMediaQueryList = {
    matches,
    listeners: new Set(),
    addEventListener(_type, cb) {
      mql.listeners.add(cb)
    },
    removeEventListener(_type, cb) {
      mql.listeners.delete(cb)
    },
  }
  return mql
}

interface LegacyMediaQueryList {
  matches: boolean
  listeners: Set<ChangeHandler>
  addListener(cb: ChangeHandler): void
  removeListener(cb: ChangeHandler): void
}

function makeLegacyMediaQueryList(matches: boolean): LegacyMediaQueryList {
  const listeners = new Set<ChangeHandler>()
  return {
    matches,
    listeners,
    addListener(cb) {
      listeners.add(cb)
    },
    removeListener(cb) {
      listeners.delete(cb)
    },
  }
}

beforeEach(() => {
  vi.resetModules()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

async function load() {
  return await import('./usePrefersReducedMotion')
}

describe('usePrefersReducedMotion — getSnapshot/subscribe', () => {
  it('getSnapshot true when the media query matches', async () => {
    vi.stubGlobal('window', { matchMedia: () => makeMediaQueryList(true) })
    const { getSnapshot } = await load()
    expect(getSnapshot()).toBe(true)
  })

  it('getSnapshot false when the media query does not match', async () => {
    vi.stubGlobal('window', { matchMedia: () => makeMediaQueryList(false) })
    const { getSnapshot } = await load()
    expect(getSnapshot()).toBe(false)
  })

  it('getSnapshot false when window.matchMedia is unavailable', async () => {
    vi.stubGlobal('window', {})
    const { getSnapshot } = await load()
    expect(getSnapshot()).toBe(false)
  })

  it('subscribe registers a change listener and cleans it up', async () => {
    const mql = makeMediaQueryList(true)
    vi.stubGlobal('window', { matchMedia: () => mql })
    const { subscribe } = await load()
    const unsubscribe = subscribe(() => {})
    expect(mql.listeners.size).toBe(1)
    unsubscribe()
    expect(mql.listeners.size).toBe(0)
  })

  it('subscribe falls back to addListener/removeListener when addEventListener is absent', async () => {
    const mql = makeLegacyMediaQueryList(true)
    vi.stubGlobal('window', { matchMedia: () => mql })
    const { subscribe } = await load()
    const unsubscribe = subscribe(() => {})
    expect(mql.listeners.size).toBe(1)
    unsubscribe()
    expect(mql.listeners.size).toBe(0)
  })
})
