---
title: '4.5 Тема тёмная/светлая'
type: 'feature'
created: '2026-12-21'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Только тёмная тема; нет выбора под условия освещения.

**Approach:** Тема по умолчанию «авто» (по системе), с ручным выбором тёмная/светлая. Тема применяется через `data-theme` на `<html>`, токены в `theme.css`.

</frozen-after-approval>

## Implementation Notes

- `engine/session.ts`: `Theme` + `theme` (default `auto`), персистентность + валидация.
- `theme.css`: светлые токены `:root[data-theme='light']` (затемнённые акценты для контраста).
- `ui/App.tsx`: синхронизация `data-theme` + `theme-color`, слушатель `prefers-color-scheme` (при `auto`).
- `index.html`: inline-скрипт против FOUC (ранняя установка темы).

## Review Triage Log

- low/medium — FOUC (вспышка тёмной для светлой). Исправлено: inline-скрипт.
- low — `theme-color` захардкожен. Исправлено: JS обновляет.
- low — светлый `--accent` нечитаем. Исправлено: затемнён до `#b45309`.
- low — светлый `--tonic` контраст. Исправлено: `#15803d`.
- low — светлый `--accent-next` контраст. Исправлено: `#0369a1`.
- low — `--accent-hover/active` только у `.btn-primary`. Отложено.
- low — `--accent-warn` мёртвый. Отложено.
- low — селектор темы только на старте. Отложено (в заметках).
- low — `theme` без sanitize на записи. Отложено.
- low — нет явного dark-правила. Отложено.
