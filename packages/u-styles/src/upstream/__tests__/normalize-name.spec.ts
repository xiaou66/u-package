import { describe, expect, it } from 'vitest'
import { normalizeUpstreamName } from '../normalize-name'

describe('normalizeUpstreamName', () => {
  it('maps upstream and legacy names to canonical keys', () => {
    expect(normalizeUpstreamName('red-1')).toBe('red-1')
    expect(normalizeUpstreamName('upstreamblue-6')).toBe('blue-6')
    expect(normalizeUpstreamName('blue-6')).toBe('skyblue-6')
    expect(normalizeUpstreamName('color-bg-1')).toBe('color-bg-1')
    expect(normalizeUpstreamName('size-6')).toBe('size-6')
  })
})
