import { describe, expect, it } from 'vitest'
import { darkTheme, lightTheme, semanticKeys } from '../../tokens'

function flattenThemeKeys(theme: unknown, prefix: string[] = []) {
  if (!theme || typeof theme !== 'object') return []

  const obj = theme as Record<string, unknown>
  const keys = Object.keys(obj).sort()
  const leafs: string[] = []

  for (const key of keys) {
    const next = obj[key]
    const nextPrefix = [...prefix, key]

    if (next && typeof next === 'object') {
      leafs.push(...flattenThemeKeys(next, nextPrefix))
    } else {
      leafs.push(nextPrefix.join('.'))
    }
  }

  return leafs
}

describe('theme contract', () => {
  it('light 和 dark 具有完全一致的语义 key 集合', () => {
    expect(flattenThemeKeys(lightTheme)).toEqual(flattenThemeKeys(darkTheme))
    expect(semanticKeys.text).toContain('primary')
    expect(semanticKeys.surface).toContain('page')
    expect(lightTheme.text.primary).toBeTruthy()
    expect(darkTheme.surface.page).toBeTruthy()
  })
})

