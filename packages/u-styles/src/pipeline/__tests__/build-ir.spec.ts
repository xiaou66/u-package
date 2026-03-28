import { describe, expect, it } from 'vitest'

import { buildIr, buildIrFromSources } from '../ir/build-ir'
import { readSources } from '../input/read-sources'

describe('build ir', () => {
  it('builds base nodes and dependency edges from vendor sources', async () => {
    const sources = await readSources()
    const ir = buildIrFromSources(sources)

    expect(ir.errors).toEqual([])
    expect(ir.nodes.some((node) => node.id === 'red-6')).toBe(true)
    expect(ir.nodes.some((node) => node.id === 'color-bg-popup')).toBe(true)
    expect(ir.edges).toEqual(expect.arrayContaining([{ from: 'color-bg-popup', to: 'color-bg-5' }]))
  })

  it('buildIr delegates to readSources', async () => {
    const ir = await buildIr()

    expect(ir.nodes.some((node) => node.id === 'red-6')).toBe(true)
    expect(ir.errors).toEqual([])
  })

  it('fails on empty input', () => {
    const ir = buildIrFromSources([])

    expect(ir.nodes).toEqual([])
    expect(ir.edges).toEqual([])
    expect(ir.errors).toEqual([
      expect.objectContaining({
        code: 'EMPTY_INPUT',
      }),
    ])
  })

  it('fails on unresolved references', () => {
    const ir = buildIrFromSources([
      {
        path: 'virtual/vendor.less',
        text: [':root {', '  --u-bad-token: var(--missing-token);', '}'].join('\n'),
      },
    ])

    expect(ir.nodes.some((node) => node.id === 'bad-token')).toBe(true)
    expect(ir.edges).toEqual([])
    expect(ir.errors).toEqual([
      expect.objectContaining({
        code: 'UNRESOLVED_REFERENCE',
        token: 'bad-token',
        ref: 'missing-token',
      }),
    ])
  })
})
