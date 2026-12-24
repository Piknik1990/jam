---
title: '4.1 Модуляция — включение и смена тоники'
type: 'feature'
created: '2026-12-19'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Тоника джема никогда не меняется — джем «застаивается».

**Approach:** Галка «модуляция» (по умолчанию выключена); при включении тоника меняется случайно (на другую) примерно каждые 5 минут на ближайшей границе квадрата, прогрессия пересчитывается.

</frozen-after-approval>

## Implementation Notes

- `engine/session.ts`: `modulationEnabled` (по умолчанию false), `randomTonic(exclude)`, `modulationPeriodBars(size, tempo)`.
- `ui/StartScreen.tsx`: чекбокс «Модуляция» (в обоих режимах).
- `ui/JamScreen.tsx`: rAF проверяет границу периода → `setSettings({ tonic: randomTonic(...) })`.

## Review Triage Log

- medium — `modulationPeriodBars` floor перед round (неверная ближайшая граница). Исправлено: `Math.round(300/barDurationSec/perSquare)`.
- medium — `lastModulatedBarRef` сбрасывался при remount → двойная модуляция. Исправлено: module-scope переменная.
- low — `settings.tonic` в deps перезапускал rAF. Исправлено: `tonicRef`.
- low — `randomTonic` может взять параллельный лад (Am→A). Отложено: разный тоник — корректно.
- low — модуляция на `Math.random`. Отложено: случайность по замыслу.
- low — «~5 мин» вырождается на крайних размерах. Отложено: крайние размеры.
- low — нет focus-visible на чекбоксе. Исправлено.
- low — подпись «~каждые 5 минут» неточна. Отложено.
- low — нет тестов. Отложено.
- low — `generateRandomSettings` дублировал tonic. Исправлено: `randomTonic()`.
