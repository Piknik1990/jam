import { useSession } from './useSession'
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

const PRESET_LABELS: Record<Preset, string> = {
  rare: 'редко (раз в квадрат)',
  normal: 'обычно (раз в такт)',
  fast: 'быстро (несколько раз в такт)',
  combo: 'комбо (вперемешку)',
}

export default function StartScreen() {
  const { settings, setSettings, setPhase } = useSession()
  const [numerator, denominator] = settings.size.split('/').map(Number)

  const handleStart = () => {
    if (settings.mode === 'random') {
      setSettings(generateRandomSettings())
    } else {
      const patch: Partial<SessionSettings> = { seed: randomSeed() }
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
          <label className="field">
            <span>Частота смены</span>
            <select
              value={settings.preset}
              onChange={(e) => setSettings({ preset: e.target.value as Preset })}
            >
              {PRESETS.map((p) => (
                <option key={p} value={p}>
                  {PRESET_LABELS[p]}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      <button type="button" className="btn-primary" onClick={handleStart}>
        Старт
      </button>
    </main>
  )
}
