import { describe, expect, it } from 'vitest'

import { verifyOutput } from '../verify/verify-output'

describe('verifyOutput', () => {
  it('accepts constant theme output', () => {
    expect(() =>
      verifyOutput({
        themeCss: [':root {', '  --u-z-index-drawer: 1001;', '}', 'html[theme-mode="dark"], html.dark {', '  --u-color-menu-dark-bg: #232324;', '}'].join('\n'),
        themeLess: [':root {', '  --u-z-index-drawer: 1001;', '}', 'html[theme-mode="dark"], html.dark {', '  --u-color-menu-dark-bg: #232324;', '}'].join('\n'),
      })
    ).not.toThrow()
  })

  it('rejects runtime token syntax', () => {
    expect(() =>
      verifyOutput({
        themeCss: ':root {\n  --u-red-1: var(--u-red-6);\n}\nhtml[theme-mode="dark"], html.dark {\n  --u-red-1: #fff;\n}',
        themeLess: ':root {\n  --u-red-1: var(--u-red-6);\n}\nhtml[theme-mode="dark"], html.dark {\n  --u-red-1: #fff;\n}',
      })
    ).toThrowError(/var/)
  })
})
