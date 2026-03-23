import { describe, expect, it } from 'vitest'
import { buildThemeCss } from '../css-vars'

describe('buildThemeCss', () => {
  it('生成 primitives + light/dark + legacy alias', () => {
    const css = buildThemeCss()

    expect(css).toContain(':root {')
    expect(css).toContain('html[theme-mode="dark"], html.dark {')

    // primitives (light)
    expect(css).toContain('--red-1: 255, 236, 232;')
    expect(css).toContain('--u-blue-5: 64, 128, 255;')
    expect(css).toContain('--u-radius-md: 8px;')
    expect(css).toContain('--u-shadow-lg: 0 6px 16px 0')

    // primitives (dark) - ensure we are not reusing light palettes
    expect(css).toContain('--gray-1: 23, 23, 26;')

    // semantic theme vars
    expect(css).toContain('--u-text-primary:')
    expect(css).toContain('--u-surface-page:')

    // legacy alias
    expect(css).toContain('--u-text-color-primary: var(--u-text-primary);')

    // safety: do not generate self-referential aliases
    expect(css).not.toContain('--u-shadow-sm: var(--u-shadow-sm);')
    expect(css).not.toContain('--u-shadow-lg: var(--u-shadow-lg);')
  })
})
