import { useSyncExternalStore } from 'react'
import { createSession, type Phase, type SessionSettings } from '../engine/session'

const session = createSession()

export function useSession(): {
  settings: SessionSettings
  phase: Phase
  globalBar: number
  segmentStartBar: number
  setSettings: (patch: Partial<SessionSettings>) => void
  setPhase: (phase: Phase) => void
  setGlobalBar: (bar: number) => void
  setSegmentStartBar: (bar: number) => void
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
  const globalBar = useSyncExternalStore(
    session.subscribe,
    session.getGlobalBar,
    session.getGlobalBar,
  )
  const segmentStartBar = useSyncExternalStore(
    session.subscribe,
    session.getSegmentStartBar,
    session.getSegmentStartBar,
  )
  return {
    settings,
    phase,
    globalBar,
    segmentStartBar,
    setSettings: session.setSettings,
    setPhase: session.setPhase,
    setGlobalBar: session.setGlobalBar,
    setSegmentStartBar: session.setSegmentStartBar,
  }
}
