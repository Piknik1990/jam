import { useSession } from './useSession'
import { metronome } from '../engine/metronome'
import { LANGUAGES, translate, type Language } from '../engine/i18n'
import { FLAT_NAMES, SHARP_NAMES, parseTonic, spellChord } from '../engine/chords'
import { clampTempo, TEMPO_MAX, TEMPO_MIN, tonicToString } from '../engine/settings-ui'
import {
  PRESETS,
  SIZE_DENOMINATORS,
  SIZE_NUMERATORS,
  generateRandomSettings,
  randomSeed,
  type Theme,
} from '../engine/session'
import SoloGuitarist from './illustrations/SoloGuitarist'
import Band from './illustrations/Band'

const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  ru: 'Русский',
  es: 'Español',
  de: 'Deutsch',
  zh: '中文',
}

export default function StartScreen() {
  const { settings, setSettings, setPhase } = useSession()
  const [numerator, denominator] = settings.size.split('/').map(Number)
  const t = (key: string) => translate(key, settings.language)
  const flats = settings.useFlats

  const tonicChord = parseTonic(settings.tonic)
  const tonicPitch = tonicChord.root
  const isMinor = tonicChord.quality === 'minor'
  const soundLabels = flats ? FLAT_NAMES : SHARP_NAMES

  const setTonic = (pitch: number, minor: boolean) => {
    setSettings({ tonic: tonicToString(pitch, minor) })
  }

  const handleStart = () => {
    metronome.prime()
    if (settings.mode === 'random') {
      setSettings({ ...generateRandomSettings(), nextTonic: null })
    } else {
      setSettings({
        seed: randomSeed(),
        nextTonic: null,
        tempo: clampTempo(settings.tempo),
      })
    }
    setPhase('countin')
  }

  const modulationToggle = (
    <label className="modulation-toggle">
      <input
        type="checkbox"
        checked={settings.modulationEnabled}
        onChange={(e) => setSettings({ modulationEnabled: e.target.checked })}
      />
      {t('modulation')}
    </label>
  )

  return (
    <main className="start-screen">
      <div className="start-panel start-panel--left" aria-hidden="true">
        <span className="start-panel-logo">JAM</span>
        <SoloGuitarist />
      </div>

      <div className="start-center">
      <h1 className="title">Jam</h1>

      <fieldset className="mode-select">
        <legend>{t('mode')}</legend>
        <label>
          <input
            type="radio"
            name="mode"
            value="random"
            checked={settings.mode === 'random'}
            onChange={() => setSettings({ mode: 'random' })}
          />
          {t('mode.random')}
        </label>
        <label>
          <input
            type="radio"
            name="mode"
            value="manual"
            checked={settings.mode === 'manual'}
            onChange={() => setSettings({ mode: 'manual' })}
          />
          {t('mode.manual')}
        </label>
      </fieldset>

      {settings.mode === 'manual' && (
        <div className="settings">
          {/* Главный слой — темп + тоника: всегда развёрнут, самые частые параметры. */}
          <section className="settings-layer settings-layer--primary">
            <div className="field field--tempo">
              <label className="field-label" htmlFor="tempo-input">
                {t('tempo')}
              </label>
              <div className="tempo-control">
                <button
                  type="button"
                  className="step-btn"
                  aria-label={t('tempo.minus')}
                  onClick={() => setSettings({ tempo: clampTempo(settings.tempo - 1) })}
                >
                  ←
                </button>
                <input
                  type="range"
                  className="tempo-slider"
                  min={TEMPO_MIN}
                  max={TEMPO_MAX}
                  step={1}
                  value={clampTempo(settings.tempo)}
                  onChange={(e) => setSettings({ tempo: Number(e.target.value) })}
                  aria-label={t('tempo.slider')}
                />
                <button
                  type="button"
                  className="step-btn"
                  aria-label={t('tempo.plus')}
                  onClick={() => setSettings({ tempo: clampTempo(settings.tempo + 1) })}
                >
                  →
                </button>
                <input
                  type="number"
                  id="tempo-input"
                  className="tempo-input"
                  min={TEMPO_MIN}
                  max={TEMPO_MAX}
                  value={settings.tempo}
                  onChange={(e) => setSettings({ tempo: clampTempo(Number(e.target.value)) })}
                />
              </div>
            </div>

            <div className="tonic-selector">
              <span className="field-label">{t('tonic')}</span>
              <div className="tonic-mode" role="group" aria-label={t('tonic.mode')}>
                <button
                  type="button"
                  className={`tonic-btn tonic-btn--mode${!isMinor ? ' is-active' : ''}`}
                  aria-pressed={!isMinor}
                  onClick={() => setTonic(tonicPitch, false)}
                >
                  {t('major')}
                </button>
                <button
                  type="button"
                  className={`tonic-btn tonic-btn--mode${isMinor ? ' is-active' : ''}`}
                  aria-pressed={isMinor}
                  onClick={() => setTonic(tonicPitch, true)}
                >
                  {t('minor')}
                </button>
              </div>
              <div className="tonic-sounds" role="group" aria-label={t('tonic.sound')}>
                {soundLabels.map((label, pitch) => (
                  <button
                    key={pitch}
                    type="button"
                    className={`tonic-btn${pitch === tonicPitch ? ' is-active' : ''}`}
                    aria-pressed={pitch === tonicPitch}
                    onClick={() => setTonic(pitch, isMinor)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="tonic-preview" aria-live="polite">
                <span className="tonic-preview-label">{t('tonic.preview')}</span>
                <span className="tonic-preview-value">{spellChord(tonicChord, flats)}</span>
              </div>
            </div>

            <button
              type="button"
              className="accidental-toggle"
              onClick={() => setSettings({ useFlats: !flats })}
              aria-pressed={flats}
              aria-label={t('flats.toggle')}
            >
              {flats ? t('flats.flats') : t('flats.sharps')}
            </button>
          </section>

          {/* Вторичный слой — ритм: поменьше. */}
          <fieldset className="preset-select settings-layer settings-layer--secondary">
            <legend>{t('rhythm')}</legend>
            {PRESETS.map((p) => (
              <label key={p}>
                <input
                  type="radio"
                  name="preset"
                  value={p}
                  checked={settings.preset === p}
                  onChange={() => setSettings({ preset: p })}
                />
                <span className="preset-text">
                  <span className="preset-name">
                    {translate(`preset.${p}.name`, settings.language)}
                  </span>
                  <span className="preset-desc">
                    {translate(`preset.${p}.desc`, settings.language)}
                  </span>
                </span>
              </label>
            ))}
          </fieldset>

          {/* Свёрнутый слой — размер + модуляция: редкие параметры. */}
          <details className="settings-layer settings-layer--advanced">
            <summary>{t('advanced')}</summary>
            <div className="advanced-body">
              <div className="field">
                <span>{t('size')}</span>
                <span className="size-inputs">
                  <select
                    aria-label={t('size.numerator')}
                    value={numerator}
                    onChange={(e) => setSettings({ size: `${e.target.value}/${denominator}` })}
                  >
                    {SIZE_NUMERATORS.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                  <span className="size-sep">/</span>
                  <select
                    aria-label={t('size.denominator')}
                    value={denominator}
                    onChange={(e) => setSettings({ size: `${numerator}/${e.target.value}` })}
                  >
                    {SIZE_DENOMINATORS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </span>
              </div>
              {modulationToggle}
            </div>
          </details>
        </div>
      )}

      {settings.mode !== 'manual' && modulationToggle}

      <label className="field">
        <span>{t('language')}</span>
        <select
          value={settings.language}
          onChange={(e) => setSettings({ language: e.target.value as Language })}
        >
          {LANGUAGES.map((l) => (
            <option key={l} value={l}>
              {LANGUAGE_NAMES[l]}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>{t('theme')}</span>
        <select
          value={settings.theme}
          onChange={(e) => setSettings({ theme: e.target.value as Theme })}
        >
          <option value="dark">{t('theme.dark')}</option>
          <option value="light">{t('theme.light')}</option>
          <option value="auto">{t('theme.auto')}</option>
        </select>
      </label>

      <button type="button" className="btn-primary" onClick={handleStart}>
        {t('start')}
      </button>
      </div>

      <div className="start-panel start-panel--right" aria-hidden="true">
        <Band />
      </div>
    </main>
  )
}
