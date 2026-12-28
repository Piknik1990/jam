import type { Theme } from './session'

export type ResolvedTheme = 'dark' | 'light'

/** Разрешает тему в конкретную 'dark' | 'light'; 'auto' → системная настройка.
 *  Единый источник для App (применение data-theme) и LanguageThemeSwitcher (кнопка противоположной темы). */
export function resolveTheme(theme: Theme): ResolvedTheme {
  if (theme === 'auto') {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
    }
    return 'dark'
  }
  return theme
}
