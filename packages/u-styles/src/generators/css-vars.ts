import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { darkTheme, legacyAliasMap, lightTheme } from '../themes'
import { serializeBlock, toCssVarName } from './shared'

const VENDOR_STYLE_ROOT = resolve(process.cwd(), 'vendor/upstream/style')
const VENDOR_COLOR_SOURCE = resolve(VENDOR_STYLE_ROOT, 'color/colors.less')
const VENDOR_COLOR_VARIABLES_SOURCE = resolve(VENDOR_STYLE_ROOT, 'color/css-variables.less')
const VENDOR_THEME_SOURCE = resolve(VENDOR_STYLE_ROOT, 'theme/global.less')
const VENDOR_THEME_VARIABLES_SOURCE = resolve(VENDOR_STYLE_ROOT, 'theme/css-variables.less')

const DARK_THEME_SELECTOR = 'html[theme-mode="dark"], html.dark'

interface RgbColor {
  r: number
  g: number
  b: number
}

type TokenMap = Record<string, string>

const VAR_REF_RE = /var\(\s*--([A-Za-z0-9_-]+)\s*\)/g
const AT_REF_RE = /@([A-Za-z0-9_-]+)\b/g
const VENDOR_PREFIX_REF_RE = /~?['"]?@\{(?:upstream-cssvars-prefix|upstream-vars-prefix)\}-([A-Za-z0-9_-]+)['"]?/g
const VENDOR_DECLARATION_RE =
  /^\s*(?:@\{(?:upstream-cssvars-prefix|upstream-vars-prefix)\}-|@)(?<name>[a-z0-9-]+)\s*:\s*(?<value>[\s\S]*?);\s*(?:(?:\/\/.*)|(?:\/\*[\s\S]*?\*\/))?\s*$/gim
const COLOR_PALETTE_RE = /^color-palette(-dark)?\(\s*(.+?)\s*,\s*([0-9.]+)\s*\)$/s
const RGB_RE = /^rgb\(\s*(.+?)\s*\)$/s
const RGBA_RE = /^rgba\(\s*(.+?)\s*\)$/s
const FADE_RE = /^fade\(\s*(.+?)\s*\)$/s
const ARITHMETIC_RE = /^[\d\s.+\-*/()]+$/

let baseValuesPromise: Promise<TokenMap> | null = null

function clampChannel(value: number) {
  return Math.min(255, Math.max(0, Math.round(value)))
}

function normalizeReferenceName(name: string) {
  return name.startsWith('u-') ? name.slice(2) : name
}

function normalizeHexColor(value: string) {
  const trimmed = value.trim().toLowerCase()
  const shortHex = /^#([0-9a-f]{3})$/.exec(trimmed)
  if (!shortHex) return trimmed

  return `#${shortHex[1]
    .split('')
    .map((digit) => `${digit}${digit}`)
    .join('')}`
}

function hexToRgb(value: string): RgbColor {
  const hex = normalizeHexColor(value)
  const match = /^#([0-9a-f]{6})$/i.exec(hex)
  if (!match) {
    throw new Error(`Unsupported color value: ${value}`)
  }

  const numeric = Number.parseInt(match[1], 16)
  return {
    r: (numeric >> 16) & 0xff,
    g: (numeric >> 8) & 0xff,
    b: numeric & 0xff,
  }
}

function rgbToHex(color: RgbColor) {
  return `#${[color.r, color.g, color.b]
    .map((channel) => clampChannel(channel).toString(16).padStart(2, '0'))
    .join('')}`.toLowerCase()
}

function rgbToHsv(color: RgbColor) {
  const r = color.r / 255
  const g = color.g / 255
  const b = color.b / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min

  let h = 0
  if (delta !== 0) {
    if (max === r) {
      h = ((g - b) / delta) % 6
    } else if (max === g) {
      h = (b - r) / delta + 2
    } else {
      h = (r - g) / delta + 4
    }
    h *= 60
    if (h < 0) h += 360
  }

  const s = max === 0 ? 0 : delta / max
  return { h, s: s * 100, v: max * 100 }
}

function hsvToRgb(h: number, s: number, v: number): RgbColor {
  const saturation = s / 100
  const value = v / 100
  const chroma = value * saturation
  const segment = (h % 360) / 60
  const x = chroma * (1 - Math.abs((segment % 2) - 1))
  const match = value - chroma

  let r = 0
  let g = 0
  let b = 0

  if (segment >= 0 && segment < 1) {
    r = chroma
    g = x
  } else if (segment < 2) {
    r = x
    g = chroma
  } else if (segment < 3) {
    g = chroma
    b = x
  } else if (segment < 4) {
    g = x
    b = chroma
  } else if (segment < 5) {
    r = x
    b = chroma
  } else {
    r = chroma
    b = x
  }

  return {
    r: clampChannel((r + match) * 255),
    g: clampChannel((g + match) * 255),
    b: clampChannel((b + match) * 255),
  }
}

function generatePalette(originColor: string, index: number) {
  const color = hexToRgb(originColor)
  const { h, s, v } = rgbToHsv(color)

  const hueStep = 2
  const maxSaturationStep = 100
  const minSaturationStep = 9
  const maxValue = 100
  const minValue = 30

  function getNewHue(isLight: boolean, stepIndex: number) {
    let hue = h

    if (h >= 60 && h <= 240) {
      hue = isLight ? h - hueStep * stepIndex : h + hueStep * stepIndex
    } else {
      hue = isLight ? h + hueStep * stepIndex : h - hueStep * stepIndex
    }

    if (hue < 0) {
      hue += 360
    } else if (hue >= 360) {
      hue -= 360
    }

    return Math.round(hue)
  }

  function getNewSaturation(isLight: boolean, stepIndex: number) {
    if (isLight) {
      return s <= minSaturationStep ? s : s - ((s - minSaturationStep) / 5) * stepIndex
    }
    return s + ((maxSaturationStep - s) / 4) * stepIndex
  }

  function getNewValue(isLight: boolean, stepIndex: number) {
    return isLight
      ? v + ((maxValue - v) / 5) * stepIndex
      : v <= minValue
        ? v
        : v - ((v - minValue) / 4) * stepIndex
  }

  if (index === 6) return rgbToHex(color)

  const isLight = index < 6
  const stepIndex = isLight ? 6 - index : index - 6
  const paletteColor = hsvToRgb(getNewHue(isLight, stepIndex), getNewSaturation(isLight, stepIndex), getNewValue(isLight, stepIndex))
  return rgbToHex(paletteColor)
}

function generatePaletteDark(originColor: string, index: number) {
  const lightColor = hexToRgb(generatePalette(originColor, 10 - index + 1))
  const originBaseColor = hexToRgb(originColor)
  const originBase = rgbToHsv(originBaseColor)
  const baseColor = hsvToRgb(originBase.h, getNewSaturation(6), originBase.v)
  const baseSaturation = rgbToHsv(baseColor).s
  const step = Math.ceil((baseSaturation - 9) / 4)
  const step1to5 = Math.ceil((100 - baseSaturation) / 5)

  function getNewSaturation(currentIndex: number) {
    if (currentIndex < 6) {
      return baseSaturation + (6 - currentIndex) * step1to5
    }

    if (currentIndex === 6) {
      if (originBase.h >= 0 && originBase.h < 50) {
        return originBase.s - 15
      }
      if (originBase.h >= 50 && originBase.h < 191) {
        return originBase.s - 20
      }
      return originBase.s - 15
    }

    return baseSaturation - step * (currentIndex - 6)
  }

  const paletteColor = hsvToRgb(rgbToHsv(lightColor).h, getNewSaturation(index), rgbToHsv(lightColor).v)
  return rgbToHex(paletteColor)
}

function extractNumericChannel(value: unknown): number | null {
  if (typeof value === 'number') {
    return value
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : null
  }

  if (value && typeof value === 'object') {
    const nested = value as { value?: unknown; toCSS?: () => string }

    if (typeof nested.value === 'number') {
      return nested.value
    }

    if (typeof nested.value === 'string' && nested.value.trim() !== '') {
      const parsed = Number(nested.value)
      return Number.isFinite(parsed) ? parsed : null
    }

    if (typeof nested.toCSS === 'function') {
      const parsed = Number(nested.toCSS())
      return Number.isFinite(parsed) ? parsed : null
    }
  }

  return null
}

function extractRgbChannels(value: unknown): RgbColor | null {
  if (!Array.isArray(value) || value.length < 3) {
    return null
  }

  const channels = value.map((channel) => extractNumericChannel(channel))
  if (channels.some((channel) => channel === null)) {
    return null
  }

  return {
    r: channels[0] as number,
    g: channels[1] as number,
    b: channels[2] as number,
  }
}

function resolveLessColor(color: { rgb?: unknown; value?: unknown; toCSS?: () => string }) {
  const rgb = extractRgbChannels(color.rgb)
  if (rgb) {
    return rgbToHex(rgb)
  }

  if (Array.isArray(color.value)) {
    const nestedRgb = extractRgbChannels(color.value)
    if (nestedRgb) {
      return rgbToHex(nestedRgb)
    }
  }

  if (typeof color.value === 'string') {
    const normalized = color.value.trim()
    if (/^#/.test(normalized)) return normalizeHexColor(normalized)

    const channels = normalized.match(/\d+(?:\.\d+)?/g)
    if (channels && channels.length >= 3) {
      return rgbToHex({
        r: Number(channels[0]),
        g: Number(channels[1]),
        b: Number(channels[2]),
      })
    }

    return normalizeHexColor(normalized)
  }

  if (typeof color.toCSS === 'function') {
    const rendered = color.toCSS().trim()
    const channels = rendered.match(/\d+(?:\.\d+)?/g)
    if (channels && channels.length >= 3) {
      return rgbToHex({
        r: Number(channels[0]),
        g: Number(channels[1]),
        b: Number(channels[2]),
      })
    }

    return normalizeHexColor(rendered)
  }

  throw new Error(`Unsupported color value: ${String(color.value)}`)
}

function extractVendorDeclarations(source: string) {
  return Array.from(source.matchAll(VENDOR_DECLARATION_RE)).map((match) => ({
    name: match.groups?.name ?? '',
    value: (match.groups?.value ?? '').trim(),
  }))
}

function normalizeResolvedValue(value: string) {
  const trimmed = value.trim()
  return trimmed.replace(/\s+/g, ' ')
}

function formatRgbChannelsValue(value: string) {
  const normalized = normalizeResolvedValue(value)

  if (/^#/.test(normalized)) {
    const { r, g, b } = hexToRgb(normalized)
    return `${r}, ${g}, ${b}`
  }

  const channels = normalized.match(/-?\d+(?:\.\d+)?/g)
  if (channels && channels.length >= 3) {
    return channels.slice(0, 3).join(', ')
  }

  return normalized
}

function formatRgbValue(value: string) {
  const normalized = normalizeResolvedValue(value)

  if (/^#/.test(normalized)) {
    const { r, g, b } = hexToRgb(normalized)
    return `rgb(${r}, ${g}, ${b})`
  }

  const channels = normalized.match(/-?\d+(?:\.\d+)?/g)
  if (channels && channels.length >= 3) {
    return `rgb(${channels.slice(0, 3).join(', ')})`
  }

  return normalized
}

function formatRgbaValue(colorValue: string, alphaValue: string) {
  const color = normalizeResolvedValue(colorValue)
  const alpha = alphaValue.trim().endsWith('%')
    ? Number.parseFloat(alphaValue) / 100
    : Number(alphaValue.trim())

  if (/^#/.test(color)) {
    const { r, g, b } = hexToRgb(color)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  }

  const channels = color.match(/-?\d+(?:\.\d+)?/g)
  if (channels && channels.length >= 3) {
    return `rgba(${channels.slice(0, 3).join(', ')}, ${alpha})`
  }

  return `rgba(${color}, ${alpha})`
}

function evaluateArithmetic(expression: string) {
  const normalized = normalizeResolvedValue(expression)
  if (!ARITHMETIC_RE.test(normalized)) {
    return normalized
  }

  const result = Function(`"use strict"; return (${normalized})`)()
  return typeof result === 'number' && Number.isFinite(result) ? String(result) : normalized
}

function splitTopLevelArgs(value: string) {
  const args: string[] = []
  let depth = 0
  let quote: "'" | '"' | null = null
  let start = 0

  for (let i = 0; i < value.length; i += 1) {
    const char = value[i]

    if (quote) {
      if (char === '\\') {
        i += 1
        continue
      }
      if (char === quote) quote = null
      continue
    }

    if (char === "'" || char === '"') {
      quote = char
      continue
    }

    if (char === '(') {
      depth += 1
      continue
    }

    if (char === ')') {
      depth -= 1
      continue
    }

    if (char === ',' && depth === 0) {
      args.push(value.slice(start, i).trim())
      start = i + 1
    }
  }

  const tail = value.slice(start).trim()
  if (tail.length > 0) args.push(tail)

  return args
}

function resolveExpression(expression: string, resolveKey: (name: string) => string): string {
  const normalized = expression.trim().replace(VENDOR_PREFIX_REF_RE, '--u-$1')
  if (!normalized) return normalized

  const paletteMatch = COLOR_PALETTE_RE.exec(normalized)
  if (paletteMatch) {
    const isDark = Boolean(paletteMatch[1])
    const origin = resolveExpression(paletteMatch[2], resolveKey)
    const index = Number(paletteMatch[3])
    return isDark ? generatePaletteDark(origin, index) : generatePalette(origin, index)
  }

  const rgbMatch = RGB_RE.exec(normalized)
  if (rgbMatch) {
    const rgbArgs = splitTopLevelArgs(rgbMatch[1])
    if (rgbArgs.length === 1) {
      return formatRgbValue(resolveExpression(rgbArgs[0], resolveKey))
    }
    if (rgbArgs.length === 2) {
      return formatRgbaValue(resolveExpression(rgbArgs[0], resolveKey), resolveExpression(rgbArgs[1], resolveKey))
    }
    if (rgbArgs.length === 3) {
      return formatRgbValue(rgbArgs.map((arg) => resolveExpression(arg, resolveKey)).join(', '))
    }
    if (rgbArgs.length === 4) {
      const colorValue = rgbArgs
        .slice(0, 3)
        .map((arg) => resolveExpression(arg, resolveKey))
        .join(', ')
      return formatRgbaValue(colorValue, resolveExpression(rgbArgs[3], resolveKey))
    }
    return formatRgbValue(resolveExpression(rgbMatch[1], resolveKey))
  }

  const rgbaMatch = RGBA_RE.exec(normalized)
  if (rgbaMatch) {
    const rgbaArgs = splitTopLevelArgs(rgbaMatch[1])
    if (rgbaArgs.length === 2) {
      return formatRgbaValue(resolveExpression(rgbaArgs[0], resolveKey), resolveExpression(rgbaArgs[1], resolveKey))
    }
    if (rgbaArgs.length === 4) {
      const colorValue = rgbaArgs
        .slice(0, 3)
        .map((arg) => resolveExpression(arg, resolveKey))
        .join(', ')
      return formatRgbaValue(colorValue, resolveExpression(rgbaArgs[3], resolveKey))
    }
    return formatRgbaValue(resolveExpression(rgbaMatch[1], resolveKey), '1')
  }

  const fadeMatch = FADE_RE.exec(normalized)
  if (fadeMatch) {
    const fadeArgs = splitTopLevelArgs(fadeMatch[1])
    if (fadeArgs.length !== 2) {
      throw new Error(`Unsupported fade() expression: ${normalized}`)
    }
    return formatRgbaValue(resolveExpression(fadeArgs[0], resolveKey), resolveExpression(fadeArgs[1], resolveKey))
  }

  const replaced = normalized
    .replace(VAR_REF_RE, (_, name: string) => resolveKey(normalizeReferenceName(name)))
    .replace(AT_REF_RE, (_, name: string) => resolveKey(normalizeReferenceName(name)))

  if (ARITHMETIC_RE.test(replaced)) {
    return evaluateArithmetic(replaced)
  }

  return normalizeResolvedValue(replaced)
}

async function buildBaseValues() {
  if (!baseValuesPromise) {
    baseValuesPromise = (async () => {
      const readDeclarations = (path: string) => {
        if (!existsSync(path)) return [] as ReturnType<typeof extractVendorDeclarations>
        return extractVendorDeclarations(readFileSync(path, 'utf8'))
      }

      const declarations = [
        ...readDeclarations(VENDOR_COLOR_SOURCE),
        ...readDeclarations(VENDOR_COLOR_VARIABLES_SOURCE),
        ...readDeclarations(VENDOR_THEME_SOURCE),
        ...readDeclarations(VENDOR_THEME_VARIABLES_SOURCE),
      ]

      const rawValues: Record<string, string> = {}
      for (const declaration of declarations) {
        if (!(declaration.name in rawValues)) {
          rawValues[declaration.name] = declaration.value
        }
      }
      const resolved = new Map<string, string>()
      const resolving = new Set<string>()

      const resolveKey = (name: string): string => {
        const normalizedName = normalizeReferenceName(name)
        if (resolved.has(normalizedName)) {
          return resolved.get(normalizedName) as string
        }

        const raw = rawValues[normalizedName]
        if (raw == null) {
          throw new Error(`Missing base token: ${normalizedName}`)
        }

        if (resolving.has(normalizedName)) {
          throw new Error(`Circular base token reference: ${normalizedName}`)
        }

        resolving.add(normalizedName)
        const resolvedValue = resolveExpression(raw, (nestedName) => {
          if (nestedName === normalizedName && resolved.has(nestedName)) {
            return resolved.get(nestedName) as string
          }
          return resolveKey(nestedName)
        })
        resolving.delete(normalizedName)

        const normalized = normalizeResolvedValue(resolvedValue)
        resolved.set(normalizedName, normalized)
        return normalized
      }

      for (const name of Object.keys(rawValues)) {
        resolveKey(name)
      }

      return Object.fromEntries(resolved.entries())
    })()
  }

  return baseValuesPromise
}

function buildResolvedTheme(theme: TokenMap, baseValues: TokenMap) {
  const rawValues = { ...baseValues, ...theme }
  const resolved = new Map<string, string>()
  const resolving = new Set<string>()

  const resolveKey = (name: string): string => {
    const normalizedName = normalizeReferenceName(name)
    if (resolved.has(normalizedName)) {
      return resolved.get(normalizedName) as string
    }

    const raw = rawValues[normalizedName]
    if (raw == null) {
      throw new Error(`Missing token: ${normalizedName}`)
    }

    if (resolving.has(normalizedName)) {
      if (Object.prototype.hasOwnProperty.call(baseValues, normalizedName)) {
        return baseValues[normalizedName]
      }
      throw new Error(`Circular token reference: ${normalizedName}`)
    }

    resolving.add(normalizedName)
    const resolvedValue = resolveExpression(raw, (nestedName) => {
      if (nestedName === normalizedName && Object.prototype.hasOwnProperty.call(baseValues, nestedName)) {
        return baseValues[nestedName]
      }
      return resolveKey(nestedName)
    })
    resolving.delete(normalizedName)

    const normalized = normalizeResolvedValue(resolvedValue)
    resolved.set(normalizedName, normalized)
    return normalized
  }

  for (const name of Object.keys(theme)) {
    resolveKey(name)
  }

  return Object.fromEntries(resolved.entries())
}

function buildOutputBlock(selector: string, values: TokenMap) {
  return serializeBlock(
    selector,
    Object.keys(values)
      .sort((left, right) => left.localeCompare(right))
      .map((key) => {
        const normalizedKey = normalizeReferenceName(key)
        const outputValue = /^blue-\d+$/.test(normalizedKey) ? formatRgbChannelsValue(values[key]) : values[key]
        return `${toCssVarName(normalizedKey)}: ${outputValue};`
      })
  )
}

export async function buildThemeCss() {
  const baseValues = await buildBaseValues()
  const lightValues = buildResolvedTheme({ ...lightTheme, ...legacyAliasMap }, baseValues)
  const darkValues = buildResolvedTheme(darkTheme, baseValues)

  return [buildOutputBlock(':root', lightValues), buildOutputBlock(DARK_THEME_SELECTOR, darkValues)].join('\n')
}
