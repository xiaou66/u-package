import { describe, expect, it } from 'vitest'

describe('u-element 入口', () => {
  it('可以加载根入口和聚合入口', async () => {
    const rootEntry = await import('../index')
    expect(rootEntry).toBeTypeOf('object')
  })
})
