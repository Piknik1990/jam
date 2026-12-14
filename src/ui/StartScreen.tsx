import { useSession } from './useSession'

export default function StartScreen() {
  const [settings, setSettings] = useSession()

  return (
    <main className="start-screen">
      <h1 className="title">Jam</h1>

      <fieldset className="mode-select">
        <legend>Режим</legend>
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
            <input
              type="text"
              value={settings.tonic}
              onChange={(e) => setSettings({ tonic: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Размер</span>
            <input
              type="text"
              value={settings.size}
              onChange={(e) => setSettings({ size: e.target.value })}
            />
          </label>
        </div>
      )}

      <button type="button" className="btn-primary">
        Старт
      </button>
    </main>
  )
}
