import { describe, expect, it } from 'vitest'
import { applyTheme } from '../apply-theme'

describe('applyTheme', () => {
  it('dark 模式同时写入 theme-mode 和 dark class', () => {
    const target = document.createElement('html')

    applyTheme('dark', { target })

    expect(target.getAttribute('theme-mode')).toBe('dark')
    expect(target.classList.contains('dark')).toBe(true)
  })

  it('light 模式移除 theme-mode 和 dark class', () => {
    const target = document.createElement('html')
    target.setAttribute('theme-mode', 'dark')
    target.classList.add('dark')

    applyTheme('light', { target })

    expect(target.hasAttribute('theme-mode')).toBe(false)
    expect(target.classList.contains('dark')).toBe(false)
  })
})
