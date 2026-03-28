import { copyFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const UPSTREAM_SOURCE_RELATIVE = {
  'vendor/upstream/style/color/colors.less': 'components/style/color/colors.less',
  'vendor/upstream/style/theme/global.less': 'components/style/theme/global.less',
  'vendor/upstream/style/theme/index.less': 'components/style/theme/index.less',
  'vendor/upstream/style/theme/css-variables.less': 'components/style/theme/css-variables.less',
} as const

async function copySnapshot(source: string, destination: string) {
  const target = resolve(process.cwd(), destination)
  await mkdir(dirname(target), { recursive: true })
  await copyFile(source, target)
}

function requiredEnv(name: string) {
  const value = process.env[name]?.trim()
  if (!value) {
    throw new Error(`Missing required env: ${name}`)
  }
  return value
}

function buildPlan() {
  const upstreamRoot = requiredEnv('U_STYLES_UPSTREAM_ROOT')
  const legacyLightPath = requiredEnv('U_STYLES_LEGACY_LIGHT_PATH')
  const legacyDarkPath = requiredEnv('U_STYLES_LEGACY_DARK_PATH')

  const plan = Object.entries(UPSTREAM_SOURCE_RELATIVE).map(([destination, relativeSource]) => ({
    source: resolve(upstreamRoot, relativeSource),
    destination,
  }))

  return [
    ...plan,
    { source: resolve(legacyLightPath), destination: 'vendor/legacy/theme-light.less' },
    { source: resolve(legacyDarkPath), destination: 'vendor/legacy/theme-dark.less' },
  ]
}

async function main() {
  const plan = buildPlan()

  for (const item of plan) {
    await copySnapshot(item.source, item.destination)
  }
}

main().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error)
  process.exitCode = 1
})
