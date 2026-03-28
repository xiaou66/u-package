import { describe, expect, it } from 'vitest'

import { evaluateTokenValue } from '../evaluate'

describe('evaluateTokenValue', () => {
  const tokens = {
    'blue-6': '#165dff',
    'blue-1': 'color-palette(var(--u-blue-6), 1)',
    'blue-10': 'color-palette-dark(var(--u-blue-6), 10)',
    'z-index-popup-base': '1000',
  }

  it('resolves css and less references into constants', () => {
    expect(evaluateTokenValue('var(--u-blue-6)', { tokens })).toBe('#165dff')
    expect(evaluateTokenValue('@blue-6', { tokens })).toBe('#165dff')
    expect(evaluateTokenValue("var(~'@{blue-6}')", { tokens })).toBe('#165dff')
  })

  it('evaluates color palette and color opacity helpers', () => {
    expect(evaluateTokenValue('color-palette(var(--u-blue-6), 1)', { tokens })).toBe('#e8f3ff')
    expect(evaluateTokenValue('color-palette-dark(var(--u-blue-6), 10)', { tokens })).toBe('#eaf4ff')
    expect(evaluateTokenValue('rgb(var(--u-blue-6), 0.2)', { tokens })).toBe('rgba(22, 93, 255, 0.2)')
    expect(evaluateTokenValue('fade(#fff, 4%)', { tokens })).toBe('rgba(255, 255, 255, 0.04)')
  })

  it('evaluates conditional expressions', () => {
    expect(evaluateTokenValue('if(1 = 1, var(--u-blue-6), #000000)', { tokens })).toBe('#165dff')
    expect(evaluateTokenValue('if(1 = 0, #111111, #222222)', { tokens })).toBe('#222222')
  })

  it('throws when a reference cannot be resolved', () => {
    expect(() => evaluateTokenValue('var(--u-missing-token)', { tokens })).toThrow('missing-token')
  })
})
