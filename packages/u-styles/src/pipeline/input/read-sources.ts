import { access, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

import type { TokenSource } from '../ir/types'

const UPSTREAM_INPUTS = [
  'vendor/upstream/style/color/colors.less',
  'vendor/upstream/style/theme/global.less',
  'vendor/upstream/style/theme/index.less',
  'vendor/upstream/style/theme/css-variables.less',
] as const

const LEGACY_INPUTS = ['vendor/legacy/theme-light.less', 'vendor/legacy/theme-dark.less'] as const

export interface ReadSourcesOptions {
  cwd?: string
}

export function getInputBoundaries() {
  const legacy = [...LEGACY_INPUTS]
  const boundaries = {
    upstream: [...UPSTREAM_INPUTS],
    legacy,
    legacyLight: LEGACY_INPUTS[0],
    legacyDark: LEGACY_INPUTS[1],
  } as const

  return boundaries
}

async function readSourceSet(cwd: string): Promise<TokenSource[] | null> {
  const boundaries = getInputBoundaries()
  const paths = [...boundaries.upstream, ...boundaries.legacy].map((relative) => resolve(cwd, relative))

  try {
    await Promise.all(paths.map((path) => access(path)))
  } catch {
    return null
  }

  return Promise.all(
    paths.map(async (path) => ({
      path,
      text: await readFile(path, 'utf8'),
    }))
  )
}

export async function readSources(options: ReadSourcesOptions = {}): Promise<TokenSource[]> {
  const cwd = options.cwd ?? process.cwd()
  const sources = await readSourceSet(cwd)
  if (sources) return sources

  throw new Error(`Unable to read token sources from vendor boundaries under: ${cwd}`)
}
