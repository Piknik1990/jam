---
title: '2.4 Диезы и бемоли'
type: 'feature'
created: '2026-12-15'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Аккорды всегда пишутся с диезами (A#m) — нет привычной для некоторых бемольной записи (Bbm).

**Approach:** По умолчанию диезы; добавить переключатель, меняющий запись на бемоли (каноническая высота не меняется — только рендер).

</frozen-after-approval>

## Implementation Notes

- `engine/session.ts`: `useFlats` в SessionSettings (по умолчанию false = диезы); `generateRandomSettings` возвращает `Partial` (не сбрасывает useFlats).
- `engine/chords.ts`: `FLAT_NAMES` + `spellChord(chord, useFlats)`.
- `ui/JamScreen.tsx`: переключатель ♯/♭, тоника и аккорды спеллятся по `useFlats`.

## Review Triage Log

- low — `generateRandomSettings` вернул `Partial` вместо полного. Исправлено: пояснил docstring (осознанный выбор — не сбрасывает useFlats).
- low — бемоли неполные на уровне тональности (Cb/Fb, E#/B#). Отложено: энгармоническое написание — Epic 3.
- medium — CountinScreen печатал сырую тонику (всегда диезы). Исправлено: спеллинг по `useFlats`.
- low — нет тестов. Отложено: Epic 3.
- low — `spellChord` без bounds-guard. Отложено: root всегда 0–11 по построению.
- low — toggle `aria-label` = состояние, не действие. Исправлено: стабильный `aria-label` + `aria-pressed`.
- low — `useFlats` в engine размывает границу AD-1/2. Отложено: приемлемый выбор (настройка сессии).
- low — `parseTonic` дважды за рендер. Отложено: тривиально.
- low — toggle без hover/active. Исправлено: добавлено.
