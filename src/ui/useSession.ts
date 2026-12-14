import { useSyncExternalStore } from 'react'
import { createSession, type Phase, type SessionSettings } from '../engine/session'

const session = createSession()

export function useSession(): {
  settings: SessionSettings
  phase: Phase
  currentBar: number
  setSettings: (patch: Partial<SessionSettings>) => void
  setPhase: (phase: Phase) => void
  setCurrentBar: (bar: number) => void
} {
  const settings = useSyncExternalStore(
    session.subscribe,
    session.getSettings,
    session.getSettings,
  )
  const phase = useSyncExternalStore(
    session.subscribe,
    session.getPhase,
    session.getPhase,
  )
  const currentBar = useSyncExternalStore(
    session.subscribe,
    session.getCurrentBar,
    session.getCurrentBar,
  )
  return {
    settings,
    phase,
    currentBar,
    setSettings: session.setSettings,
    setPhase: session.setPhase,
    setCurrentBar: session.setCurrentBar,
  }
}
