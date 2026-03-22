import { describe, expect, it } from 'vitest'
import { primitives } from '../../index'

describe('u-styles primitives', () => {
  it('包含共享色板、圆角、阴影和间距', () => {
    expect(primitives.colors.red[6]).toBe('245, 63, 63')
    expect(primitives.colors.gray[10]).toBe('29, 33, 41')
    expect(primitives.colors.uBlue[5]).toBe('64, 128, 255')
    expect(primitives.radius.md).toBe('8px')
    expect(primitives.shadow.lg).toContain('0 6px 16px 0')
    expect(primitives.spacing.md).toBe('12px')
  })
})

