import { describe, expect, it } from 'vitest'
import { buildThemeLess } from '../less-vars'

describe('buildThemeLess', () => {
  it('生成可被 Less 直接消费的变量声明（语法为 CSS 变量声明）', () => {
    const less = buildThemeLess()

    expect(less).toContain(':root {')
    expect(less).toContain('html[theme-mode="dark"], html.dark {')
    expect(less).toContain('--u-text-color-primary: var(--u-text-primary);')
  })
})
