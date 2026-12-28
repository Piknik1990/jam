/** UI-строки через i18n-словарь (AD-6). Нотация аккордов НЕ локализуется. */

export type Language = 'en' | 'ru' | 'es' | 'de' | 'zh'

export const LANGUAGES: readonly Language[] = ['en', 'ru', 'es', 'de', 'zh']

type Entry = Record<Language, string>

const dictionary: Record<string, Entry> = {
  mode: { en: 'Mode', ru: 'Режим', es: 'Modo', de: 'Modus', zh: '模式' },
  'mode.random': { en: 'Random', ru: 'Рендом', es: 'Aleatorio', de: 'Zufällig', zh: '随机' },
  'mode.manual': { en: 'Manual', ru: 'Настройка', es: 'Manual', de: 'Manuell', zh: '手动' },
  tempo: { en: 'Tempo (BPM)', ru: 'Темп (BPM)', es: 'Tempo (BPM)', de: 'Tempo (BPM)', zh: '速度 (BPM)' },
  tonic: { en: 'Tonic', ru: 'Тоника', es: 'Tónica', de: 'Tonika', zh: '主音' },
  size: { en: 'Time signature', ru: 'Размер', es: 'Compás', de: 'Taktart', zh: '拍号' },
  'size.numerator': { en: 'Time signature numerator', ru: 'Числитель размера', es: 'Numerador del compás', de: 'Taktart-Zähler', zh: '拍号分子' },
  'size.denominator': { en: 'Time signature denominator', ru: 'Знаменатель размера', es: 'Denominador del compás', de: 'Taktart-Nenner', zh: '拍号分母' },
  rhythm: { en: 'Harmonic rhythm', ru: 'Гармонический ритм', es: 'Ritmo armónico', de: 'Harmonischer Rhythmus', zh: '和声节奏' },
  'preset.rare.name': { en: 'Very slow', ru: 'Очень медленный', es: 'Muy lento', de: 'Sehr langsam', zh: '非常慢' },
  'preset.rare.desc': { en: 'one chord per square', ru: 'один аккорд на весь квадрат', es: 'un acorde por cuadrado', de: 'ein Akkord pro Quadrat', zh: '每方形一个和弦' },
  'preset.normal.name': { en: 'Moderate', ru: 'Умеренный', es: 'Moderado', de: 'Mäßig', zh: '中等' },
  'preset.normal.desc': { en: 'one chord per bar', ru: 'один аккорд на такт', es: 'un acorde por compás', de: 'ein Akkord pro Takt', zh: '每小节一个和弦' },
  'preset.fast.name': { en: 'Fast', ru: 'Быстрый', es: 'Rápido', de: 'Schnell', zh: '快' },
  'preset.fast.desc': { en: 'several changes per bar', ru: 'несколько смен в такте', es: 'varios cambios por compás', de: 'mehrere Wechsel pro Takt', zh: '每小节多次变化' },
  'preset.combo.name': { en: 'Irregular (random)', ru: 'Нерегулярный (случайный)', es: 'Irregular (aleatorio)', de: 'Unregelmäßig (zufällig)', zh: '不规则（随机）' },
  'preset.combo.desc': { en: 'chaotic', ru: 'хаотично', es: 'caótico', de: 'chaotisch', zh: '混乱' },
  modulation: { en: 'Modulation (tonic changes ~every 5 min)', ru: 'Модуляция (смена тоники ~каждые 5 минут)', es: 'Modulación (la tónica cambia ~cada 5 min)', de: 'Modulation (Tonika wechselt ~alle 5 min)', zh: '转调（每约5分钟换主音）' },
  start: { en: 'Start', ru: 'Старт', es: 'Empezar', de: 'Start', zh: '开始' },
  language: { en: 'Language', ru: 'Язык', es: 'Idioma', de: 'Sprache', zh: '语言' },
  theme: { en: 'Theme', ru: 'Тема', es: 'Tema', de: 'Design', zh: '主题' },
  'theme.dark': { en: 'Dark', ru: 'Тёмная', es: 'Oscuro', de: 'Dunkel', zh: '深色' },
  'theme.light': { en: 'Light', ru: 'Светлая', es: 'Claro', de: 'Hell', zh: '浅色' },
  'theme.auto': { en: 'Auto', ru: 'Авто', es: 'Auto', de: 'Auto', zh: '自动' },
  'theme.switch.dark': { en: 'Switch to dark theme', ru: 'Переключиться на тёмную тему', es: 'Cambiar a tema oscuro', de: 'Zu dunklem Design wechseln', zh: '切换到深色主题' },
  'theme.switch.light': { en: 'Switch to light theme', ru: 'Переключиться на светлую тему', es: 'Cambiar a tema claro', de: 'Zu hellem Design wechseln', zh: '切换到浅色主题' },
  'lang.theme': { en: 'Language and theme', ru: 'Язык и тема', es: 'Idioma y tema', de: 'Sprache und Design', zh: '语言和主题' },
  major: { en: 'Major', ru: 'Мажор', es: 'Mayor', de: 'Dur', zh: '大调' },
  minor: { en: 'Minor', ru: 'Минор', es: 'Menor', de: 'Moll', zh: '小调' },
  advanced: { en: 'Advanced', ru: 'Дополнительно', es: 'Avanzado', de: 'Erweitert', zh: '高级' },
  'tonic.preview': { en: 'Preview', ru: 'Предпросмотр', es: 'Vista previa', de: 'Vorschau', zh: '预览' },
  'tonic.mode': { en: 'Major/minor', ru: 'Мажор/минор', es: 'Mayor/menor', de: 'Dur/Moll', zh: '大调/小调' },
  'tonic.sound': { en: 'Pitch', ru: 'Звук', es: 'Sonido', de: 'Ton', zh: '音高' },
  'tempo.minus': { en: 'Decrease tempo by 1 BPM', ru: 'Уменьшить темп на 1 BPM', es: 'Reducir tempo en 1 BPM', de: 'Tempo um 1 BPM senken', zh: '速度 −1 BPM' },
  'tempo.plus': { en: 'Increase tempo by 1 BPM', ru: 'Увеличить темп на 1 BPM', es: 'Aumentar tempo en 1 BPM', de: 'Tempo um 1 BPM erhöhen', zh: '速度 +1 BPM' },
  'tempo.slider': { en: 'Tempo slider', ru: 'Слайдер темпа', es: 'Deslizador de tempo', de: 'Tempo-Regler', zh: '速度滑块' },
  countin: { en: 'Count-in', ru: 'Подготовка', es: 'Preparación', de: 'Einzählung', zh: '预备' },
  'tonic.badge': { en: 'TONIC', ru: 'ТОНИКА', es: 'TÓNICA', de: 'TONIKA', zh: '主音' },
  'new.tonic': { en: 'NEW TONIC', ru: 'НОВАЯ ТОНИКА', es: 'NUEVA TÓNICA', de: 'NEUE TONIKA', zh: '新主音' },
  'next.square': { en: 'NEXT SQUARE', ru: 'СЛЕДУЮЩИЙ КВАДРАТ', es: 'SIGUIENTE CUADRADO', de: 'NÄCHSTES QUADRAT', zh: '下一个方形' },
  pause: { en: 'Pause', ru: 'Пауза', es: 'Pausa', de: 'Pause', zh: '暂停' },
  resume: { en: 'Resume', ru: 'Продолжить', es: 'Reanudar', de: 'Fortsetzen', zh: '继续' },
  'sound.on': { en: 'Turn metronome sound off', ru: 'Выключить звук метронома', es: 'Apagar sonido del metrónomo', de: 'Metronomton aus', zh: '关闭节拍器声音' },
  'sound.off': { en: 'Turn metronome sound on', ru: 'Включить звук метронома', es: 'Encender sonido del metrónomo', de: 'Metronomton an', zh: '打开节拍器声音' },
  'flats.toggle': { en: 'Toggle sharps/flats notation', ru: 'Переключить запись диезов/бемолей', es: 'Alternar sostenidos/bemoles', de: 'Kreuz/B-Notation umschalten', zh: '切换升号/降号记法' },
  'flats.sharps': { en: '♯ Sharps', ru: '♯ Диезы', es: '♯ Sostenidos', de: '♯ Kreuze', zh: '♯ 升号' },
  'flats.flats': { en: '♭ Flats', ru: '♭ Бемоли', es: '♭ Bemoles', de: '♭ Bes', zh: '♭ 降号' },
  beats: { en: 'beats', ru: 'доли', es: 'tiempos', de: 'Schläge', zh: '拍' },
  'current.square': { en: 'Current square', ru: 'Текущий квадрат', es: 'Cuadrado actual', de: 'Aktuelles Quadrat', zh: '当前方形' },
}

export function translate(key: string, lang: Language): string {
  return dictionary[key]?.[lang] ?? dictionary[key]?.en ?? key
}

export function detectLanguage(): Language {
  const nav = typeof navigator !== 'undefined' ? navigator : undefined
  const codes: readonly string[] = nav?.languages?.length
    ? nav.languages
    : [nav?.language || 'en']
  for (const code of codes) {
    const base = code.split('-')[0].toLowerCase()
    if ((LANGUAGES as readonly string[]).includes(base)) return base as Language
  }
  return 'en'
}
