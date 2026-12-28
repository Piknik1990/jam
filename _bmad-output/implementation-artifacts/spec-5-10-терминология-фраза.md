---
title: '5.10 Терминология «фраза»'
type: 'refactor'
created: '2026-12-28'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: 'c67f235'
context:
  - '_bmad-output/planning-artifacts/sprint-change-proposal-2026-12-28.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Термин «квадрат» в коде, i18n и документах заменяется академическим «фраза» (phrase).

**Approach:** Глобальный ренейм «квадрат»→«фраза» в коде (идентификаторы/комментарии), i18n-словаре и живых планировочных документах (PRD, epics, UX). Исторические `spec-*.md`/`epic-*-context.md` не трогаем.

## Boundaries & Constraints

**Always:**
- Код: `barsPerSquare`→`barsPerPhrase`, `perSquare`→`perPhrase`, `squares`→`phrases` (локальные), i18n-ключи `next.square`/`current.square`→`next.phrase`/`current.phrase`, CSS-классы `.jam-square`/`.jam-square-next`→`.jam-phrase`/`.jam-phrase-next`, комментарии «квадрат»→«фраза».
- i18n-переводы: ru «фраза», en «phrase», es «frase musical», de «Satz», zh «乐句» (с корректным согласованием: «СЛЕДУЮЩАЯ ФРАЗА», «Текущая фраза», «один аккорд на всю фразу», «NEXT PHRASE», «SIGUIENTE FRASE MUSICAL», «NÄCHSTER SATZ», «下一个乐句», «每乐句一个和弦», «当前乐句»).
- Документы (PRD Glossary+FR, epics.md, DESIGN.md, EXPERIENCE.md, мок `jam-screen.html`): «квадрат»→«фраза» с учётом русских падежей («квадрата»→«фразы» и т.п.).
- Поведение/логика не меняются — только имена и строки.

**Never:**
- Не трогать `osc.type = 'square'` в `metronome.ts` (это Web Audio API, не термин).
- Не трогать исторические `spec-*.md`, `epic-*-context.md`, `brief.md`, `.memlog.md`.
- Не менять логику/персистентность/движок.

</frozen-after-approval>

## Code Map

- `src/engine/session.ts` — `barsPerSquare`→`barsPerPhrase` (+ комментарии).
- `src/engine/progression.ts` — комментарий «раз в квадрат»→«раз в фразу».
- `src/engine/i18n.ts` — ключи и переводы.
- `src/ui/JamScreen.tsx` — `perSquare`→`perPhrase`, `barsPerSquare` импорт, `t('current.square')`/`t('next.square')`, CSS-классы.
- `src/index.css` — `.jam-square`/`.jam-square-next`.
- Документы: PRD, epics.md, DESIGN.md, EXPERIENCE.md, мок.

## Tasks & Acceptance

**Execution:**
- [ ] `src/engine/*` — идентификаторы и комментарии -- ренейм в движке.
- [ ] `src/engine/i18n.ts` — ключи и переводы -- «фраза»/«phrase»/….
- [ ] `src/ui/JamScreen.tsx` + `src/index.css` — имена и классы -- ренейм в UI.
- [ ] Документы (PRD/epics/DESIGN/EXPERIENCE/мок) — «квадрат»→«фраза» -- ренейм в документах.

**Acceptance Criteria:**
- Given код, when собран, then нет идентификаторов/строк с «square»/«квадрат» (кроме `osc.type='square'`).
- Given интерфейс, when показан, then подписи «Текущая фраза»/«Следующая фраза»/«один аккорд на всю фразу» и переводы en/es/de/zh корректны.
- Given документы, when открыты, then термин «фраза» используется вместо «квадрат».

## Implementation Notes

## Spec Change Log

## Review Triage Log

- BH-1 (de «Satz» — неточный перевод «фразы») — `medium` — defer: это явный выбор пользователя (фидбек №15), но по-немецки музыкальная «фраза» — «Phrase», а «Satz» = «часть/предложение». Вынести на проверку пользователю.
- BH-2 (определение «фразы» в Glossary осталось от «квадрата» — по числителю размера) — `low` — defer: концептуальное несоответствие, требует решения пользователя.
- BH-3 (sprint-status.yaml: ключи done-историй 1-4 ещё «квадрат») — `low` — defer: исторические done-ключи, чёрн без ценности.
- BH-4 (user-feedback.md не переписан) — `false` — это исходник (датированная запись), менять нельзя.
- BH-5 (две идентичные копии мока .working/ и mockups/) — `low` — defer: дубликат, убрать/gitignore.
- BH-6 (нет видимой подписи «Текущая фраза») — `low` — defer: предсуществующее (aria-only).
- BH-7 (регистр next.phrase ALL CAPS vs current.phrase sentence) — `low` — defer: предсуществующее.
- BH-8 (es-переводы разнобой) — `low` — defer: полировка i18n.
- BH-9 (preset.rare.name «Very slow» vs «редко») — `false` — предсуществующее, не связано с ренеймом.
- BH-10 (нет теста на ренейм) — `false` — ренейм проверен компилятором и grep.

## Verification

**Commands:**
- `npx tsc -b` -- expected: без ошибок типов.
- `npm run build` -- expected: сборка успешна.
- `npm test` -- expected: все тесты проходят.
- `grep -rn "square\|квадрат" src/ _bmad-output/planning-artifacts/` -- expected: только `osc.type='square'` и sprint-change-proposal (исторические записи).
