import { describe, expect, it } from 'vitest'
import { buildThemeCss } from '../css-vars'

describe('buildThemeCss', () => {
  it('outputs only --u-* vars and supports dual dark selector', async () => {
    const css = await buildThemeCss()

    expect(css).toContain(':root {')
    expect(css).toContain('html[theme-mode="dark"], html.dark {')
    expect(css).toContain('--u-red-6: 245, 63, 63;')
    expect(css).toContain('--u-blue-1: 232, 243, 255;')
    expect(css).toContain('--u-blue-6: 22, 93, 255;')
    expect(css).toContain('--u-skyblue-6: 90, 170, 251;')
    expect(css).toContain('--u-color-primary-6: rgb(22, 93, 255);')
    expect(css).toContain('--u-color-bg-5: #fff;')
    expect(css).toContain('--u-dark-color-fill-1: rgba(255, 255, 255, 0.04);')
    expect(css).toContain('--u-dark-color-text-1: rgba(255, 255, 255, 0.9);')
    expect(css).toContain('--u-dark-color-success-light-1: rgba(0, 180, 42, 0.2);')
    expect(css).not.toContain('--red-1:')
    expect(css).not.toContain('--upstreamblue-6:')
    expect(css).not.toContain('--color-bg-1:')
    expect(css).not.toContain('var(--')
    expect(css).not.toContain('color-palette')
    expect(css).not.toContain('fade(')
    expect(css).not.toContain('if(')
    expect(css).not.toContain('@{')
  })
})
