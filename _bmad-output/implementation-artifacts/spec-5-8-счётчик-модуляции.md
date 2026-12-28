---
title: '5.8 Счётчик модуляции'
type: 'feature'
created: '2026-12-28'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
baseline_commit: '2b6cb48'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** В предупреждении о модуляции не видно, через сколько фраз сменится тоника.

**Approach:** Рядом с аккордом в плашке «Новая тоника» — цифра в скобках `(4)`, убывающая `4→3→2→1`. Цифра вырастает из центра и ненавязчиво пульсирует в такт (один пульс = один стук метронома). При модуляции плашка просто исчезает (без объявления). При `prefers-reduced-motion` — статично.

</frozen-after-approval>

## Implementation Notes

- Счётчик `(N)` вынесен в чистую `modulationCountdown` (session.ts) + тест; пульс — one-shot по `key={songBeat}` (фаза по биту), `aria-hidden` на цифре.

## Review Triage Log

- Нет единицы/смысла у цифры — `patch` — `aria-hidden` (визуальная подсказка, регион анонсирует «Новая тоника X»).
- a11y без контекста (голые 4/3/2/1) — `patch` — `aria-hidden` на цифре.
- Пульс не синхронизирован с битом — `patch` — one-shot `mod-pulse` по `key={songBeat}`.
- Пульс анимируется на паузе — `patch` — one-shot затухает сам, `songBeat` заморожен.
- Нет теста на формулу — `patch` — `modulationCountdown` + session.test.ts.
- Пересчёт на каждом кадре — `false` — рендер только при смене бита (не 60fps).
- Визуальные размеры ad hoc — `patch` — `transform-origin: center` + `vertical-align`.
- Дублирование beatDurationMs — `patch` — убран `beatMs` (пульс по биту, не по длительности).

