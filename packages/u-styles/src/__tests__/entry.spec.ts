import { describe, expect, it } from 'vitest'
import * as entry from '../index'
import * as runtime from '../runtime'

describe('u-styles baseline', () => {
  it('恢复公开入口', () => {
    expect(entry).toHaveProperty('primitives')
    expect(entry).toHaveProperty('lightTheme')
    expect(entry).toHaveProperty('darkTheme')
    expect(runtime).toHaveProperty('applyTheme')
  })
})
