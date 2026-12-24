---
title: '2.1 Экран джема — тоника и ряд тактов'
type: 'feature'
created: '2026-12-14'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Экран джема — пустая заглушка; музыкант не видит тонику и аккорды.

**Approach:** Заполнить экран джема: тоника статично сверху слева, ряд прямоугольников-тактов с названиями аккордов (диатоника тоники), активный такт подсвечен.

</frozen-after-approval>

## Implementation Notes

- `engine/chords.ts`: модель аккорда `{root, quality}`, `spellChord`, `parseTonic`, `diatonicChordsOf`, `sampleSquare(tonic, size)` (пример квадрата i–iv–v–III / I–IV–V–vi; Epic 3 заменит генератором).
- `ui/JamScreen.tsx`: тоника сверху слева + ряд тактов с названиями аккордов, первый такт подсвечен (заглушка активного такта).

## Review Triage Log

- medium — число тактов игнорировало размер (3/4 показывал 4 такта). Исправлено: `sampleSquare` по `barsPerSquare(size)`.
- medium — активный такт захардкожен `i===0`. Отложено: Epic 3 будет двигать его по состоянию воспроизведения.
- low — энгармоническое написание для диезных тональностей (двойные диезы). Отложено: рефакторинг теории в Epic 3.
- low — `parseTonic` молча падает в Am. Отложено: тоника всегда из валидного списка.
- low — асимметрия бемолей (parse принимает 'b', spell только диезы). Отложено: бемоли — Story 2.4.
- low — `LETTER_INDEX[letter] ?? 0` мёртвый фолбэк. Отложено (мелочь).
- low — тоника парсилась дважды. Исправлено: один `parseTonic`.
- low — активный такт только цветом. Исправлено: `aria-current`.
- low — подпись тоники 13px (меньше минимума 16px). Исправлено: 16px.
- low — захардкоженный rgba в box-shadow. Исправлено: токен `--accent-glow`.
- low — нет flex-wrap. Исправлено.
- low — нет тестов для chords.ts. Отложено: Epic 3.
- low — мёртвый CSS `.jam-note`. Исправлено: удалён.
