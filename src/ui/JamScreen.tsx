import { useSession } from './useSession'
import { sampleSquare, spellChord } from '../engine/chords'

export default function JamScreen() {
  const { settings } = useSession()
  const chords = sampleSquare(settings.tonic, settings.size)

  return (
    <main className="jam-screen">
      <div className="jam-topbar">
        <div className="tonic-badge">
          <span className="tonic-label">ТОНИКА</span>
          <span className="tonic-value">{settings.tonic}</span>
        </div>
      </div>

      <div className="jam-bars">
        {chords.map((chord, i) => (
          <div
            key={i}
            className={i === 0 ? 'jam-bar active' : 'jam-bar'}
            aria-current={i === 0 ? 'true' : undefined}
          >
            {spellChord(chord)}
          </div>
        ))}
      </div>
    </main>
  )
}
