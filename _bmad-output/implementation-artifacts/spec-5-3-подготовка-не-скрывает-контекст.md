---
title: '5.3 Подготовка не скрывает контекст'
type: 'bugfix'
created: '2026-12-28'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: 'fee48e7'
context:
  - '_bmad-output/planning-artifacts/sprint-change-proposal-2026-12-28.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Подготовка — это отдельный экран (`CountinScreen`), который полностью сменяет экран джема. В отсчёте музыкант не видит тонику и текущий такт, а при старте песни экран «прыгает». Плюс на паузе не видно, что песня приостановлена.

**Approach:** Убрать отдельный экран подготовки. `JamScreen` рендерится для фаз `countin`/`playing`/`paused`; подготовка — зарезервированное поле над текущей фразой с тремя состояниями (тикает / замерло в ч-б / скрыто). Кнопка «Пауза/Продолжить» и Пробел кликабельны всегда.

## Boundaries & Constraints

**Always:**
- Тоника, текущая и следующая фразы видны весь отсчёт; при старте песни исчезает только поле подготовки, остальное не моргает и не сдвигается (JamScreen монтируется один раз).
- Поле подготовки — в зарезервированной зоне над текущей фразой, его появление/исчезновение не двигает фразы.
- Подпись поля — только `{tempo} BPM` (без тоники и размера).

**Never:**
- Не переводить отсчёт на метроном (пока wall-clock — это 5.2).
- Не менять прогрессию/AD-4, метроном, персистентность.

</frozen-after-approval>

## Code Map

- `src/ui/App.tsx` — рендерить `JamScreen` для `countin`/`playing`/`paused`; убрать `CountinScreen`.
- `src/ui/CountinScreen.tsx` — удалить (поглощается `JamScreen`).
- `src/ui/JamScreen.tsx` — добавить поле подготовки над текущей фразой; перенести `litBars`/`setTimeout`-отсчёт из `CountinScreen`; переработать `togglePause` (см. переходы ниже).
- `src/index.css` — стили поля подготовки (3 состояния) + зарезервированная зона.

## Tasks & Acceptance

**Execution:**
- [ ] `src/ui/App.tsx` -- JamScreen для countin/playing/paused -- убрать отдельный экран подготовки.
- [ ] `src/ui/JamScreen.tsx` -- поле подготовки (countin-strip) над текущей фразой + отсчёт + пауза-машина -- встроить подготовку в основной экран.
- [ ] `src/ui/CountinScreen.tsx` -- удалить -- поглощён JamScreen.
- [ ] `src/index.css` -- стили countin-strip (тикает/замерло ч-б/скрыто) -- три состояния.

**Acceptance Criteria:**
- Given фаза `countin`, when открыт экран, then видны тоника + текущая/следующая фразы + поле подготовки (тикает) над текущей фразой.
- Given идёт игра и нажата «Пауза», when пауза активна, then поле подготовки появляется сразу замершим (ч-б).
- Given пауза и нажато «Продолжить», when идёт отсчёт, then подготовка начинается заново с нуля, затем игра.
- Given идёт подготовка и нажата «Пауза», when пауза активна, then отсчёт замирает.
- Given отсчёт завершён, when стартует игра, then исчезает только поле подготовки (остальное не сдвигается).

## Implementation Notes

## Spec Change Log

## Review Triage Log

- VG-1 (переход отсчёта в playing без теста) — `medium` — реальный gap. Route: patch (вынести advanceCountin + тест).
- VG-2 (пауза/возобновление в отсчёте без теста) — `medium` — реальный gap. Route: patch (вынести переход + тест).
- VG-other (дублирование машины паузы в togglePause и Пробеле) — `low` — реальный code smell. Route: patch (общий helper).
- BH-1 (поле-призрак на каждой паузе) — `false` — появление поля на паузе замороженным ч/б — заложенный интент (frozen block).
- BH-2 (резерв высоты ломается при переносе полос) — `low` — редкий edge (числитель до 16). Route: defer.
- BH-3 (размер исчез из UI) — `false` — frozen intent: подпись только `{tempo} BPM`. Заметка про видимость размера — defer.
- BH-4 (потеряна группировка фраз) — `low` — реальная потеря. Route: patch (разделитель между фразами).
- BH-5 (сброс прогресса на resume) — `false` — frozen intent: отсчёт заново с нуля.
- BH-6 + ECH-2 (мёртвый CSS `.preview-value`/`.preview-label`) — `low` — cleanup. Route: patch (удалить).
- BH-7 (нет aria-valuetext для паузы) — `low` — a11y. Route: patch (добавить).
- BH-8 (wall-clock отсчёт) — `false` — явно вне скоупа 5.3 (это 5.2).
- ECH-1 (переключение клика в отсчёте перезапускает таймер) — `medium` — реальный баг (отсчёт молча растягивается). Route: patch (ref + убрать из deps).

## Design Notes

Машина состояний паузы: `setup → Старт → countin`; `countin → Пауза → paused`; `paused → Продолжить → countin заново`; `countin → досчитало → playing`; `playing → Пауза → paused`; `paused → Продолжить → countin заново → playing`. Отсчёт сбрасывается при каждом входе в `countin`.

## Verification

**Commands:**
- `npx tsc -b` -- expected: без ошибок типов.
- `npm run build` -- expected: сборка успешна.

**Manual checks (if no CLI):**
- `npm run dev`: «Старт» → виден основной экран с полем подготовки над текущей фразой. «Пауза» в отсчёте → поле замирает ч-б. «Продолжить» → отсчёт заново, затем игра.
