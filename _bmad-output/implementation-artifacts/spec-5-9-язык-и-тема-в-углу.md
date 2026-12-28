---
title: '5.9 Язык и тема в нижнем левом углу'
type: 'feature'
created: '2026-12-28'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: 'e185359'
context:
  - '_bmad-output/planning-artifacts/sprint-change-proposal-2026-12-28.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Язык спрятан в настройках, сменить его во время игры нельзя; тема тоже только в настройках.

**Approach:** Вынести язык и тему в компактный блок в нижний левый угол, видимый и на стартовом экране, и в джеме. Язык меняется на лету; тема переключается одной кнопкой.

## Boundaries & Constraints

**Always:**
- Блок в нижнем левом углу, компактный ≈ плашка тоники; виден и на старте, и в джеме.
- **Язык:** показываются все языки, кроме активного (4 кнопки-ссылки без границ, очень мелкие). Клик — переключение (активный исчезает, прежний возвращается). Смена применяется сразу.
- **Тема:** одна кнопка с противоположной темой (активна светлая → `☾`; активна тёмная → `☀`), в ~4 раза крупнее кнопки языка. Клик — переключение.
- Шапки «Язык:»/«Тема:» — переводятся, размер ≈ кнопки языка.
- Цвет — серый (как прошедшие аккорды, `--text-secondary`).

**Never:**
- Не менять i18n-механизм (строки и так через `translate`), персистентность (`language`/`theme` уже в `toPersisted`).
- Не трогать движок/прогрессию/метроном.

</frozen-after-approval>

## Code Map

- `src/ui/LanguageThemeSwitcher.tsx` (новый) — блок языка+темы.
- `src/ui/StartScreen.tsx` — убрать `select` языка и темы из настроек; вставить блок.
- `src/ui/JamScreen.tsx` — вставить блок; сдвинуть «следующую фразу» выше, чтобы не перекрывала угол.
- `src/index.css` — стили блока (позиция, кнопки-ссылки, размеры).
- `src/engine/i18n.ts` — `LANGUAGES`, `language`, `theme`, `theme.dark`/`theme.light` уже есть.

## Tasks & Acceptance

**Execution:**
- [ ] `src/ui/LanguageThemeSwitcher.tsx` -- блок языка+темы -- переключатель.
- [ ] `src/ui/StartScreen.tsx` -- убрать язык/тему из настроек, вставить блок -- вынос в угол.
- [ ] `src/ui/JamScreen.tsx` -- вставить блок + сдвинуть следующую фразу -- доступен в игре.
- [ ] `src/index.css` -- стили блока -- компактный серый блок.

**Acceptance Criteria:**
- Given стартовый экран или джем, when открыт, then в нижнем левом углу виден блок языка (4 кнопки, без активного) и темы (1 кнопка противоположной).
- Given клик по языку, when выбран, then язык меняется сразу (без возврата на старт), выбранный исчезает из списка.
- Given клик по теме, when выбран, then тема переключается (☀/☾).
- Given «следующая фраза», when джем открыт, then она не перекрывает нижний левый угол.

## Implementation Notes

## Spec Change Log

## Review Triage Log

- BH-2 + ECH-3 (перекрытие на стартовом экране) — `medium` — patch (padding-bottom у .start-screen).
- BH-3 (сброс фокуса при смене языка) — `low` — patch (удержать фокус).
- BH-4 + Other-1 (дубль resolveTheme) — `medium` — patch (общий resolveTheme + guard matchMedia).
- BH-5 (иконка/имя темы описывают состояние, не действие) — `low` — patch (aria-label «Switch to …»).
- BH-9 (избыточные title+aria-label) — `low` — patch (убрать лишнее).
- BH-10 (aria-label «Language / Theme» читается как «slash») — `low` — patch.
- ECH-1 (resolveTheme без guard matchMedia) — `medium` — patch (guard).
- BH-1 + VG-1 + ECH-2 (`auto` тема недостижима) — `medium` — defer (продуктовое решение).
- BH-6 (нет индикации активного языка) — `low` — defer (дизайн).
- BH-7 (магические размеры) — `low` — defer.
- BH-8 (мёртвый ключ theme.auto) — `low` — defer (связано с auto).
- VG-2 + VG-3 (компонент-тест) — `medium` — defer (харнес).
- Other-2 (устаревание иконки на auto) — `low` — defer (связано с auto).

## Verification

**Commands:**
- `npx tsc -b` -- expected: без ошибок типов.
- `npm run build` -- expected: сборка успешна.
- `npm test` -- expected: все тесты проходят.

**Manual checks (if no CLI):**
- `npm run dev`: блок в углу на обоих экранах; смена языка на лету; тема переключается; следующая фраза не налезает.
