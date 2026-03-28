import { describe, expect, it } from 'vitest'
import { primitives } from '../../index'

describe('u-styles primitives', () => {
  it('uses canonical palette names', () => {
    expect(Object.keys(primitives.colors)).toContain('blue')
    expect(Object.keys(primitives.colors)).toContain('skyblue')
    expect(primitives.colors.blue[6]).toBeTruthy()
    expect(primitives.colors.skyblue[6]).toBeTruthy()
  })
})
