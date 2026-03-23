import { primitives } from '../primitives'
import { darkTheme, legacyAliasMap, lightTheme } from '../themes'
import { flattenLeafEntries, isSelfReferentialAlias, serializeBlock, serializeVar, toCssVarName } from './shared'

type PaletteKey = keyof typeof primitives.colors

function serializePaletteVarName(palette: PaletteKey, index: number) {
  if (palette === 'uBlue') return `--u-blue-${index}`
  return `--${String(palette)}-${index}`
}

function buildPaletteLines(mode: 'light' | 'dark') {
  const palette = mode === 'dark' ? primitives.colorsDark : primitives.colors
  const lines: string[] = []

  for (const key of Object.keys(palette).sort() as PaletteKey[]) {
    const scale = palette[key]
    for (let i = 1; i <= 10; i += 1) {
      const value = scale[i]
      if (!value) continue
      lines.push(serializeVar(serializePaletteVarName(key, i), value))
    }
  }

  return lines
}

function buildPrimitiveLines() {
  const lines: string[] = []

  for (const key of Object.keys(primitives.radius).sort()) {
    lines.push(serializeVar(`--u-radius-${key}`, primitives.radius[key as keyof typeof primitives.radius]))
  }

  for (const key of Object.keys(primitives.shadow).sort()) {
    lines.push(serializeVar(`--u-shadow-${key}`, primitives.shadow[key as keyof typeof primitives.shadow]))
  }

  for (const key of Object.keys(primitives.spacing).sort()) {
    lines.push(serializeVar(`--u-space-${key}`, primitives.spacing[key as keyof typeof primitives.spacing]))
  }

  return lines
}

function buildThemeLines(theme: unknown) {
  return flattenLeafEntries(theme).map(({ path, value }) => serializeVar(toCssVarName(path), value))
}

function buildLegacyAliasLines() {
  const lines: string[] = []
  const keys = Object.keys(legacyAliasMap).sort()

  for (const key of keys) {
    const value = legacyAliasMap[key as keyof typeof legacyAliasMap]
    if (isSelfReferentialAlias(key, value)) continue
    lines.push(serializeVar(key, value))
  }

  return lines
}

const DARK_THEME_SELECTOR = 'html[theme-mode="dark"], html.dark'

export function buildThemeCss() {
  const lightLines: string[] = []
  lightLines.push(...buildPaletteLines('light'))
  // Inverse/background base triples (legacy variables consumed by existing theme expressions)
  lightLines.push(serializeVar('--u-bg-inverse-1', '0, 0, 0'))
  lightLines.push(serializeVar('--u-bg-1', '255, 255, 255'))
  lightLines.push(...buildPrimitiveLines())
  lightLines.push(...buildThemeLines(lightTheme))
  lightLines.push(...buildLegacyAliasLines())

  const darkLines: string[] = []
  darkLines.push(...buildPaletteLines('dark'))
  darkLines.push(serializeVar('--u-bg-inverse-1', '255, 255, 255'))
  darkLines.push(serializeVar('--u-bg-1', '0, 0, 0'))
  darkLines.push(...buildThemeLines(darkTheme))

  return [serializeBlock(':root', lightLines), serializeBlock(DARK_THEME_SELECTOR, darkLines)].join('\n')
}
