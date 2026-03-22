import { describe, expect, it } from 'vitest'
import { applyTheme } from '../apply-theme'

describe('applyTheme', () => {
  it('dark 模式写入 theme-mode，light 模式移除 theme-mode', () => {
    const target = document.createElement('div')

    applyTheme('dark', { target })
    expect(target.getAttribute('theme-mode')).toBe('dark')

    applyTheme('light', { target })
    expect(target.hasAttribute('theme-mode')).toBe(false)
  })
})
