export type ThemeMode = 'light' | 'dark'

export interface ApplyThemeOptions {
  target?: HTMLElement
}

export function applyTheme(mode: ThemeMode, options: ApplyThemeOptions = {}) {
  const target = options.target ?? document.documentElement

  if (mode === 'dark') {
    target.setAttribute('theme-mode', 'dark')
    target.classList.add('dark')
    return
  }

  target.removeAttribute('theme-mode')
  target.classList.remove('dark')
}
