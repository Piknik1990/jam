# Jam

A free visual conductor for jam sessions. Put it on a projector: the **drummer** follows the tempo, **rhythm players** play the target chords, **soloists** improvise over them.

## Features

- **Tonic** shown in big letters (`Am`, `F#`, …) — the key of the jam.
- **Tempo** as a visual metronome pulse + optional audio click.
- **Chord progression** generated on the fly (diatonic triads, seeded random walk, no repetition loop).
- **Time signatures** — any `numerator/denominator`; a "square" is `numerator` bars.
- **Modulation** — optional random key change ~every 5 minutes, announced 4 squares ahead.
- **Pause / resume** — the ⏸ button or the Space key.
- **Languages** — en / ru / es / de / zh (defaults to the browser language).
- **Themes** — dark / light / auto.
- **Settings persist** in `localStorage`.

## Run locally

```bash
npm install
npm run dev      # dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Tech

- **Vite + React 19 + TypeScript**
- Clean **engine** (`src/engine/`) with no React/DOM — progression, metronome (Web Audio), persistence, i18n — plus a thin **UI** (`src/ui/`).
- No state-management or CSS framework libraries.

## Deploy

The build output is `dist/` — any static host works.

**Vercel (recommended, zero config):**

1. Push this repo to GitHub.
2. Go to <https://vercel.com> → **Add New Project** → import the GitHub repo.
3. The **Vite** preset is auto-detected — just click **Deploy**.

**Netlify:**

1. Go to <https://netlify.com> → **Add new site** → **Import an existing project** → GitHub.
2. Build command: `npm run build`, publish directory: `dist`.

## License

[MIT](LICENSE)
