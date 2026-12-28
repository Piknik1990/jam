import { useEffect, useRef } from 'react'
import { useSession } from './useSession'
import { LANGUAGES, translate, type Language } from '../engine/i18n'
import type { Theme } from '../engine/session'
import { resolveTheme } from '../engine/theme'

/** Нативные самоназвания языков для кнопок-ссылок в углу. */
const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  ru: 'Русский',
  es: 'Español',
  de: 'Deutsch',
  zh: '中文',
}

/** Компактный блок языка+темы в нижнем левом углу (5.9). Виден на старте и в джеме. */
export default function LanguageThemeSwitcher() {
  const { settings, setSettings } = useSession()
  const t = (key: string) => translate(key, settings.language)
  const others = LANGUAGES.filter((l) => l !== settings.language)
  const resolved = resolveTheme(settings.theme)
  const nextTheme: Theme = resolved === 'light' ? 'dark' : 'light'
  const themeActionLabel = nextTheme === 'dark' ? t('theme.switch.dark') : t('theme.switch.light')

  // После клика по языку активная кнопка удаляется из DOM — удерживаем фокус в группе.
  const langsRef = useRef<HTMLDivElement>(null)
  const pendingFocusRef = useRef(false)
  const handleLanguageClick = (l: Language) => {
    pendingFocusRef.current = true
    setSettings({ language: l })
  }
  useEffect(() => {
    if (!pendingFocusRef.current) return
    pendingFocusRef.current = false
    langsRef.current?.querySelector<HTMLButtonElement>('.lang-link')?.focus()
  }, [settings.language])

  return (
    <aside className="lang-theme" aria-label={t('lang.theme')}>
      <div className="lang-theme-row">
        <span className="lang-theme-heading">{t('language')}:</span>
        <div className="lang-theme-langs" ref={langsRef}>
          {others.map((l) => (
            <button
              key={l}
              type="button"
              className="lang-link"
              lang={l}
              onClick={() => handleLanguageClick(l)}
            >
              {LANGUAGE_NAMES[l]}
            </button>
          ))}
        </div>
      </div>
      <div className="lang-theme-row">
        <span className="lang-theme-heading">{t('theme')}:</span>
        <button
          type="button"
          className="theme-toggle"
          title={themeActionLabel}
          aria-label={themeActionLabel}
          onClick={() => setSettings({ theme: nextTheme })}
        >
          {resolved === 'light' ? '☾' : '☀'}
        </button>
      </div>
    </aside>
  )
}
