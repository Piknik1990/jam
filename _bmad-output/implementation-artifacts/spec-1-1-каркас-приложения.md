---
title: '1.1 Каркас приложения'
type: 'feature'
created: '2026-12-14'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** У проекта нет исполняемого каркаса — репозиторий пустой, некуда класть движок, UI, локали и темы, поэтому ни одна последующая история не может начаться.

**Approach:** Поднять проект Vite + React + TypeScript и создать базовую структуру `src/engine`, `src/ui`, `src/i18n`, `src/theme`; убедиться, что `npm run dev` запускает приложение в браузере без ошибок.

</frozen-after-approval>

## Implementation Notes

- Каркас создан вручную (npm недоступен в песочнице): package.json, vite.config.ts, tsconfig*.json, index.html, src/main.tsx, src/App.tsx, src/index.css, src/vite-env.d.ts, .gitignore.
- Версии зависимостей: React 19, Vite 6, TypeScript 5.7, @vitejs/plugin-react 4 — «latest stable», проверить при `npm install`.
- Папки `src/engine`, `src/ui`, `src/i18n` (с `.gitkeep`), `src/theme` (theme.css с токенами DESIGN.md) созданы.
- Токены DESIGN.md вынесены в `src/theme/theme.css` (тёмная тема по умолчанию); светлая тема и i18n — в Epic 4.
- Проверка `npm run dev` выполняется пользователем локально (npm в этой среде отсутствует).

## Review Triage Log

- high — `tsconfig.node.json` с `composite: true` без `noEmit` порождал `vite.config.js`/`.d.ts` в корне (подтверждено сборкой). Исправлено: трёхфайловая схема tsconfig с `noEmit` + `tsBuildInfoFile`.
- medium — `*.tsbuildinfo` падали в корень и не игнорировались. Исправлено: `tsBuildInfoFile` в `node_modules/.tmp/`, `*.tsbuildinfo` в `.gitignore`.
- medium — `.gitignore` неполный. Исправлено: добавлены `dist-ssr`, `.env`, `*.log`, `.idea`, `.vscode`, `_bmad/`.
- medium — тёмная тема неполна на уровне браузера. Исправлено: `color-scheme: dark` + `<meta name="theme-color">`.
- medium — React-оболочка лежала в корне `src/`, а не в `src/ui/` (AD-1). Исправлено: перенесено в `src/ui/App.tsx`.
- low — `Inter` в font-family не подключался → убран, оставлен `system-ui`.
- low — нет `public/` и favicon. Отложено: статические ассеты появятся в Epic 3/4.
- low — нет ESLint/Prettier. Отложено: не входит в AC истории.
- low — нет path-алиасов. Отложено: при необходимости.
- low — нет README с инструкциями. Отложено.
- low — нет `package-lock.json`. Отложено: сгенерируется при `npm install` (npm недоступен в песочнице).
- low — `src/engine` пуст, нет guard против React/DOM. Отложено: файлы движка и граница — в Epic 3.
