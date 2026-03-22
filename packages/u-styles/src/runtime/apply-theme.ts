export type ThemeMode = 'light' | 'dark'

export interface ApplyThemeOptions {
  target?: HTMLElement
}

export function applyTheme(mode: ThemeMode, options: ApplyThemeOptions = {}) {
  const target = options.target ?? document.documentElement

  if (mode === 'dark') {
    target.setAttribute('theme-mode', 'dark')
    return
  }

  target.removeAttribute('theme-mode')
}

