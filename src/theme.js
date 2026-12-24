export const THEME_KEY = 'ali-portfolio-theme'

export function getStoredTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

export function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export function getInitialTheme() {
  const current = document.documentElement.dataset.theme
  if (current === 'light' || current === 'dark') return current
  return getStoredTheme() ?? getSystemTheme()
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
}

export function rememberTheme(theme) {
  try {
    window.localStorage.setItem(THEME_KEY, theme)
  } catch {
    // Storage can be unavailable (private mode / blocked); theme still applies for this visit.
  }
}
