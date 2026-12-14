export type JamMode = 'random' | 'manual'

export interface SessionSettings {
  mode: JamMode
  tempo: number
  tonic: string
  size: string
}

export const defaultSettings: Readonly<SessionSettings> = Object.freeze({
  mode: 'manual',
  tempo: 100,
  tonic: 'Am',
  size: '4/4',
})

export interface Session {
  getSettings: () => SessionSettings
  setSettings: (patch: Partial<SessionSettings>) => void
  subscribe: (listener: () => void) => () => void
}

export function createSession(
  initial: SessionSettings = { ...defaultSettings },
): Session {
  let settings: SessionSettings = { ...initial }
  const listeners = new Set<() => void>()

  return {
    getSettings: () => settings,
    setSettings: (patch) => {
      settings = { ...settings, ...patch }
      for (const listener of listeners) listener()
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}
