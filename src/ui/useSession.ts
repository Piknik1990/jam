import { useSyncExternalStore } from 'react'
import { createSession, type Phase, type SessionSettings } from '../engine/session'

const session = createSession()

export function useSession(): {
  settings: SessionSettings
  phase: Phase
  setSettings: (patch: Partial<SessionSettings>) => void
  setPhase: (phase: Phase) => void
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
  return {
    settings,
    phase,
    setSettings: session.setSettings,
    setPhase: session.setPhase,
  }
}
