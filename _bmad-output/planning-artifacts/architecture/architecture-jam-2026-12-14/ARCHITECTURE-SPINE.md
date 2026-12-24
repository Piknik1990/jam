---
name: Jam
type: architecture-spine
purpose: build-substrate
altitude: feature
paradigm: layered-spa-pure-engine
scope: Jam целиком — UI + музыкальный движок (прогрессия, тайминг, модуляция)
status: final
created: 2026-12-14
updated: 2026-12-14
binds: [FR-1..FR-22]
sources: [brief-jam-2026-12-13, prd-jam-2026-12-14, ux-jam-2026-12-14]
companions: [DESIGN.md, EXPERIENCE.md]
---

# Architecture Spine — Jam

## Design Paradigm

**Layered SPA: чистый движок + тонкая оболочка.** Вся музыка и тайминг живут в framework-независимом слое `engine/` (чистый TypeScript, без DOM/React-импортов); React — это тонкая проекция состояния движка на экран. UI никогда не вычисляет музыкальную логику, движок никогда не рисует.

- `engine/` — чистая логика: прогрессия/аккорды, модуляция, тайминг (Web Audio clock), состояние сессии.
- `ui/` — React-оболочка: компоненты тактов/тоники/настроек, рендер состояния движка.
- `i18n/` — словари локалей (ключ → строка).
- `theme/` — CSS-переменные (токены из `DESIGN.md`).

## Invariants & Rules

```mermaid
graph TD
    UI["ui/ (React)"] -->|читает состояние, шлёт намерения| ENG["engine/ (чистый TS)"]
    ENG --> CLOCK["clock (Web Audio)"]
    ENG --> STORE["persistence (localStorage adapter)"]
    UI --> I18N["i18n/"]
    UI --> THEME["theme/ (CSS vars)"]
```

### AD-1 — Чистый движок, тонкая оболочка

- **Binds:** all
- **Prevents:** музыкальная логика, протёкшая в UI (дублирование, невозможность тестировать, рассинхрон).
- **Rule:** `engine/` не импортирует React/DOM; `ui/` только читает состояние движка и шлёт намерения, не вычисляя музыку. `[ADOPTED]`

### AD-2 — Единый источник истины: состояние движка

- **Binds:** all
- **Prevents:** два владельца текущего такта/темпа/тоники (UI-копия и движок расходятся).
- **Rule:** движок держит авторитетное состояние сессии (темп, тоника, размер, текущий такт/доля, план аккордов, статус модуляции); UI — проекция, ничего своего не хранит. Решение о моменте модуляции принимает `session` (по счётчику тактов от `clock`); `progression` только пересчитывает план по запросу.

### AD-3 — Один тактовый источник времени (Web Audio)

- **Binds:** FR-12…FR-15 (метроном, пульс, пауза)
- **Prevents:** дрейф темпа от `setTimeout`/`requestAnimationFrame` как источника долей.
- **Rule:** все доли отсчитываются от одного `AudioContext`-часового механизма (lookahead-планировщик для клика); `requestAnimationFrame` используется только для визуальной синхронизации с уже посчитанным временем доли.

### AD-4 — Прогрессия и тональность — чистые функции; диезы/бемоли — только орфография

- **Binds:** FR-9…FR-13, FR-19, FR-10
- **Prevents:** аккорды вне тональности; две параллельные «словарные» системы аккордов (диезы vs бемоли).
- **Rule:** план аккордов = чистая функция `(тоника, размер, пресет частоты, seed)`; следующий аккорд — случайный равномерный выбор из диатонических трезвучий тональности (уменьшённые — опция, по умолчанию выключена), повтор допустим; модуляция = новая тоника → пересчёт. Хранить высоту канонически (pitch class 0–11 + лад); диез/бемоль — только рендер-преобразование по настройке отображения.

### AD-5 — Персистентность — только localStorage через один адаптер

- **Binds:** FR-21
- **Prevents:** «расползание» на бэкенд/сетевые вызовы.
- **Rule:** вся персистентность идёт через единственный адаптер `engine/persistence` (localStorage); в приложении нет сетевых запросов. `[ADOPTED]`

### AD-6 — Строки UI — только через словарь i18n

- **Binds:** FR-22
- **Prevents:** захардкоженные строки, расхождение локалей.
- **Rule:** каждая строка интерфейса — ключ словаря `i18n/`; нотация аккордов (`Am`, `Bbm`) не локализуется.

## Consistency Conventions

| Concern | Convention |
| --- | --- |
| Naming (files, components, states) | компоненты `ui/` — PascalCase; модули `engine/` — kebab-case; состояния джема — `setup`, `countin`, `playing`, `paused` |
| Data & formats (аккорды, такты, доли) | аккорд = `{ root: 0–11, quality }` (root 0 = C, полутонами по хроматике); план = `Bar[]` где `Bar = { beats: Chord[] }`; доля = минимальная единица (числитель размера) |
| State & cross-cutting | настройки (settings) отделены от runtime-состояния (transport); мутация состояния — только через функции движка, не напрямую |

## Stack

> SEED — версии «latest stable», проверить при установке. `[ASSUMPTION: веб-проверка версий на момент авторства недоступна]`

| Name | Version |
| --- | --- |
| TypeScript | latest stable (5.x) |
| React | latest stable (19.x) |
| Vite | latest stable |
| @vitejs/plugin-react | latest stable |
| Web Audio API | native (браузер) |
| i18next + react-i18next | latest stable |
| CSS custom properties | native |

**Deployment:** reg.ru shared hosting (тариф «Хост-0»). Деплой — загрузка собранной `dist/` в корень сайта по FTP/SFTP; SSL через Let's Encrypt. Серверного рантайма нет (статическая SPA) — PHP/БД/CP тарифа не используются.

## Structural Seed

```text
jam/
  index.html
  src/
    engine/          # чистый TS: музыка + тайминг + состояние
      progression.ts # AD-4: план аккордов
      spelling.ts    # AD-4: диезы/бемоли (pitch class → 'A#m' / 'Bbm')
      clock.ts       # AD-3: Web Audio lookahead-планировщик
      session.ts     # AD-2: авторитетное состояние сессии
      persistence.ts # AD-5: localStorage-адаптер
    ui/              # React-оболочка (AD-1)
      components/    # bar, beat-cell, tonic-badge, settings-panel, …
    i18n/            # AD-6: локали (ru, en, es, de, zh, …)
    theme/           # CSS-переменные (токены DESIGN.md)
```

## Capability → Architecture Map

| Capability / Area | Lives in | Governed by |
| --- | --- | --- |
| Запуск и настройка (FR-1…FR-4) | `ui/components/settings-panel`, `engine/session` | AD-1, AD-2 |
| Отображение джема (FR-5…FR-10) | `ui/components/` (bar, tonic-badge), `engine/session` | AD-1, AD-2, AD-4 |
| Аккордовая прогрессия (FR-11…FR-13) | `engine/progression` | AD-4 |
| Метроном (FR-14, FR-15) | `engine/clock` | AD-3 |
| Воспроизведение (FR-16, FR-17) | `engine/session` (transport) | AD-2, AD-3 |
| Модуляция (FR-18…FR-20) | `engine/progression` | AD-4 |
| Память сессии (FR-21) | `engine/persistence` | AD-5 |
| Локализация (FR-22) | `i18n/` | AD-6 |

## Deferred

- **Границы «произвольного» размера** — при реализации парсера размера.
- **Точный список локалей** — словари добавляются по мере появления.
