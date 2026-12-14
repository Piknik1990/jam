import { useSession } from './useSession'

export default function JamScreen() {
  const { settings } = useSession()

  return (
    <main className="jam-screen">
      <h1 className="title">Jam</h1>
      <p className="preview-value">
        {settings.tonic} · {settings.tempo} BPM · {settings.size}
      </p>
      <p className="jam-note">Экран джема — Epic 2</p>
    </main>
  )
}
