import { describe, expect, it } from 'vitest'

import { getInputBoundaries } from '../input/read-sources'

describe('input boundaries', () => {
  it('uses the fixed upstream and legacy vendor snapshots only', () => {
    const boundaries = getInputBoundaries()

    expect(boundaries.upstream).toEqual([
      'vendor/upstream/style/color/colors.less',
      'vendor/upstream/style/theme/global.less',
      'vendor/upstream/style/theme/index.less',
      'vendor/upstream/style/theme/css-variables.less',
    ])
    expect(boundaries.legacy).toEqual([
      'vendor/legacy/theme-light.less',
      'vendor/legacy/theme-dark.less',
    ])
    expect(boundaries.upstream.join(',')).not.toContain('component.less')
    expect([...boundaries.upstream, ...boundaries.legacy].join(',')).not.toContain('/u-package/other/')
  })
})
