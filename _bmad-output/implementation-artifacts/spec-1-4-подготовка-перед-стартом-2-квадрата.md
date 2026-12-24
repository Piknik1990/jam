---
title: '1.4 Подготовка перед стартом (2 квадрата)'
type: 'feature'
created: '2026-12-14'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** После нажатия «Старт» нет подготовки — музыканты не успевают приготовиться и попасть в долю.

**Approach:** По «Старт» показывать 2 квадрата подготовки (ряд прямоугольников, загорающихся по очереди в темп), затем переходить к экрану джема.

</frozen-after-approval>

## Implementation Notes

- `engine/session.ts`: добавлены `barsPerSquare()` (3 такта для 3/4, 4 иначе) и `barDurationMs()` (с учётом знаменателя размера); `Phase` + `getPhase`/`setPhase` в store.
- `ui/CountinScreen.tsx`: 2 квадрата (по 4/3 такта), такты загораются по очереди в темп, затем переход в `playing`.
- `ui/JamScreen.tsx`: заглушка экрана джема (Epic 2).

## Review Triage Log

- high — счётчик подготовки был off-by-one (первый такт тёмный, последний не виден). Исправлено: первый загорается сразу, переход через полный такт после последнего.
- medium — нет защиты от невалидного темпа (0/NaN → схлопывание подготовки). Исправлено: guard в `handleStart` (фолбэк 100).
- medium — длительность такта игнорировала знаменатель (6/8 считался 2× дольше). Исправлено: `barDurationMs` с знаменателем.
- medium — «2 квадрата» не были видны как 2 группы. Исправлено: две группы с отступом.
- low — недоступность (нет role/aria). Исправлено: `role="progressbar"` + aria-*.
- low — `'paused'` объявлен, но не маршрутизировался. Исправлено: `paused` → JamScreen.
- defer — `useSession` использует module-singleton (переживает HMR, не сбрасывается). Приемлемо для SPA; пересмотрим при тестах.
