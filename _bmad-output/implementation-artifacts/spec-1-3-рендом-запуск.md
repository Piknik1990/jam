---
title: '1.3 Рендом-запуск'
type: 'feature'
created: '2026-12-14'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** В режиме «рендом» кнопка «Старт» ничего не делает — музыкант не может получить случайные параметры, чтобы начать джем без настройки.

**Approach:** По нажатию «Старт» в режиме «рендом» генерировать случайный темп (80–160 BPM), тонику и размер и показывать их перед стартом.

</frozen-after-approval>

## Implementation Notes

- `engine/session.ts`: `generateRandomSettings()` — случайный темп 80–160, тоника из `TONIC_OPTIONS`, размер из `['4/4','3/4']` (только размеры с определённым «квадратом»).
- `ui/StartScreen.tsx`: «Старт» в режиме «рендом» генерирует параметры и показывает превью-снапшот «Будет сыграно».

## Review Triage Log

- medium — `6/8` в случайных размерах без определения «квадрата». Исправлено: только `4/4` и `3/4`.
- medium — превью читало живые `settings` вместо снапшота. Исправлено: `preview` = снимок на момент «Старт».
- low — магические числа 80/160. Исправлено: `RANDOM_TEMPO_MIN`/`RANDOM_TEMPO_MAX`.
- low — размер обёрнут в `<label>` с двумя `<select>`. Исправлено: `<div>` + `aria-label`.
- defer — нет тестов для инвариантов генератора. Отложено: тесты с движком в Epic 3.
- defer — `randomInt`/`RANDOM_SIZES` приватные (нет seeded RNG). Отложено: с тестами.
- defer — `setSettings` без валидации на границе. Отложено: Epic 3.
- defer — `handleStart` не переводит на экран джема. По дизайну: это Story 1.4/Epic 2.
- defer — повторный «Старт» перебрасывает рандом. Ожидаемое поведение.
- defer — пустое поле темпа → 0 BPM. Отложено: валидация в Epic 3.
- false — guard для `numerator/denominator` (размер всегда валиден из дропдаунов/генератора).
