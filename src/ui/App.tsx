import { useSession } from './useSession'
import StartScreen from './StartScreen'
import CountinScreen from './CountinScreen'
import JamScreen from './JamScreen'

export default function App() {
  const { phase } = useSession()

  if (phase === 'countin') return <CountinScreen />
  if (phase === 'playing' || phase === 'paused') return <JamScreen />
  return <StartScreen />
}
