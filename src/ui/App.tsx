import { useEffect } from 'react'
import { useSession } from './useSession'
import { resolveTheme } from '../engine/theme'
import StartScreen from './StartScreen'
import JamScreen from './JamScreen'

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

  if (phase === 'countin' || phase === 'playing' || phase === 'paused') return <JamScreen />
  return <StartScreen />
}
