---
title: '3.3 Метроном — визуальный пульс и звук'
type: 'feature'
created: '2026-12-18'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Джем статичен — такты не пульсируют в темп, нет опционального клика метронома.

**Approach:** Ввести единый источник времени на AudioContext (lookahead-планировщик); визуально подсвечивать текущий такт по rAF; опциональный клик (по умолчанию выключен) синхронизирован с визуальным пульсом.

</frozen-after-approval>

## Implementation Notes

- `engine/metronome.ts`: `Metronome` на AudioContext (lookahead-планировщик клика, 25мс/100мс), `prime()` для жеста, `start(beatDuration)`, `getBeatIndex()`.
- `engine/session.ts`: `beatDurationSec(size, tempo)` — доля = нота знаменателя; `clickEnabled` (по умолчанию false).
- `ui/JamScreen.tsx`: rAF читает `getBeatIndex()` → `currentBar`; тумблер 🔊/🔇.
- `ui/CountinScreen.tsx`: переход → `metronome.start(...)` + `setCurrentBar(0)`.

## Review Triage Log

- high — доля метронома была четвертной (60/tempo), а такт = числитель → рассинхрон для не-/4. Исправлено: `beatDurationSec` с учётом знаменателя.
- medium — метроном не останавливается на unmount. Отложено: Story 3.5 (пауза) обработает stop/close.
- low — `clickEnabled` дублируется (session + metronome). Отложено: обновляются вместе.
- low — `getBeatIndex` до `start()` возвращал мусор. Исправлено: флаг `started`.
- low — `start` без валидации. Исправлено: guard на beatDuration.
- low — countin на wall-clock + «лишний такт». Отложено: countin до аудио, off-by-one корректен.
- low — клик-тумблер не sample-accurate (~100мс). Отложено: свойство lookahead.
- low — a11y тумблера. Исправлено: динамический `aria-label` + `aria-hidden`.
- low — `currentBar` не сбрасывался на старте. Исправлено: `setCurrentBar(0)`.
- low — магические числа. Исправлено: именованные константы.
