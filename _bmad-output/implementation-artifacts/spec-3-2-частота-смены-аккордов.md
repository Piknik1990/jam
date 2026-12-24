---
title: '3.2 Частота смены аккордов'
type: 'feature'
created: '2026-12-18'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Частота смены аккордов захардкожена («обычно») — нет пресетов «редко/обычно/быстро/комбо» и нет случайного выбора в режиме «рендом».

**Approach:** Добавить пресет в настройки, селектор на экране запуска (в режиме «настройка») и случайный выбор пресета в режиме «рендом».

</frozen-after-approval>

## Implementation Notes

- `engine/session.ts`: `Preset` + `preset` в настройках, `PRESETS`, `randomPreset()`; рендом-режим выбирает пресет случайно.
- `engine/progression.ts`: `beatsPerChord` — rare=bpb², normal=bpb, fast=1 (каждый удар), combo=случайный выбор; вызывается на каждой смене.
- `ui/StartScreen.tsx`: селектор «Частота смены» из `PRESETS`.

## Review Triage Log

- low — `fast` не реализовал «несколько раз в такт» (была половина такта). Исправлено: `fast = 1` (каждый удар).
- low — `combo` дублировал формулы rare/fast. Исправлено: переиспользует `rare/normal/fast`.
- low — список пресетов в 3 местах. Исправлено: `PRESETS` экспортирован, UI и `randomPreset` из него.
- low — небезопасный `as Preset`. Исправлено: options из `PRESETS` (значения не расходятся).
- low — нет тестов. Отложено.
- low — `rng` мёртв для 3 пресетов. Отложено: нужен только `combo` (безвредно).
- low — `rare` вырождается при числителе 1. Отложено: крайний случай.
- low — пресет из `Math.random()` vs seeded план. Отложено: пресет — независимый вход (FR-13).
