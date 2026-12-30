import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSession } from './useSession'
import { mergeSegments, parseTonic, spellChord } from '../engine/chords'
import { generateBars } from '../engine/progression'
import {
  barsPerPhrase,
  beatsPerBar,
  beatDurationSec,
  modulationCountdown,
  modulationPeriodBars,
  randomSeed,
  randomTonic,
} from '../engine/session'
import { metronome } from '../engine/metronome'
import { translate } from '../engine/i18n'
import { advanceCountin, nextPauseState } from '../engine/countin'
import LanguageThemeSwitcher from './LanguageThemeSwitcher'

/** Глобальный счётчик последней модуляции — переживает перемонтирование JamScreen (пауза→подготовка→игра). */
let lastModulatedBar = 0

export default function JamScreen() {
  const { settings, phase, globalBar, segmentStartBar, setSettings, setGlobalBar, setPhase, setSegmentStartBar } = useSession()
  const t = (key: string) => translate(key, settings.language)
  const perPhrase = barsPerPhrase(settings.size)
  const bpb = beatsPerBar(settings.size)
  const windowStartBar = Math.floor(globalBar / perPhrase) * perPhrase
  const activeBar = globalBar - windowStartBar
  // Локальный индекс окна внутри текущего тонического сегмента (новый сегмент = новый seed/тоника).
  const localWindowStartBar = Math.max(0, windowStartBar - segmentStartBar)
  const tonicRef = useRef(settings.tonic)
  tonicRef.current = settings.tonic
  const nextTonicRef = useRef(settings.nextTonic)
  nextTonicRef.current = settings.nextTonic
  const clickEnabledRef = useRef(settings.clickEnabled)
  clickEnabledRef.current = settings.clickEnabled
  const plan = useMemo(
    () =>
      generateBars(
        settings.tonic,
        settings.size,
        settings.preset,
        settings.seed,
        localWindowStartBar,
        2 * perPhrase,
      ),
    [settings.tonic, settings.size, settings.preset, settings.seed, localWindowStartBar],
  )
  const current = plan.slice(0, perPhrase)
  const next = plan.slice(perPhrase)
  const flats = settings.useFlats
  const period = modulationPeriodBars(settings.size, settings.tempo)
  const nextModBar = (Math.floor(globalBar / period) + 1) * period
  const showWarning =
    settings.modulationEnabled &&
    settings.nextTonic !== null &&
    nextModBar - globalBar <= 4 * perPhrase
  const nextTonicName =
    settings.nextTonic !== null ? spellChord(parseTonic(settings.nextTonic), flats) : null
  const countdown = modulationCountdown(nextModBar, globalBar, perPhrase)

  // Подготовка: lead-in на 2 фразы перед позицией песни (AD-3, единый источник).
  const leadInBeats = 2 * perPhrase * bpb
  const beatsPerPhrase = perPhrase * bpb

  const [litBeats, setLitBeats] = useState(0)
  const [songBeat, setSongBeat] = useState(0)

  const phaseRef = useRef(phase)
  phaseRef.current = phase

  // Старт отсчёта: метроном ведёт lead-in, клик звучит и в отсчёте.
  useEffect(() => {
    if (phase !== 'countin') return
    metronome.setClickEnabled(clickEnabledRef.current)
    metronome.start(beatDurationSec(settings.size, settings.tempo), leadInBeats)
  }, [phase, settings.size, settings.tempo, leadInBeats])

  useEffect(() => {
    let rafId: number
    const tick = () => {
      const beat = metronome.getSongBeat()
      const sessionBeat = metronome.getBeatIndex()
      setSongBeat(beat)

      const gb = Math.floor(beat / bpb)
      setGlobalBar(gb)

      if (phaseRef.current === 'countin') {
        const progress = advanceCountin(sessionBeat, leadInBeats)
        setLitBeats(progress.litBeats)
        if (progress.done) setPhase('playing')
      }

      if (settings.modulationEnabled) {
        const crossedBar = Math.floor(gb / period) * period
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
  }, [bpb, leadInBeats, period, settings.modulationEnabled, setGlobalBar, setSettings, setSegmentStartBar, setPhase])

  const toggleSound = () => {
    const next = !settings.clickEnabled
    setSettings({ clickEnabled: next })
    metronome.setClickEnabled(next)
  }

  const togglePause = useCallback(() => {
    if (phase === 'playing' || phase === 'countin') metronome.pause()
    const transition = nextPauseState(phase, litBeats)
    setLitBeats(transition.litBeats)
    setPhase(transition.phase)
  }, [phase, litBeats, setLitBeats, setPhase])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat) return
      const target = e.target as HTMLElement | null
      if (target && target.closest('button, input, select, textarea, a')) return
      e.preventDefault()
      togglePause()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [togglePause])

  const isPaused = phase === 'paused'
  const isPlaying = phase === 'playing'
  const activeBeat = songBeat % bpb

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
              <span className="modulation-value">
                {nextTonicName}
                <span className="modulation-count" key={countdown} aria-hidden="true">
                  <span className="modulation-count-pulse" key={songBeat}>
                    ({countdown})
                  </span>
                </span>
              </span>
            </div>
          )}
        </div>
        <div className="jam-controls">
          <button
            type="button"
            className="pause-toggle"
            onClick={togglePause}
            aria-pressed={isPaused}
            aria-label={isPaused ? t('resume') : t('pause')}
          >
            {isPaused ? `▶ ${t('resume')}` : `⏸ ${t('pause')}`}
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

      <div className="countin-zone">
        {(phase === 'countin' || phase === 'paused') && (
          <div
            className={phase === 'paused' ? 'countin-strip countin-strip--paused' : 'countin-strip'}
            role="progressbar"
            aria-label={t('countin')}
            aria-valuemin={0}
            aria-valuemax={leadInBeats}
            aria-valuenow={Math.min(litBeats, leadInBeats)}
            aria-valuetext={
              phase === 'paused'
                ? t('pause')
                : `${Math.min(litBeats, leadInBeats)} / ${leadInBeats} ${t('beats')}`
            }
          >
            <span className="countin-caption">{t('countin')}</span>
            <span className="countin-caption">{settings.tempo} BPM</span>
            <div className="countin-beats">
              {Array.from({ length: leadInBeats }, (_, i) => {
                const lit = i < litBeats ? ' lit' : ''
                const start =
                  i === 0
                    ? ''
                    : i % beatsPerPhrase === 0
                      ? ' countin-beat--phrase-start'
                      : i % bpb === 0
                        ? ' countin-beat--bar-start'
                        : ''
                return <i key={i} className={`beat-dot${lit}${start}`} aria-hidden="true" />
              })}
            </div>
          </div>
        )}
      </div>

      <div className="jam-current">
        <div className="jam-phrase" role="list" aria-label={t('current.phrase')}>
          {current.map((bar, i) => {
            const showBeatProgress = isPlaying || isPaused
            const cls =
              i === activeBar
                ? 'jam-bar active'
                : i < activeBar && isPlaying
                  ? 'jam-bar past'
                  : 'jam-bar'
            const litCount = !showBeatProgress ? 0 : i < activeBar ? bpb : i === activeBar ? activeBeat + 1 : 0
            let beatOffset = 0
            return (
              <div
                key={i}
                className={cls}
                role="listitem"
                aria-current={i === activeBar ? 'true' : undefined}
              >
                {mergeSegments(bar).map((seg, j) => {
                  const segStart = beatOffset
                  beatOffset += seg.beats
                  return (
                    <div
                      key={j}
                      className="bar-segment"
                      style={{ flex: seg.beats }}
                      aria-label={`${spellChord(seg.chord, flats)}, ${seg.beats} ${t('beats')}`}
                    >
                      <span className="seg-chord">{spellChord(seg.chord, flats)}</span>
                      <span className="seg-beats" aria-hidden="true">
                        {Array.from({ length: seg.beats }, (_, k) => (
                          <i
                            key={k}
                            className={`beat-dot${segStart + k < litCount ? ' lit' : ''}`}
                          />
                        ))}
                      </span>
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>

      <div className="jam-next">
        <span className="next-label">{t('next.phrase')}</span>
        <div className="jam-phrase-next" role="list" aria-label={t('next.phrase')}>
          {next.map((bar, i) => (
            <div key={i} className="jam-bar-next" role="listitem">
              {mergeSegments(bar).map((seg, j) => (
                <span
                  key={j}
                  className="next-seg"
                  aria-label={`${spellChord(seg.chord, flats)}, ${seg.beats} ${t('beats')}`}
                >
                  <span className="next-seg-chord" aria-hidden="true">{spellChord(seg.chord, flats)}</span>
                  <span className="next-seg-beats" aria-hidden="true">
                    {Array.from({ length: seg.beats }, (_, k) => (
                      <i key={k} className="beat-dot" />
                    ))}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <LanguageThemeSwitcher />
    </main>
  )
}
