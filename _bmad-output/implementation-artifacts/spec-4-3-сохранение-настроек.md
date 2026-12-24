---
title: '4.3 Сохранение настроек'
type: 'feature'
created: '2026-12-21'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Настройки не сохраняются — после обновления страницы всё сбрасывается.

**Approach:** Сохранять настройки в localStorage через адаптер `engine/persistence`; при загрузке восстанавливать их (с валидацией), сливая с дефолтами.

</frozen-after-approval>

## Implementation Notes

- `engine/persistence.ts`: `loadSettings<T>()`/`saveSettings<T>(s)` через localStorage `jam.settings` (try/catch).
- `engine/session.ts`: `createSession` грузит и сливает с дефолтами через `sanitizeSettings`; `setSettings` сохраняет только пользовательские поля (`toPersisted`).

## Review Triage Log

- medium — сохранялись seed/nextTonic (runtime). Исправлено: `toPersisted` исключает их.
- low — `nextTonic` без `TONIC_OPTIONS.includes`. Исправлено.
- low — size-регэксп пропускал `4/0` и `0/4`. Исправлено: проверка `SIZE_NUMERATORS`/`SIZE_DENOMINATORS`.
- low — sanitize только на чтении. Отложено: на чтении достаточно.
- low — seed только `Number.isFinite`. Исправлено: `Number.isInteger` + `>=0`.
- low — tempo без верхней границы. Исправлено: clamp 20–300.
- low — булевы `=== true`. Отложено: дефолты false — корректно.
- low — нет schema version. Отложено.
- low — `getSettings` возвращает мутабельную ссылку. Отложено: паттерн useSyncExternalStore.
- low — `initial` типизирован как полный. Исправлено: `Partial`.
- low — нет clear/storage-event. Отложено.
