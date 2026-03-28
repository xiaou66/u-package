import { describe, expect, it } from 'vitest'
import { extractCssVars, extractLessVars } from '../extract-less-vars'

describe('extract vars', () => {
  it('extracts less and css vars', () => {
    expect(extractLessVars('@size-6: 24px;')).toEqual([{ name: 'size-6', value: '24px' }])
    expect(extractCssVars(':root { --u-bg-color: #fff; }')).toEqual([
      { name: 'u-bg-color', value: '#fff' },
    ])
  })
})
