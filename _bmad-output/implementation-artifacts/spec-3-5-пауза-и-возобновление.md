---
title: '3.5 Пауза и возобновление'
type: 'feature'
created: '2026-12-19'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Джем нельзя остановить — нет паузы (кнопкой или пробелом) и продолжения с подготовкой.

**Approach:** Кнопка «Пауза» + клавиша «Пробел» мгновенно останавливают пульс/клик; продолжение снова показывает 2 квадрата подготовки, затем игра возобновляется с прежней позиции.

</frozen-after-approval>

## Implementation Notes

- `engine/metronome.ts`: `pause()` (глушит master gain + фиксирует `pausedBeat`), `start()` возобновляет со следующей доли; master gain для мгновенной остановки клика.
- `ui/JamScreen.tsx`: кнопка ⏸/▶ + клавиша «Пробел» (с guard'ами `repeat`/интерактивных элементов).
- `ui/CountinScreen.tsx`: убран `setGlobalBar(0)` — позиция ведётся метрономом.

## Review Triage Log

- medium — пауза не глушила уже запланированные клики (~100мс). Исправлено: master gain → 0.
- medium — резюме переигрывало текущую долю. Исправлено: `pausedBeat = getBeatIndex()+1`.
- low — Space без target-guard. Исправлено: `closest('button, input, ...')`.
- low — нет `e.repeat` guard. Исправлено.
- low — нет сброса `pausedBeat`/`globalBar` для новой сессии. Отложено: нет пути в setup.
- low — «Продолжить» ведёт в count-in. Отложено: корректно (подготовка перед продолжением).
- low — count-in без клика. Отложено: рефайнмент темпа (deferred-work).
- low — `togglePause` не в deps. Исправлено: логика инлайн в эффект.
- low — пауза не в a11y. Исправлено: `aria-pressed`.
