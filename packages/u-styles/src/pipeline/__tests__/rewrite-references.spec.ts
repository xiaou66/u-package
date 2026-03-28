import { describe, expect, it } from 'vitest'

import { rewriteReferences } from '../normalize/rewrite-references'

describe('rewriteReferences', () => {
  it('rewrites css and less token references into the u namespace', () => {
    expect(rewriteReferences('var(--red-6)')).toBe('var(--u-red-6)')
    expect(rewriteReferences('var(--color-bg-5)')).toBe('var(--u-color-bg-5)')
    expect(rewriteReferences('rgb(@red-6)')).toBe('rgb(@u-red-6)')
    expect(rewriteReferences('var(--u-red-6)')).toBe('var(--u-red-6)')
  })
})
