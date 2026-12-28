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
