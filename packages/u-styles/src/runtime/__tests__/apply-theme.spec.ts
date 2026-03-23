import { describe, expect, it } from 'vitest'
import { applyTheme } from '../apply-theme'

describe('applyTheme', () => {
  it('dark 模式写入 theme-mode 和 dark class，light 模式同时移除', () => {
    const target = document.createElement('div')

    applyTheme('dark', { target })
    expect(target.getAttribute('theme-mode')).toBe('dark')
    expect(target.classList.contains('dark')).toBe(true)

    applyTheme('light', { target })
    expect(target.hasAttribute('theme-mode')).toBe(false)
    expect(target.classList.contains('dark')).toBe(false)
  })
})
