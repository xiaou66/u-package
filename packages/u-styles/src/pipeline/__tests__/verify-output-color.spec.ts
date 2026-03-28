import { describe, expect, it } from 'vitest'

import { verifyOutput } from '../verify/verify-output'

const GOOD_OUTPUT = `
:root {
  --u-color-text-1: rgba(255, 255, 255, 0.9);
  --u-color-primary-6: rgb(22, 93, 255);
}
html[theme-mode="dark"], html.dark {
  --u-dark-color-fill-1: rgba(255, 255, 255, 0.04);
}
`

describe('verifyOutput color checks', () => {
  it('passes for valid rgb/rgba outputs', () => {
    expect(() => verifyOutput({ themeCss: GOOD_OUTPUT, themeLess: GOOD_OUTPUT })).not.toThrow()
  })

  it('fails when rgba alpha is greater than 1', () => {
    const bad = GOOD_OUTPUT.replace('0.04', '4')
    expect(() => verifyOutput({ themeCss: bad, themeLess: GOOD_OUTPUT })).toThrow(/out-of-range rgba alpha/i)
  })

  it('fails when rgb is used with alpha argument', () => {
    const bad = GOOD_OUTPUT.replace('rgb(22, 93, 255)', 'rgb(22, 93, 255, 0.2)')
    expect(() => verifyOutput({ themeCss: bad, themeLess: GOOD_OUTPUT })).toThrow(/invalid rgb\(\) channel count/i)
  })
})
