import { useSession } from './useSession'
import { metronome } from '../engine/metronome'
import { LANGUAGES, translate, type Language } from '../engine/i18n'
import {
  PRESETS,
  SIZE_DENOMINATORS,
  SIZE_NUMERATORS,
  TONIC_OPTIONS,
  generateRandomSettings,
  randomSeed,
  type SessionSettings,
  type Theme,
} from '../engine/session'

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

  const handleStart = () => {
    metronome.prime()
    if (settings.mode === 'random') {
      setSettings({ ...generateRandomSettings(), nextTonic: null })
    } else {
      const patch: Partial<SessionSettings> = { seed: randomSeed(), nextTonic: null }
      if (!Number.isFinite(settings.tempo) || settings.tempo <= 0) {
        patch.tempo = 100
      }
      setSettings(patch)
    }
    setPhase('countin')
  }

  return (
    <main className="start-screen">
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
          <label className="field">
            <span>{t('tempo')}</span>
            <input
              type="number"
              min={20}
              max={300}
              value={settings.tempo}
              onChange={(e) => setSettings({ tempo: Number(e.target.value) || 0 })}
            />
          </label>
          <label className="field">
            <span>{t('tonic')}</span>
            <select
              value={settings.tonic}
              onChange={(e) => setSettings({ tonic: e.target.value })}
            >
              {TONIC_OPTIONS.map((tonic) => (
                <option key={tonic} value={tonic}>
                  {tonic}
                </option>
              ))}
            </select>
          </label>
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
          <fieldset className="preset-select">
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
        </div>
      )}

      <label className="modulation-toggle">
        <input
          type="checkbox"
          checked={settings.modulationEnabled}
          onChange={(e) => setSettings({ modulationEnabled: e.target.checked })}
        />
        {t('modulation')}
      </label>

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
    </main>
  )
}
