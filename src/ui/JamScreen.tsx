import { useMemo } from 'react'
import { useSession } from './useSession'
import { mergeSegments, parseTonic, spellChord } from '../engine/chords'
import { generatePlan } from '../engine/progression'
import { barsPerSquare } from '../engine/session'

export default function JamScreen() {
  const { settings, currentBar, setSettings } = useSession()
  const perSquare = barsPerSquare(settings.size)
  const plan = useMemo(
    () => generatePlan(settings.tonic, settings.size, settings.preset, settings.seed),
    [settings.tonic, settings.size, settings.preset, settings.seed],
  )
  const current = plan.slice(0, perSquare)
  const next = plan.slice(perSquare)
  const flats = settings.useFlats

  return (
    <main className="jam-screen">
      <div className="jam-topbar">
        <div className="tonic-badge">
          <span className="tonic-label">ТОНИКА</span>
          <span className="tonic-value">
            {spellChord(parseTonic(settings.tonic), flats)}
          </span>
        </div>
        <button
          type="button"
          className="accidental-toggle"
          onClick={() => setSettings({ useFlats: !flats })}
          aria-pressed={flats}
          aria-label="Переключить запись диезов/бемолей"
        >
          {flats ? '♭ Бемоли' : '♯ Диезы'}
        </button>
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
                    aria-label={`${spellChord(seg.chord, flats)}, ${seg.beats} доли`}
                  >
                    <span className="seg-chord">{spellChord(seg.chord, flats)}</span>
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
                  {spellChord(seg.chord, flats)}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
