import { useSession } from './useSession'
import { metronome } from '../engine/metronome'
import {
  PRESETS,
  SIZE_DENOMINATORS,
  SIZE_NUMERATORS,
  TONIC_OPTIONS,
  generateRandomSettings,
  randomSeed,
  type Preset,
  type SessionSettings,
} from '../engine/session'

const PRESET_LABELS: Record<Preset, { name: string; description: string }> = {
  rare: { name: 'Очень медленный', description: 'один аккорд на весь квадрат' },
  normal: { name: 'Умеренный', description: 'один аккорд на такт' },
  fast: { name: 'Быстрый', description: 'несколько смен в такте' },
  combo: { name: 'Нерегулярный (случайный)', description: 'хаотично' },
}

export default function StartScreen() {
  const { settings, setSettings, setPhase } = useSession()
  const [numerator, denominator] = settings.size.split('/').map(Number)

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
        <legend>Режим</legend>
        <label>
          <input
            type="radio"
            name="mode"
            value="random"
            checked={settings.mode === 'random'}
            onChange={() => setSettings({ mode: 'random' })}
          />
          Рендом
        </label>
        <label>
          <input
            type="radio"
            name="mode"
            value="manual"
            checked={settings.mode === 'manual'}
            onChange={() => setSettings({ mode: 'manual' })}
          />
          Настройка
        </label>
      </fieldset>

      {settings.mode === 'manual' && (
        <div className="settings">
          <label className="field">
            <span>Темп (BPM)</span>
            <input
              type="number"
              min={20}
              max={300}
              value={settings.tempo}
              onChange={(e) => setSettings({ tempo: Number(e.target.value) || 0 })}
            />
          </label>
          <label className="field">
            <span>Тоника</span>
            <select
              value={settings.tonic}
              onChange={(e) => setSettings({ tonic: e.target.value })}
            >
              {TONIC_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <div className="field">
            <span>Размер</span>
            <span className="size-inputs">
              <select
                aria-label="Числитель размера"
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
                aria-label="Знаменатель размера"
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
            <legend>Гармонический ритм</legend>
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
                  <span className="preset-name">{PRESET_LABELS[p].name}</span>
                  <span className="preset-desc">{PRESET_LABELS[p].description}</span>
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
        Модуляция (смена тоники ~каждые 5 минут)
      </label>

      <button type="button" className="btn-primary" onClick={handleStart}>
        Старт
      </button>
    </main>
  )
}
