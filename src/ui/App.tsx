import { useEffect } from 'react'
import { useSession } from './useSession'
import type { Theme } from '../engine/session'
import StartScreen from './StartScreen'
import CountinScreen from './CountinScreen'
import JamScreen from './JamScreen'

function resolveTheme(theme: Theme): 'dark' | 'light' {
  if (theme === 'auto') {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  }
  return theme
}

export default function App() {
  const { phase, settings } = useSession()

  useEffect(() => {
    document.documentElement.lang = settings.language
  }, [settings.language])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const apply = () => {
      const resolved = resolveTheme(settings.theme)
      document.documentElement.dataset.theme = resolved
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', resolved === 'light' ? '#f5f7fa' : '#0b0e14')
    }
    apply()
    if (settings.theme !== 'auto') return
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [settings.theme])

  if (phase === 'countin') return <CountinScreen />
  if (phase === 'playing' || phase === 'paused') return <JamScreen />
  return <StartScreen />
}
