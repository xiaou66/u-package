import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

import { normalizeUpstreamName } from '../src/upstream/normalize-name'
import { readSources } from '../src/pipeline'

type TokenMap = Map<string, string>

const LIGHT_CSS_BLOCK_START = "@{upstream-theme-tag} {"
const DARK_CSS_BLOCK_START = "@{upstream-theme-tag}[upstream-theme='dark'] {"
const LESS_DECLARATION_RE = /^\s*@(?<name>[^:;]+):\s*(?<value>[\s\S]*?);\s*(?:(?:\/\/.*)|(?:\/\*[\s\S]*?\*\/))?\s*$/gm
const CSS_DECLARATION_RE = /^\s*--(?<name>[a-z0-9-]+)\s*:\s*(?<value>[\s\S]*?);\s*(?:(?:\/\/.*)|(?:\/\*[\s\S]*?\*\/))?\s*$/gm
const PUBLIC_KEY_PATTERNS = [
  /^blue-\d+$/,
  /^skyblue-\d+$/,
  /^red-\d+$/,
  /^gray-\d+$/,
  /^green-\d+$/,
  /^orange-\d+$/,
  /^orangered-\d+$/,
  /^gold-\d+$/,
  /^yellow-\d+$/,
  /^lime-\d+$/,
  /^cyan-\d+$/,
  /^purple-\d+$/,
  /^pinkpurple-\d+$/,
  /^magenta-\d+$/,
  /^primary-\d+$/,
  /^success-\d+$/,
  /^danger-\d+$/,
  /^warning-\d+$/,
  /^link-\d+$/,
  /^color-/,
  /^radius-/,
  /^border(-|$)/,
  /^code-family$/,
  /^font(-|$)/,
  /^font-size-/,
  /^font-weight-/,
  /^line-height-/,
  /^shadow/,
  /^size(-|$)/,
  /^spacing(-|$)/,
  /^transition(-|$)/,
  /^z-index(-|$)/,
  /^mask-bg-opacity$/,
  /^popup-box-shadow-base$/,
  /^bg-/,
  /^text-/,
  /^select-hover$/,
  /^wechat-color$/,
] as const

function parseLessDeclarations(text: string): Array<[string, string]> {
  const entries: Array<[string, string]> = []
  for (const match of text.matchAll(LESS_DECLARATION_RE)) {
    const name = match.groups?.name?.trim()
    const value = match.groups?.value?.trim()
    if (!name || !value) continue
    entries.push([name, normalizeValueReferences(value)])
  }
  return entries
}

function parseCssDeclarations(text: string): Array<[string, string]> {
  const entries: Array<[string, string]> = []
  for (const match of text.matchAll(CSS_DECLARATION_RE)) {
    const name = match.groups?.name?.trim()
    const value = match.groups?.value?.trim()
    if (!name || !value) continue
    entries.push([name, normalizeValueReferences(value)])
  }
  return entries
}

function parseCssVariables(text: string): { light: Array<[string, string]>; dark: Array<[string, string]> } {
  const lightStart = text.indexOf(LIGHT_CSS_BLOCK_START)
  const darkStart = text.indexOf(DARK_CSS_BLOCK_START)

  if (lightStart === -1 || darkStart === -1 || darkStart <= lightStart) {
    return { light: [], dark: [] }
  }

  const lightBlock = text.slice(lightStart + LIGHT_CSS_BLOCK_START.length, darkStart)
  const darkBlock = text.slice(darkStart + DARK_CSS_BLOCK_START.length)

  return {
    light: parseLessDeclarations(lightBlock).map(([name, value]) => [stripCssVarPrefix(name), value]),
    dark: parseLessDeclarations(darkBlock).map(([name, value]) => [stripCssVarPrefix(name), value]),
  }
}

function stripCssVarPrefix(name: string) {
  return name.startsWith('{upstream-cssvars-prefix}-') ? name.slice('{upstream-cssvars-prefix}-'.length) : name
}

function normalizeTokenKey(name: string) {
  const withoutDarkPrefix = name.startsWith('dark-') ? name.slice('dark-'.length) : name
  return normalizeUpstreamName(withoutDarkPrefix)
}

function normalizeValueReferences(value: string) {
  return value
    .replace(/var\(~'@\{upstream-cssvars-prefix\}-([a-z0-9-]+)'\)/gi, 'var(--$1)')
    .replace(/var\(~'@([a-z0-9-]+)'\)/gi, 'var(--$1)')
    .replace(/~'@\{upstream-cssvars-prefix\}-([a-z0-9-]+)'/gi, 'var(--$1)')
    .replace(/@\{upstream-cssvars-prefix\}-([a-z0-9-]+)/gi, 'var(--$1)')
    .replace(/@([a-z0-9-]+)/gi, 'var(--$1)')
    .replace(/--upstreamblue-(\d+)/gi, '--blue-$1')
}

function isPublicKey(name: string) {
  return PUBLIC_KEY_PATTERNS.some((pattern) => pattern.test(name))
}

function addEntries(target: TokenMap, entries: Array<[string, string]>) {
  for (const [rawName, rawValue] of entries) {
    const name = normalizeTokenKey(rawName)
    if (!isPublicKey(name)) continue
    target.set(name, rawValue)
  }
}

function mapToObject(map: TokenMap) {
  return Object.fromEntries(map)
}

function buildAliasTokens() {
  return {
    'color-bg-popup': 'var(--u-color-bg-5)',
    'color-fill-1': 'var(--u-color-neutral-1)',
    'color-fill-2': 'var(--u-color-neutral-2)',
    'color-fill-3': 'var(--u-color-neutral-3)',
    'color-fill-4': 'var(--u-color-neutral-4)',
    'color-neutral-1': 'rgb(var(--u-gray-1))',
    'color-neutral-2': 'rgb(var(--u-gray-2))',
    'color-neutral-3': 'rgb(var(--u-gray-3))',
    'color-neutral-4': 'rgb(var(--u-gray-4))',
    'radius-circle': 'var(--u-border-radius-circle)',
    'radius-default': 'var(--u-border-radius-medium)',
    'radius-large': 'var(--u-border-radius-large)',
    'radius-medium': 'var(--u-border-radius-medium)',
    'radius-small': 'var(--u-border-radius-small)',
    'text-color': 'var(--u-text-color-primary)',
    'text-color-disabled': 'var(--u-color-text-4)',
    'text-color-placeholder': 'var(--u-color-text-3)',
    'text-color-primary': 'var(--u-color-text-1)',
    'text-color-secondary': 'var(--u-color-text-2)',
  } as const
}

function isPaletteKey(name: string) {
  return /^(blue|skyblue|red|gray|green|orange|orangered|gold|yellow|lime|cyan|purple|pinkpurple|magenta)-\d+$/.test(name)
}

function isSystemKey(name: string) {
  return /^(border(-|$)|code-family|font(-|$)|font-size-|font-weight-|line-height-|radius-|shadow|size(-|$)|spacing(-|$)|transition(-|$)|z-index(-|$)|mask-bg-opacity$|popup-box-shadow-base$)/.test(
    name
  )
}

function isSemanticKey(name: string) {
  return (
    /^color-/.test(name) ||
    /^primary-\d+$/.test(name) ||
    /^danger-\d+$/.test(name) ||
    /^success-\d+$/.test(name) ||
    /^warning-\d+$/.test(name) ||
    /^link-\d+$/.test(name) ||
    /^bg-/.test(name) ||
    /^text-/.test(name) ||
    /^select-hover$/.test(name) ||
    /^wechat-color$/.test(name)
  )
}

function toSortedUnique(values: Iterable<string>) {
  return [...new Set(values)].sort()
}

function emitObject(name: string, entries: Record<string, string>) {
  const lines = [`export const ${name} = {`]
  for (const [key, value] of Object.entries(entries)) {
    lines.push(`  ${JSON.stringify(key)}: ${JSON.stringify(value)},`)
  }
  lines.push('} as const')
  return lines.join('\n')
}

function emitTokenGroups(
  upstreamLightTokens: Record<string, string>,
  businessLightTokens: Record<string, string>,
  legacyAliasTokens: Record<string, string>
) {
  const upstreamLightKeys = Object.keys(upstreamLightTokens)
  return {
    palette: toSortedUnique(upstreamLightKeys.filter(isPaletteKey)),
    semantic: toSortedUnique(upstreamLightKeys.filter((key) => !isPaletteKey(key) && !isSystemKey(key) && isSemanticKey(key))),
    system: toSortedUnique(upstreamLightKeys.filter((key) => !isPaletteKey(key) && isSystemKey(key))),
    business: toSortedUnique(Object.keys(businessLightTokens)),
    aliases: toSortedUnique(Object.keys(legacyAliasTokens)),
  } as const
}

function renderTokenGroups(tokenGroups: Record<string, readonly string[]>) {
  const lines = ['export const tokenGroups = {']
  for (const [group, tokens] of Object.entries(tokenGroups)) {
    lines.push(`  ${JSON.stringify(group)}: [`)
    for (const token of tokens) {
      lines.push(`    ${JSON.stringify(token)},`)
    }
    lines.push('  ],')
  }
  lines.push('} as const')
  return lines.join('\n')
}

async function main() {
  const sources = await readSources()
  const sourceByPath = new Map(sources.map((source) => [source.path, source.text]))

  const upstreamColors = sourceByPath.get(resolve(process.cwd(), 'vendor/upstream/style/color/colors.less'))
  const upstreamGlobal = sourceByPath.get(resolve(process.cwd(), 'vendor/upstream/style/theme/global.less'))
  const upstreamIndex = sourceByPath.get(resolve(process.cwd(), 'vendor/upstream/style/theme/index.less'))
  const upstreamCss = sourceByPath.get(resolve(process.cwd(), 'vendor/upstream/style/theme/css-variables.less'))
  const legacyLight = sourceByPath.get(resolve(process.cwd(), 'vendor/legacy/theme-light.less'))
  const legacyDark = sourceByPath.get(resolve(process.cwd(), 'vendor/legacy/theme-dark.less'))

  if (!upstreamColors || !upstreamGlobal || !upstreamIndex || !upstreamCss || !legacyLight || !legacyDark) {
    throw new Error('Missing one or more token source files.')
  }

  const upstreamLightTokens = new Map<string, string>()
  const upstreamDarkTokens = new Map<string, string>()
  const businessLightTokens = new Map<string, string>()
  const businessDarkTokens = new Map<string, string>()

  const colorsDeclarations = parseLessDeclarations(upstreamColors)
  addEntries(
    upstreamLightTokens,
    colorsDeclarations.filter(([name]) => !name.startsWith('dark-'))
  )
  addEntries(
    upstreamDarkTokens,
    colorsDeclarations.filter(([name]) => name.startsWith('dark-'))
  )

  addEntries(upstreamLightTokens, parseLessDeclarations(upstreamGlobal))
  addEntries(upstreamLightTokens, parseLessDeclarations(upstreamIndex))

  const cssBlocks = parseCssVariables(upstreamCss)
  addEntries(upstreamLightTokens, cssBlocks.light)
  addEntries(upstreamDarkTokens, cssBlocks.dark)

  addEntries(businessLightTokens, parseCssDeclarations(legacyLight))
  addEntries(businessDarkTokens, parseCssDeclarations(legacyDark))

  const legacyAliasTokens = buildAliasTokens()
  const tokenGroups = emitTokenGroups(
    mapToObject(upstreamLightTokens),
    mapToObject(businessLightTokens),
    legacyAliasTokens
  )

  const content = [
    '/* eslint-disable */',
    '// Integrated snapshot for u-styles. Do not edit manually.',
    emitObject('upstreamLightTokens', mapToObject(upstreamLightTokens)),
    emitObject('upstreamDarkTokens', mapToObject(upstreamDarkTokens)),
    emitObject('businessLightTokens', mapToObject(businessLightTokens)),
    emitObject('businessDarkTokens', mapToObject(businessDarkTokens)),
    emitObject('legacyAliasTokens', legacyAliasTokens),
    renderTokenGroups(tokenGroups),
    '',
  ].join('\n')

  const outputPath = resolve(process.cwd(), 'src/generated/source-tokens.ts')
  await mkdir(resolve(process.cwd(), 'src/generated'), { recursive: true })
  await writeFile(outputPath, `${content}\n`, 'utf8')
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err)
  process.exitCode = 1
})
