---
title: '2.3 Деление такта на доли'
type: 'feature'
created: '2026-12-15'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Такт показан как единый прямоугольник — не видно деления на доли, нельзя увидеть ритмическую структуру и смену аккорда внутри такта.

**Approach:** Делить такт на доли (число долей = числитель размера); соседние доли с одинаковым аккордом объединять в один сегмент (без повторов названия).

</frozen-after-approval>

## Implementation Notes

- `engine/chords.ts`: типы `Bar`/`Plan`/`Segment`, `mergeSegments(bar)` (слияние одинаковых долей), `samplePlan` (один аккорд на такт, заглушка).
- `engine/session.ts`: `beatsPerBar(size)` = числитель (доля = нота знаменателя).
- `ui/JamScreen.tsx`: такт рендерит сегменты (аккорд + точки долей); следующий квадрат — только названия.

## Review Triage Log

- medium — `beatsPerBar` игнорирует знаменатель (6/8 = 2 пунктира). Отклонено: по определению пользователя доля = числитель (6/8 = 6 восьмых).
- low — `beatsPerBar` идентичен `barsPerSquare`. Отложено: равны по определению (оба = числитель).
- low — мёртвый `diatonicChords`. Исправлено: удалён.
- low — `parseTonic` молча падает в Am. Отложено: тоника всегда из валидного списка.
- medium — точки долей 9px и aria-hidden (не видно с проектора, нет для скринридеров). Исправлено: 12px, `opacity 0.7`, `aria-label` с числом долей.
- low — разделитель сегментов захардкожен. Исправлено: токен `--bar-sep`.
- low — `aria-current="step"` неверный токен. Исправлено: `"true"`.
- medium — рваные сегменты 2+1 в 3/4 (ритм через тактовую черту). Исправлено: гармонический ритм = целый такт.
- low — нет `aria-label` у текущего квадрата. Исправлено.
