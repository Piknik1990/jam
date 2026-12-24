---
title: '3.4 Бесконечное воспроизведение'
type: 'feature'
created: '2026-12-19'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Прогрессия — фиксированное окно в 2 квадрата, текущий такт зациклен; джем не генерируется «на лету».

**Approach:** Скользящее окно: `generateBars(..., startBar, count)` выдаёт произвольный отрезок бесконечной прогрессии; по мере игры окно сдвигается вперёд, новые квадраты генерируются заново (без зацикливания).

</frozen-after-approval>

## Implementation Notes

- `engine/progression.ts`: `generateBars(tonic, size, preset, seed, startBar, count)` — детерминированный отрезок бесконечной прогрессии; `createWalk` продвигает блуждание по долям.
- `engine/session.ts`: `currentBar` переименован в `globalBar` (глобальный индекс такта).
- `ui/JamScreen.tsx`: `windowStartBar`/`activeBar` выводятся из `globalBar`; скользящее окно 2 квадрата.

## Review Triage Log

- low — `generateBars` реплеит `startBar` каждый раз (O(n²) суммарно). Отложено: ничтожно (mulberry32 сверхбыстр).
- medium — rAF-эффект переподписывался на каждом слайде + flicker на границе квадрата. Исправлено: единый источник `globalBar`, `windowStartBar`/`activeBar` выводятся.
- low — прерывность при pause/restart (`globalBar`→0). Отложено: Story 3.5 (пауза).
- low — `windowStartBar` не сбрасывается при смене тоники/seed. Отложено: нет in-play смены.
- low — rAF крутится вхолостую. Отложено: только при `phase='playing'`.
- low — `perSquare` лишний dep. Исправлено: убран.
- low — `createWalk` стартовый `pool[0]` мёртв. Отложено: безвредно.
- low — `current`/`next` пересчитываются каждый рендер. Отложено: ничтожно.
