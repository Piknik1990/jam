# Deferred Work

- source_spec: none
  summary: Улучшить восприятие темпа в отображении подготовки/метронома — барабанщику сложно считать темп по текущим прямоугольникам.
  evidence: Фидбек пользователя после Story 1.4; вернуться в Epic 3 (Story 3.3 «Метроном — визуальный пульс и звук»).

- source_spec: _bmad-output/implementation-artifacts/spec-5-1-прогрессия-начинается-с-тоники.md
  summary: Сбрасывать segmentStartBar (и lastModulatedBar) в 0 при старте нового джема.
  evidence: Латентно (BH-4/ECH-1): сейчас нет маршрута из игры в setup без перезагрузки, поэтому недостижимо; актуально при появлении возврата в настройки.

- source_spec: _bmad-output/implementation-artifacts/spec-5-1-прогрессия-начинается-с-тоники.md
  summary: Сделать превью «следующей фразы» modulation-aware.
  evidence: Предсуществующее (spec-4-2 уже откладывал «предпросмотр не modulation-aware»); 5.1 усугубил сменой seed на границе (BH-5).

- source_spec: _bmad-output/implementation-artifacts/spec-5-3-подготовка-не-скрывает-контекст.md
  summary: Поле подготовки не помещается в одну строку при больших размерах (числитель до 16 → до 32 тактов).
  evidence: `.countin-zone { min-height: 88px }` предполагает один ряд; `.countin-bars { flex-wrap: wrap }` переносит полосы при больших размерах (BH-2).

- source_spec: _bmad-output/implementation-artifacts/spec-5-3-подготовка-не-скрывает-контекст.md
  summary: Размер (тактовый размер) не показан в экране джема/отсчёте после удаления из подписи.
  evidence: Подпись по интенту — только BPM; размер виден только на стартовом экране. Стоит подумать, показывать ли размер в джеме (BH-3).

- source_spec: _bmad-output/implementation-artifacts/spec-5-2-бит-пульс-и-клик-в-подготовке.md
  summary: Число точек отсчёта растёт квадратично (2·n²: 16/16 → 512) — нужен верхний предел/компактный рендер.
  evidence: leadInBeats = 2·perSquare·bpb, оба = числитель; для больших размеров поле подготовки расползается (BH-1).

- source_spec: _bmad-output/implementation-artifacts/spec-5-2-бит-пульс-и-клик-в-подготовке.md
  summary: Добавить компонент-тест JamScreen (отсчёт→игра, пауза в отсчёте) — нужен @testing-library/react + jsdom.
  evidence: Репозиторий без компонент-тест-харнеса; чистая логика покрыта, React-проводка — нет (VG-2).

- source_spec: _bmad-output/implementation-artifacts/spec-5-2-бит-пульс-и-клик-в-подготовке.md
  summary: Сбрасывать songStartBeat (и segmentStartBar/lastModulatedBar) при старте нового джема.
  evidence: Латентно: нет пути из игры в setup без перезагрузки (BH-4).

- source_spec: _bmad-output/implementation-artifacts/spec-5-4-предпросмотр-следующей-фразы-точки.md
  summary: Вынести общий компонент <BeatDots count/> (разметка точек дублируется в отсчёте, текущей и следующей фразах).
  evidence: Ревью 5.4: три одинаковых блока точек с разными отступами.

- source_spec: _bmad-output/implementation-artifacts/spec-5-5-настройки-слайдер-и-селектор-тоники.md
  summary: Заменить toggle-button семантику (aria-pressed) на radiogroup/role=radio + roving focus для групп «лад» и «звук».
  evidence: Ревью 5.5 (BH-6): взаимоисключающие группы лучше передаются ролью radio (a11y).

- source_spec: _bmad-output/implementation-artifacts/spec-5-6-инструкция-анимация.md
  summary: Вынести общий NoteGlyph/хелпер анимации — сейчас дублируется в Band.tsx и SoloGuitarist.tsx.
  evidence: Ревью 5.6 (BH-5).

- source_spec: _bmad-output/implementation-artifacts/spec-5-7-перенос-названий-аккордов.md
  summary: Превью следующей фразы (`jam-bar-next`) страдает тем же overflow при «быстром» пресете — нужен тот же фикс (max-content/nowrap/зазор).
  evidence: Ревью 5.7: фикс был только для текущей фразы; превью осталось без обработки.

- source_spec: _bmad-output/implementation-artifacts/spec-5-9-язык-и-тема-в-углу.md
  summary: Решить судьбу темы `auto`: сейчас после первого клика она недостижима (бинарный переключатель), хотя движок держит её по умолчанию.
  evidence: Ревью 5.9 (BH-1/VG-1/ECH-2): spec 4-5 задаёт «по умолчанию авто + ручной выбор тёмная/светлая». Нужно либо вернуть auto (цикл dark→light→auto), либо явно отказаться от неё.

- source_spec: _bmad-output/implementation-artifacts/spec-5-9-язык-и-тема-в-углу.md
  summary: Показывать активный язык (сейчас активный просто убран из списка, и пользователь не видит текущий).
  evidence: Ревью 5.9 (BH-6): нет aria-current/индикации активного языка.

- source_spec: _bmad-output/implementation-artifacts/spec-5-10-терминология-фраза.md
  summary: Проверить немецкий перевод «фразы»: сейчас «Satz» (из фидбека №15), но музыкальная фраза по-немецки — «Phrase» («Satz» = часть/предложение).
  evidence: Ревью 5.10 (BH-1): ошибка перенесена из user-feedback.md дословно.

- source_spec: _bmad-output/implementation-artifacts/spec-5-10-терминология-фраза.md
  summary: Пересмотреть определение «фразы» в Glossary PRD — сейчас это старое определение «квадрата» (по числителю размера), а музыкальная фраза так не задаётся.
  evidence: Ревью 5.10 (BH-2).
