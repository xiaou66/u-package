import { describe, expect, it } from 'vitest'

import { evaluateThemeMap } from '../evaluate'

describe('evaluateThemeMap', () => {
  it('resolves dependent token maps to constants', () => {
    const theme = evaluateThemeMap({
      'blue-6': '#165dff',
      'blue-1': 'color-palette(var(--u-blue-6), 1)',
      'blue-10': 'color-palette-dark(var(--u-blue-6), 10)',
      'z-index-popup-base': '1000',
      'z-index-affix': 'var(--z-index-popup-base) - 1',
      'z-index-drawer': 'var(--z-index-popup-base) + 1',
      'shadow-overlay': 'fade(var(--u-blue-6), 4%)',
      'alias-blue-1': 'var(--u-blue-1)',
    })

    expect(theme).toEqual({
      'blue-6': '#165dff',
      'blue-1': '#e8f3ff',
      'blue-10': '#eaf4ff',
      'z-index-popup-base': '1000',
      'z-index-affix': '999',
      'z-index-drawer': '1001',
      'shadow-overlay': 'rgba(22, 93, 255, 0.04)',
      'alias-blue-1': '#e8f3ff',
    })
  })
})
