import { describe, expect, it } from 'vitest'

import { buildThemeCss } from '../../generators/css-vars'
import { buildThemeLess } from '../../generators/less-vars'

function expectConstantThemeOutput(output: string) {
  expect(output).toContain(':root {')
  expect(output).toContain('html[theme-mode="dark"], html.dark {')
  expect(output).toMatch(/--u-z-index-drawer:\s*1001;/)
  expect(output).toContain('--u-color-menu-dark-bg:')
  expect(output).toContain('--u-color-white:')
  expect(output).not.toMatch(/var\(--u-|color-palette|fade\(|if\(|@/)
}

describe('theme emit contract', () => {
  it('buildThemeCss emits only constant values', async () => {
    expectConstantThemeOutput(await buildThemeCss())
  })

  it('buildThemeLess emits only constant values', async () => {
    expectConstantThemeOutput(await buildThemeLess())
  })
})
