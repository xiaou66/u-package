import { describe, expect, it } from 'vitest'
import { darkTheme, lightTheme, semanticKeys } from '../../tokens'

describe('theme contract', () => {
  it('light and dark share same flat keys', () => {
    expect(Object.keys(lightTheme).sort()).toEqual(Object.keys(darkTheme).sort())
    expect(lightTheme['blue-6']).toBeTruthy()
    expect(lightTheme['skyblue-6']).toBeTruthy()
    expect(semanticKeys.palette.length).toBeGreaterThan(0)
  })
})
