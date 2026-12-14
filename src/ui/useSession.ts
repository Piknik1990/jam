import { useSyncExternalStore } from 'react'
import { createSession, type SessionSettings } from '../engine/session'

const session = createSession()

export function useSession(): [
  SessionSettings,
  (patch: Partial<SessionSettings>) => void,
] {
  const settings = useSyncExternalStore(
    session.subscribe,
    session.getSettings,
    session.getSettings,
  )
  return [settings, session.setSettings]
}
