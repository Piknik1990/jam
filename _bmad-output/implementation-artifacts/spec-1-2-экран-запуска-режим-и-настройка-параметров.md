---
title: '1.2 Экран запуска — режим и настройка параметров'
type: 'feature'
created: '2026-12-14'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** После каркаса (1.1) нет экрана запуска — музыкант не может выбрать режим и задать темп/тонику/размер, чтобы начать джем.

**Approach:** Сделать стартовый экран: выбор режима «рендом»/«настройка», поля темпа, тоники и размера (по умолчанию 4/4), кнопка «Старт».

</frozen-after-approval>

## Implementation Notes

- `engine/session.ts` — тип `SessionSettings` (mode/tempo/tonic/size), замороженные `defaultSettings`, фабрика `createSession()` (чистый store без React).
- `ui/useSession.ts` — хук на `useSyncExternalStore`, проекция состояния движка в UI (AD-1/AD-2).
- `ui/StartScreen.tsx` — выбор режима (radio + fieldset/legend), поля темпа/тоники/размера (видны при «настройка»), кнопка «Старт».
- Форма держит значения как транзиентные вводы; число темпа кладётся в движок числом (пустое → 0, валидация — в Epic 3).

## Review Triage Log

- high — движок не держал состояние (4 `useState` в UI). Исправлено: `createSession()` + `useSession()`.
- medium — `tempo` как строка в UI расходился с числом в типе. Исправлено: число в движке, конверсия в форме.
- medium — нет `:focus-visible`. Исправлено: outline на `--accent`.
- medium — низкий контраст рамки полей для проектора. Исправлено: токен `--border-input`, рамка 2px.
- low — нет `fieldset/legend` для радио. Исправлено.
- low — захардкоженный `#111827`, нет hover/active. Исправлено: токен `--accent-foreground` + состояния.
- low — мутабельный `defaultSettings`. Исправлено: `Object.freeze` + `Readonly`.
- low — дубли value+placeholder. Исправлено: placeholder убран.
- low — мелкие таргеты, нет cursor/accent-color. Исправлено.
- low — ширина инпутов. Исправлено: `flex:1` + `max-width`.
- defer — валидация размера/тоники (произвольные строки). Отложено: в Epic 3 (движок).
- defer — кламп темпа (min/max только advisory). Отложено: при реализации «Старт».
