import { describe, expect, it } from 'vitest'

import { buildThemeCss } from '../css-vars'

function extractCssVarValue(css: string, name: string) {
  const match = css.match(new RegExp(`--u-${name}:\\s*([^;]+);`))
  return match?.[1]?.trim()
}

describe('buildThemeCss color integrity', () => {
  it('keeps fade percentages as decimal alpha values', async () => {
    const css = await buildThemeCss()

    expect(extractCssVarValue(css, 'color-menu-dark-hover')).toBe('rgba(255, 255, 255, 0.04)')
    expect(extractCssVarValue(css, 'dark-color-fill-1')).toBe('rgba(255, 255, 255, 0.04)')
    expect(extractCssVarValue(css, 'dark-color-fill-2')).toBe('rgba(255, 255, 255, 0.08)')
    expect(extractCssVarValue(css, 'dark-color-text-1')).toBe('rgba(255, 255, 255, 0.9)')
    expect(extractCssVarValue(css, 'dark-color-text-2')).toBe('rgba(255, 255, 255, 0.7)')
  })

  it('keeps alpha channel for rgb(color, alpha) expressions', async () => {
    const css = await buildThemeCss()

    expect(extractCssVarValue(css, 'dark-color-success-light-1')).toBe('rgba(0, 180, 42, 0.2)')
    expect(extractCssVarValue(css, 'dark-color-success-light-2')).toBe('rgba(0, 180, 42, 0.35)')
    expect(extractCssVarValue(css, 'dark-color-warning-light-1')).toBe('rgba(255, 125, 0, 0.2)')
    expect(extractCssVarValue(css, 'dark-color-link-light-1')).toBe('rgba(22, 93, 255, 0.2)')
  })

  it('does not emit rgba alpha values greater than 1', async () => {
    const css = await buildThemeCss()
    const badRgba = css.match(/rgba\([^)]*,\s*(?:[2-9]|[1-9][0-9]+)(?:\.\d+)?\)/g)
    expect(badRgba).toBeNull()
  })
})
