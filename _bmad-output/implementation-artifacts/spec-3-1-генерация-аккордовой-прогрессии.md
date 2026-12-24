---
title: '3.1 Генерация аккордовой прогрессии'
type: 'feature'
created: '2026-12-18'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Прогрессия — циклическая заглушка; нет случайного блуждания по диатонике тональности.

**Approach:** Заменить заглушку на чистый генератор `generatePlan(тоника, размер, пресет, seed)` — случайное равномерное блуждание по диатоническим трезвучиям (без уменьшённых), повтор текущего допустим.

</frozen-after-approval>

## Implementation Notes

- `engine/progression.ts`: `generatePlan(тоника, размер, пресет, seed)` — seeded mulberry32 PRNG, равномерное блуждание по диатонике без уменьшённых; `beatsPerChord` (rare/normal/fast).
- `engine/session.ts`: `seed` в настройках, `randomSeed()`.
- `ui/JamScreen.tsx`: план через `generatePlan(..., 'normal', seed)` с `useMemo`; пресет UI — Story 3.2.

## Review Triage Log

- low — знаменатель размера игнорируется (4/4 и 4/8 дают один план). Отклонено: план зависит от числа долей (числитель); знаменатель влияет на длительность (`barDurationMs`), не на план.
- low — `beatsPerChord` «rare» = bpb² вырожден при крайних числителях. Отложено: корректно («раз в квадрат»); добавил пояснение.
- low — «rare»/«fast» мёртвый код (JamScreen hardcodes «normal»). Отложено: Story 3.2 добавит UI пресетов.
- low — нет тестов. Отложено.
- low — `generatePlan` пересчитывался на каждом рендере. Исправлено: `useMemo`.
- low — нет guard на пустой пул. Отложено: пул всегда 6 аккордов (недостижимо).
- low — устаревшая ссылка `samplePlan` в spec-2-3. Отложено: исторический документ.
- low — `beatsPerBar`/`barsPerSquare` дублируются. Отложено: равны по определению.
- low — косметика (`a |= 0`, `pool[0]`). Отложено: безвредно.
