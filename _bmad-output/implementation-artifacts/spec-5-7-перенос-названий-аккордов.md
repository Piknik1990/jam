---
title: '5.7 Перенос названий аккордов'
type: 'bugfix'
created: '2026-12-28'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
baseline_commit: 'e60c76e'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Названия аккордов вылезают за прямоугольник такта (например `F#|C#m|G#m|F#` не помещается по ширине), а вертикальные линии внутри такта дублируют точки долей.

**Approach:** Убрать вертикальные линии внутри такта; ширина такта адаптируется под текст (такт растёт, разные ширины — ок); между соседними аккордами — минимальный зазор, при нехватке такт расширяется (шрифт не ужимается).

</frozen-after-approval>

## Implementation Notes

- `.jam-bar`: оставлен `min-width: 160px` (пол для одиночного аккорда) + `gap: 12px`; `.bar-segment`: `min-width: max-content` — сегменты не сжимаются ниже контента, такт растёт под текст.

## Review Triage Log

- Осиротевший токен `--bar-sep` — `patch` — удалён из обоих блоков темы.
- Фикс неполон для смешанных ширин — `patch` — `min-width: max-content` перенесён на `.bar-segment` (каждый сегмент получает ширину по контенту).
- Нет `white-space: nowrap` — `patch` — добавлен в `.seg-chord`/`.next-seg-chord`.
- Одиночный аккорд схлопывается в чип — `patch` — пол `min-width: 160px` сохранён.
- Нет адаптива джема (переполнение на узких экранах) — `defer` — non-goal PRD («нет адаптации под маленькие экраны»).
- Тот же overflow в превью следующей фразы — `defer` — отдельная правка.

