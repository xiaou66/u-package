import { describe, expect, it } from 'vitest'
import * as entry from '../index'
import * as tokens from '../tokens'
import * as runtime from '../runtime'

describe('u-styles entry exports', () => {
  it('暴露主入口、tokens 子入口和 runtime 子入口', () => {
    expect(entry).toHaveProperty('primitives')
    expect(entry).toHaveProperty('lightTheme')
    expect(entry).toHaveProperty('darkTheme')
    expect(tokens).toHaveProperty('semanticKeys')
    expect(runtime).toHaveProperty('applyTheme')
  })
})

