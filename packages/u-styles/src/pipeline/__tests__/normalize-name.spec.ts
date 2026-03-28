import { describe, expect, it } from 'vitest'

import { normalizeTokenName } from '../normalize/name-rules'

describe('normalizeTokenName', () => {
  it('maps upstream blue names to the u namespace chain', () => {
    expect(normalizeTokenName('upstreamblue-6')).toBe('blue-6')
    expect(normalizeTokenName('blue-6')).toBe('skyblue-6')
    expect(normalizeTokenName('red-6')).toBe('red-6')
    expect(normalizeTokenName('color-bg-5')).toBe('color-bg-5')
  })
})
