---
title: '5.4 Точки по длительности в следующей фразе'
type: 'feature'
created: '2026-12-28'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
baseline_commit: '9f8080d'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** В предпросмотре следующей фразы под аккордами нет точек долей — непонятно распределение аккордов по долям (`Am|C|C|C` против `Am|C` против `Am|Am|Am|C`).

**Approach:** Под каждым аккордом следующей фразы — ряд точек по числу его долей (длительности). Больше ничего не меняем; точки выровнены по центру под названием, число точек не сдвигает название вбок.

</frozen-after-approval>

## Implementation Notes

## Review Triage Log

- Beat-инфо скрыто от скринридеров — `patch` — добавлен `aria-label` на `next-seg` (аккорд + N долей), по образцу текущей фразы.
- Точки не переносятся при большом числителе — `patch` — `flex-wrap: wrap` на `.next-seg-beats`.
- Разные отступы точек (4/5/6px) — `patch` — унифицировано к 5px (как `.seg-beats`).
- Дублирование разметки точек (3 места) — `defer` — вынести `<BeatDots count/>`.
- Нет акцента первой доли в превью — `defer` — вне интента 5.4.
- Низкий контраст точек в превью — `defer` — дизайн-деталь.
- Нет теста на разметку — `defer` — компонент-тест-харнес уже отложен.
- Игнорируемый aria-label на generic div — `patch` — перенесён на `role="list"`.

