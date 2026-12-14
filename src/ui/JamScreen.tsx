import { useSession } from './useSession'
import { mergeSegments, samplePlan, spellChord } from '../engine/chords'
import { barsPerSquare } from '../engine/session'

export default function JamScreen() {
  const { settings, currentBar } = useSession()
  const perSquare = barsPerSquare(settings.size)
  const plan = samplePlan(settings.tonic, settings.size)
  const current = plan.slice(0, perSquare)
  const next = plan.slice(perSquare)

  return (
    <main className="jam-screen">
      <div className="jam-topbar">
        <div className="tonic-badge">
          <span className="tonic-label">ТОНИКА</span>
          <span className="tonic-value">{settings.tonic}</span>
        </div>
      </div>

      <div className="jam-current">
        <div className="jam-square" role="list" aria-label="Текущий квадрат">
          {current.map((bar, i) => {
            const cls =
              i < currentBar ? 'jam-bar past' : i === currentBar ? 'jam-bar active' : 'jam-bar'
            return (
              <div
                key={i}
                className={cls}
                role="listitem"
                aria-current={i === currentBar ? 'true' : undefined}
              >
                {mergeSegments(bar).map((seg, j) => (
                  <div
                    key={j}
                    className="bar-segment"
                    style={{ flex: seg.beats }}
                    aria-label={`${spellChord(seg.chord)}, ${seg.beats} доли`}
                  >
                    <span className="seg-chord">{spellChord(seg.chord)}</span>
                    <span className="seg-beats" aria-hidden="true">
                      {Array.from({ length: seg.beats }, (_, k) => (
                        <i key={k} className="beat-dot" />
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      </div>

      <div className="jam-next" aria-label="Следующий квадрат">
        <span className="next-label">СЛЕДУЮЩИЙ КВАДРАТ</span>
        <div className="jam-square-next" role="list">
          {next.map((bar, i) => (
            <div key={i} className="jam-bar-next" role="listitem">
              {mergeSegments(bar).map((seg, j) => (
                <span key={j} className="next-seg">
                  {spellChord(seg.chord)}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
