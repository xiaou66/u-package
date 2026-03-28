import { describe, expect, it } from 'vitest'

import * as sourceTokens from '../../generated/source-tokens'

describe('generated source tokens', () => {
  it('exports a non-empty, importable shape', () => {
    expect(Object.keys(sourceTokens.upstreamLightTokens).length).toBeGreaterThan(0)
    expect(Object.keys(sourceTokens.upstreamDarkTokens).length).toBeGreaterThan(0)
    expect(Object.keys(sourceTokens.businessLightTokens).length).toBeGreaterThan(0)
    expect(Object.keys(sourceTokens.businessDarkTokens).length).toBeGreaterThan(0)
    expect(Object.keys(sourceTokens.legacyAliasTokens).length).toBeGreaterThan(0)
    expect(Object.keys(sourceTokens.tokenGroups)).toEqual(
      expect.arrayContaining(['palette', 'semantic', 'system', 'business', 'aliases'])
    )
  })
})
