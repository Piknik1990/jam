import { useEffect, useState } from 'react'
import { useSession } from './useSession'
import { barDurationMs, barsPerSquare, beatDurationSec } from '../engine/session'
import { parseTonic, spellChord } from '../engine/chords'
import { translate } from '../engine/i18n'
import { metronome } from '../engine/metronome'

export default function CountinScreen() {
  const { settings, setPhase } = useSession()
  const [litBars, setLitBars] = useState(1)

  const perSquare = barsPerSquare(settings.size)
  const totalBars = 2 * perSquare
  const durationMs = barDurationMs(settings.size, settings.tempo)

  useEffect(() => {
    if (litBars > totalBars) {
      metronome.setClickEnabled(settings.clickEnabled)
      metronome.start(beatDurationSec(settings.size, settings.tempo))
      setPhase('playing')
      return
    }
    const timer = setTimeout(() => setLitBars((n) => n + 1), durationMs)
    return () => clearTimeout(timer)
  }, [
    litBars,
    totalBars,
    durationMs,
    setPhase,
    settings.clickEnabled,
    settings.tempo,
    settings.size,
  ])

  const squares = [0, 1].map((s) =>
    Array.from({ length: perSquare }, (_, i) => s * perSquare + i),
  )

  return (
    <main className="countin-screen">
      <h1 className="title">Jam</h1>
      <div
        className="countin-squares"
        role="progressbar"
        aria-label={translate('countin', settings.language)}
        aria-valuemin={1}
        aria-valuemax={totalBars}
        aria-valuenow={Math.min(litBars, totalBars)}
      >
        {squares.map((square, si) => (
          <div key={si} className="countin-square">
            {square.map((barIndex) => (
              <div
                key={barIndex}
                className={barIndex < litBars ? 'countin-bar lit' : 'countin-bar'}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="preview-value">
        {settings.tempo} BPM · {spellChord(parseTonic(settings.tonic), settings.useFlats)} ·{' '}
        {settings.size}
      </p>
    </main>
  )
}
