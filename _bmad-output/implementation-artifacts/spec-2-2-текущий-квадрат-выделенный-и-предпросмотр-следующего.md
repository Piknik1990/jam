---
title: '2.2 Текущий квадрат (выделенный) и предпросмотр следующего'
type: 'feature'
created: '2026-12-15'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** На экране джема виден только один ряд тактов — нет выделения активного/прошедших тактов и нет предпросмотра следующего квадрата.

**Approach:** Выделить текущий квадрат (активный такт подсвечен, прошедшие приглушены) и показать следующий квадрат ниже, меньше и по центру.

</frozen-after-approval>

## Implementation Notes

- `engine/session.ts`: добавлен `currentBar` (текущий такт, по AD-2); Epic 3 будет двигать его по часам.
- `engine/chords.ts`: `sampleProgression(tonic, totalBars)` — циклическая заглушка прогрессии.
- `ui/JamScreen.tsx`: текущий квадрат (past/active/upcoming по `currentBar`) + следующий квадрат ниже (меньше, пунктир).

## Review Triage Log

- high — `sampleProgression` имел неиспользуемый параметр `size` → `noUnusedParameters` ломал сборку (TS6133). Исправлено: параметр убран.
- low — класс `upcoming` эмитился без CSS. Исправлено: базовый стиль, класс не эмитим.
- medium — `.jam-bar.past` с захардкоженным hex и контрастом 2.4:1. Исправлено: токены + читаемый `--text-secondary`.
- medium — нет контракта bound/wrap/reset для `currentBar`. Отложено: Epic 3 (часы двигают такт).
- low — `setCurrentBar` без потребителя. Отложено: Epic 3.
- medium — overflow для больших размеров (до 16 тактов). Отложено: адаптивный размер тактов — polish.
- low — `aria-current` на div без ролей. Исправлено: `role="list"/"listitem"`, `aria-current="step"`.
- low — следующий квадрат не помечен для скринридеров. Исправлено: `aria-label`.
- low — циклический паттерн ломается при perSquare ≠ кратное 4. Отложено: заглушка (Epic 3).
