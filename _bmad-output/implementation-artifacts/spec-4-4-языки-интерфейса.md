---
title: '4.4 Языки интерфейса'
type: 'feature'
created: '2026-12-21'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Интерфейс жёстко на русском; нет выбора языка.

**Approach:** Все UI-строки через i18n-словарь (AD-6); язык по умолчанию — язык браузера, с ручным выбором (en/ru/es/de/zh). Нотация аккордов (Am, Bbm) не локализуется.

</frozen-after-approval>

## Implementation Notes

- `engine/i18n.ts`: `Language`, `LANGUAGES`, словарь, `translate`, `detectLanguage` (navigator.languages).
- `engine/session.ts`: `language` в настройках, default = `detectLanguage()`, персистентность + валидация.
- UI: все строки через `translate`; `App` синхронизирует `document.documentElement.lang`.

## Review Triage Log

- low — `index.html lang` не синхронизирован. Исправлено: useEffect в App.
- low — `LANGUAGE_NAMES` хардкод. Отложено: нативные имена — стандарт.
- low — `detectLanguage` игнорировал `navigator.languages`. Исправлено.
- low — `translate` молча возвращает ключ. Отложено.
- low — unchecked `as Language`. Отложено: select только из `LANGUAGES`.
- low — `BPM`/`·` хардкод. Отложено: универсальная единица/пунктуация.
- low — тайтл «Jam» хардкод. Отложено: бренд.
- low — `detectLanguage` один раз. Отложено: SPA.
- low — динамические ключи пресетов. Отложено: конвенция.
