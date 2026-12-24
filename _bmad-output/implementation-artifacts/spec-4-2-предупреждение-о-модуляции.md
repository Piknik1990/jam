---
title: '4.2 Предупреждение о модуляции'
type: 'feature'
created: '2026-12-19'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Модуляция происходит внезапно — нет предупреждения о смене тоники.

**Approach:** За 4 квадрата до модуляции показывать у тоники плашку со стрелкой «→ Новая тоника X» (не сдвигая остальные элементы).

</frozen-after-approval>

## Implementation Notes

- `engine/session.ts`: `nextTonic: string | null` — тоника для следующей модуляции (предвыбирается заранее).
- `ui/JamScreen.tsx`: rAF предвыбирает `nextTonic`; за 4 квадрата до границы показывается плашка «→ Новая тоника X»; на границе применяется `nextTonic`.

## Review Triage Log

- low — предупреждение без `role="status"`/`aria-live`, «→» читается буквально. Исправлено.
- low — `randomTonic` на `Math.random`. Отложено: как в 4.1.
- low — `randomTonic` без связи по тональности (C→F#). Отложено: продукт-нюанс.
- medium — предпросмотр «следующего квадрата» не modulation-aware. Отложено: рефайнмент.
- low — крайние размеры → предупреждение всегда видно. Отложено: крайний случай.
- medium — детекция границы `% period === 0` могла пропустить при drop кадра. Исправлено: `crossedBar > lastModulatedBar`.
- low — `nextTonic` не сбрасывался. Исправлено: reset на старте.
- low — layout shift на узких экранах. Отложено: проектор-приоритет.
- low — refs мутируются при рендере. Отложено: работает (setSettings синхронный).
- low — `nextTonic` без нормализации. Отложено: нет storage (4.3).
