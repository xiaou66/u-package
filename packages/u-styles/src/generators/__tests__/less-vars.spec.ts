import { describe, expect, it } from 'vitest'
import { buildThemeCss } from '../css-vars'
import { buildThemeLess } from '../less-vars'

describe('buildThemeLess', () => {
  it('keeps less and css output aligned', async () => {
    expect(await buildThemeLess()).toBe(await buildThemeCss())
  })
})
