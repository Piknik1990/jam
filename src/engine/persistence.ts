/** Персистентность — только через localStorage-адаптер (AD-5); без сетевых запросов. */

const SETTINGS_KEY = 'jam.settings'

export function loadSettings<T>(): T | null {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

export function saveSettings<T>(settings: T): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  } catch {
    // ignore (private mode, quota exceeded, etc.)
  }
}
