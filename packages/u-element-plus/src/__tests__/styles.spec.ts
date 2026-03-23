import { describe, expect, it } from 'vitest'

describe('u-element 样式入口', () => {
  it.each([
    '../select',
    '../input',
    '../message',
    '../message-box',
    '../popover',
    '../drawer',
    '../collapse',
    '../dropdown',
    '../radio-group',
    '../tabs',
  ])('可以加载 %s', async (path) => {
    const entry = await import(path)

    expect(entry).toBeTypeOf('object')
  })
})
