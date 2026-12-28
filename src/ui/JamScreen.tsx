import { useEffect, useMemo, useRef } from 'react'
import { useSession } from './useSession'
import { mergeSegments, parseTonic, spellChord } from '../engine/chords'
import { generateBars } from '../engine/progression'
import {
  barsPerSquare,
  beatsPerBar,
  modulationPeriodBars,
  randomSeed,
  randomTonic,
} from '../engine/session'
import { metronome } from '../engine/metronome'
import { translate } from '../engine/i18n'

/** Глобальный счётчик последней модуляции — переживает перемонтирование JamScreen (пауза→подготовка→игра). */
let lastModulatedBar = 0

export default function JamScreen() {
  const { settings, phase, globalBar, segmentStartBar, setSettings, setGlobalBar, setPhase, setSegmentStartBar } = useSession()
  const t = (key: string) => translate(key, settings.language)
  const perSquare = barsPerSquare(settings.size)
  const windowStartBar = Math.floor(globalBar / perSquare) * perSquare
  const activeBar = globalBar - windowStartBar
  // Локальный индекс окна внутри текущего тонического сегмента (новый сегмент = новый seed/тоника).
  const localWindowStartBar = Math.max(0, windowStartBar - segmentStartBar)
  const tonicRef = useRef(settings.tonic)
  tonicRef.current = settings.tonic
  const nextTonicRef = useRef(settings.nextTonic)
  nextTonicRef.current = settings.nextTonic
  const plan = useMemo(
    () =>
      generateBars(
        settings.tonic,
        settings.size,
        settings.preset,
        settings.seed,
        localWindowStartBar,
        2 * perSquare,
      ),
    [settings.tonic, settings.size, settings.preset, settings.seed, localWindowStartBar],
  )
  const current = plan.slice(0, perSquare)
  const next = plan.slice(perSquare)
  const flats = settings.useFlats
  const period = modulationPeriodBars(settings.size, settings.tempo)
  const nextModBar = (Math.floor(globalBar / period) + 1) * period
  const showWarning =
    settings.modulationEnabled &&
    settings.nextTonic !== null &&
    nextModBar - globalBar <= 4 * perSquare
  const nextTonicName =
    settings.nextTonic !== null ? spellChord(parseTonic(settings.nextTonic), flats) : null

  useEffect(() => {
    const bpb = beatsPerBar(settings.size)
    const period = modulationPeriodBars(settings.size, settings.tempo)
    let rafId: number
    const tick = () => {
      const beat = metronome.getBeatIndex()
      const globalBar = Math.floor(beat / bpb)
      setGlobalBar(globalBar)

      if (settings.modulationEnabled) {
        const crossedBar = Math.floor(globalBar / period) * period
        if (crossedBar > lastModulatedBar) {
          lastModulatedBar = crossedBar
          const current = nextTonicRef.current ?? tonicRef.current
          const next = randomTonic(current)
          nextTonicRef.current = next
          // Новый тонический сегмент: новая тоника + новый seed + локальный startBar = 0
          // (segmentStartBar = граница модуляции, т.е. текущий globalBar = crossedBar).
          setSettings({ tonic: current, nextTonic: next, seed: randomSeed() })
          setSegmentStartBar(crossedBar)
        } else if (nextTonicRef.current === null) {
          const next = randomTonic(tonicRef.current)
          nextTonicRef.current = next
          setSettings({ nextTonic: next })
        }
      }

      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [settings.size, settings.tempo, settings.modulationEnabled, setGlobalBar, setSettings, setSegmentStartBar])

  const toggleSound = () => {
    const next = !settings.clickEnabled
    setSettings({ clickEnabled: next })
    metronome.setClickEnabled(next)
  }

  const togglePause = () => {
    if (phase === 'playing') {
      metronome.pause()
      setPhase('paused')
    } else if (phase === 'paused') {
      setPhase('countin')
    }
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat) return
      const target = e.target as HTMLElement | null
      if (target && target.closest('button, input, select, textarea, a')) return
      e.preventDefault()
      if (phase === 'playing') {
        metronome.pause()
        setPhase('paused')
      } else if (phase === 'paused') {
        setPhase('countin')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [phase, setPhase])

  return (
    <main className="jam-screen">
      <div className="jam-topbar">
        <div className="tonic-group">
          <div className="tonic-badge">
            <span className="tonic-label">{t('tonic.badge')}</span>
            <span className="tonic-value">
              {spellChord(parseTonic(settings.tonic), flats)}
            </span>
          </div>
          {showWarning && nextTonicName !== null && (
            <div className="modulation-note" role="status" aria-live="polite">
              <span className="modulation-label">{t('new.tonic')}</span>
              <span className="modulation-value">{nextTonicName}</span>
            </div>
          )}
        </div>
        <div className="jam-controls">
          <button
            type="button"
            className="pause-toggle"
            onClick={togglePause}
            aria-pressed={phase === 'paused'}
            aria-label={phase === 'playing' ? t('pause') : t('resume')}
          >
            {phase === 'playing' ? `⏸ ${t('pause')}` : `▶ ${t('resume')}`}
          </button>
          <button
            type="button"
            className="accidental-toggle"
            onClick={toggleSound}
            aria-pressed={settings.clickEnabled}
            aria-label={settings.clickEnabled ? t('sound.on') : t('sound.off')}
          >
            <span aria-hidden="true">{settings.clickEnabled ? '🔊' : '🔇'}</span>
          </button>
          <button
            type="button"
            className="accidental-toggle"
            onClick={() => setSettings({ useFlats: !flats })}
            aria-pressed={flats}
            aria-label={t('flats.toggle')}
          >
            {flats ? t('flats.flats') : t('flats.sharps')}
          </button>
        </div>
      </div>

      <div className="jam-current">
        <div className="jam-square" role="list" aria-label={t('current.square')}>
          {current.map((bar, i) => {
            const cls =
              i < activeBar ? 'jam-bar past' : i === activeBar ? 'jam-bar active' : 'jam-bar'
            return (
              <div
                key={i}
                className={cls}
                role="listitem"
                aria-current={i === activeBar ? 'true' : undefined}
              >
                {mergeSegments(bar).map((seg, j) => (
                  <div
                    key={j}
                    className="bar-segment"
                    style={{ flex: seg.beats }}
                    aria-label={`${spellChord(seg.chord, flats)}, ${seg.beats} ${t('beats')}`}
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

      <div className="jam-next" aria-label={t('next.square')}>
        <span className="next-label">{t('next.square')}</span>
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
