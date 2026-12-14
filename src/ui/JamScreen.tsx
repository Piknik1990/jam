import { useSession } from './useSession'
import { sampleProgression, spellChord } from '../engine/chords'
import { barsPerSquare } from '../engine/session'

export default function JamScreen() {
  const { settings, currentBar } = useSession()
  const perSquare = barsPerSquare(settings.size)
  const all = sampleProgression(settings.tonic, perSquare * 2)
  const current = all.slice(0, perSquare)
  const next = all.slice(perSquare)

  return (
    <main className="jam-screen">
      <div className="jam-topbar">
        <div className="tonic-badge">
          <span className="tonic-label">ТОНИКА</span>
          <span className="tonic-value">{settings.tonic}</span>
        </div>
      </div>

      <div className="jam-current">
        <div className="jam-square" role="list">
          {current.map((chord, i) => {
            const cls =
              i < currentBar ? 'jam-bar past' : i === currentBar ? 'jam-bar active' : 'jam-bar'
            return (
              <div
                key={i}
                className={cls}
                role="listitem"
                aria-current={i === currentBar ? 'step' : undefined}
              >
                {spellChord(chord)}
              </div>
            )
          })}
        </div>
      </div>

      <div className="jam-next" aria-label="Следующий квадрат">
        <span className="next-label">СЛЕДУЮЩИЙ КВАДРАТ</span>
        <div className="jam-square-next" role="list">
          {next.map((chord, i) => (
            <div key={i} className="jam-bar-next" role="listitem">
              {spellChord(chord)}
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
