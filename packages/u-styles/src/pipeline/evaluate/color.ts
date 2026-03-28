export interface RgbColor {
  r: number
  g: number
  b: number
}

export interface RgbaColor extends RgbColor {
  a?: number
}

interface HsvColor {
  h: number
  s: number
  v: number
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function normalizeByte(value: number) {
  return Math.round(clamp(value, 0, 255))
}

function normalizeHexColor(hex: string) {
  return `#${hex.slice(1).toLowerCase()}`
}

function toHexByte(value: number) {
  return normalizeByte(value).toString(16).padStart(2, '0')
}

function parseHexColor(value: string): RgbaColor | null {
  const match = /^#([0-9a-f]{3,8})$/i.exec(value.trim())
  if (!match) return null

  const hex = match[1]
  if (hex.length === 3 || hex.length === 4) {
    const [r, g, b, a] = hex.split('').map((item) => `${item}${item}`)
    return {
      r: Number.parseInt(r, 16),
      g: Number.parseInt(g, 16),
      b: Number.parseInt(b, 16),
      a: a ? Number.parseInt(a, 16) / 255 : undefined,
    }
  }

  if (hex.length === 6 || hex.length === 8) {
    const r = Number.parseInt(hex.slice(0, 2), 16)
    const g = Number.parseInt(hex.slice(2, 4), 16)
    const b = Number.parseInt(hex.slice(4, 6), 16)
    const a = hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : undefined

    return { r, g, b, a }
  }

  return null
}

function parseRgbColor(value: string): RgbaColor | null {
  const match = /^rgba?\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)(?:\s*,\s*(-?\d+(?:\.\d+)?))?\s*\)$/i.exec(
    value.trim()
  )
  if (!match) return null

  const [, r, g, b, a] = match

  return {
    r: normalizeByte(Number(r)),
    g: normalizeByte(Number(g)),
    b: normalizeByte(Number(b)),
    a: a === undefined ? undefined : clamp(Number(a), 0, 1),
  }
}

export function parseColor(value: string): RgbaColor | null {
  return parseHexColor(value) ?? parseRgbColor(value)
}

function rgbToHsv(color: RgbColor): HsvColor {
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

  const s = max === 0 ? 0 : (delta / max) * 100
  const v = max * 100

  return { h, s, v }
}

function hsvToRgbFloat(color: HsvColor): RgbColor {
  const h = ((color.h % 360) + 360) % 360
  const s = clamp(color.s, 0, 100) / 100
  const v = clamp(color.v, 0, 100) / 100
  const c = v * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = v - c

  let r = 0
  let g = 0
  let b = 0

  if (h < 60) {
    r = c
    g = x
  } else if (h < 120) {
    r = x
    g = c
  } else if (h < 180) {
    g = c
    b = x
  } else if (h < 240) {
    g = x
    b = c
  } else if (h < 300) {
    r = x
    b = c
  } else {
    r = c
    b = x
  }

  return {
    r: (r + m) * 255,
    g: (g + m) * 255,
    b: (b + m) * 255,
  }
}

function formatRgbColor(color: RgbaColor) {
  const r = normalizeByte(color.r)
  const g = normalizeByte(color.g)
  const b = normalizeByte(color.b)

  if (color.a === undefined || color.a === 1) {
    return `rgb(${r}, ${g}, ${b})`
  }

  return `rgba(${r}, ${g}, ${b}, ${trimNumber(color.a)})`
}

function trimNumber(value: number) {
  const normalized = Number(value.toFixed(4))
  return Number.isInteger(normalized) ? String(normalized) : String(normalized)
}

function toRgbColor(value: string) {
  const color = parseColor(value)
  if (!color) {
    throw new Error(`Unable to interpret "${value}" as a color.`)
  }

  return color
}

function toHexColor(value: string) {
  const color = toRgbColor(value)
  return `#${toHexByte(color.r)}${toHexByte(color.g)}${toHexByte(color.b)}`
}

export function formatColorAsRgb(value: string) {
  return formatRgbColor(toRgbColor(value))
}

export function formatColorAsRgba(value: string, alpha: number) {
  const color = toRgbColor(value)
  return formatRgbColor({
    ...color,
    a: clamp(alpha, 0, 1),
  })
}

export function formatRgbChannels(r: number, g: number, b: number, alpha?: number) {
  return formatRgbColor({
    r,
    g,
    b,
    a: alpha,
  })
}

function getPaletteHue(h: number, isLight: boolean, index: number) {
  const hueStep = 2
  let hue

  if (h >= 60 && h <= 240) {
    hue = isLight ? h - hueStep * index : h + hueStep * index
  } else {
    hue = isLight ? h + hueStep * index : h - hueStep * index
  }

  if (hue < 0) {
    hue += 360
  } else if (hue >= 360) {
    hue -= 360
  }

  return Math.round(hue)
}

function getPaletteSaturation(s: number, isLight: boolean, index: number) {
  const maxSaturationStep = 100
  const minSaturationStep = 9

  if (isLight) {
    return s <= minSaturationStep ? s : s - ((s - minSaturationStep) / 5) * index
  }

  return s + ((maxSaturationStep - s) / 4) * index
}

function getPaletteValue(v: number, isLight: boolean, index: number) {
  const maxValue = 100
  const minValue = 30

  if (isLight) {
    return v + ((maxValue - v) / 5) * index
  }

  return v <= minValue ? v : v - ((v - minValue) / 4) * index
}

export function colorPalette(originColor: string, step: number) {
  const color = toRgbColor(originColor)
  const hsv = rgbToHsv(color)

  if (step === 6) {
    return normalizeHexColor(toHexColor(originColor))
  }

  const isLight = step < 6
  const index = isLight ? 6 - step : step - 6
  const ret = hsvToRgbFloat({
    h: getPaletteHue(hsv.h, isLight, index),
    s: getPaletteSaturation(hsv.s, isLight, index),
    v: getPaletteValue(hsv.v, isLight, index),
  })

  return `#${toHexByte(ret.r)}${toHexByte(ret.g)}${toHexByte(ret.b)}`
}

export function colorPaletteDark(originColor: string, step: number) {
  const originBaseColor = toRgbColor(originColor)
  const originBaseHsv = rgbToHsv(originBaseColor)
  const lightColor = toRgbColor(colorPalette(originColor, 10 - step + 1))

  function getSeedSaturation() {
    if (originBaseHsv.h >= 0 && originBaseHsv.h < 50) {
      return originBaseHsv.s - 15
    }
    if (originBaseHsv.h >= 50 && originBaseHsv.h < 191) {
      return originBaseHsv.s - 20
    }
    if (originBaseHsv.h >= 191 && originBaseHsv.h <= 360) {
      return originBaseHsv.s - 15
    }

    return originBaseHsv.s
  }

  function getNewSaturation(index: number) {
    const baseColor = hsvToRgbFloat({
      h: originBaseHsv.h,
      s: getSeedSaturation(),
      v: originBaseHsv.v,
    })
    const baseSaturation = rgbToHsv(baseColor).s
    const stepValue = Math.ceil((baseSaturation - 9) / 4)
    const step1to5 = Math.ceil((100 - baseSaturation) / 5)

    if (index < 6) {
      return baseSaturation + (6 - index) * step1to5
    }

    if (index === 6) {
      if (originBaseHsv.h >= 0 && originBaseHsv.h < 50) {
        return originBaseHsv.s - 15
      }
      if (originBaseHsv.h >= 50 && originBaseHsv.h < 191) {
        return originBaseHsv.s - 20
      }
      if (originBaseHsv.h >= 191 && originBaseHsv.h <= 360) {
        return originBaseHsv.s - 15
      }
    }

    return baseSaturation - stepValue * (index - 6)
  }

  const retColor = hsvToRgbFloat({
    h: rgbToHsv(lightColor).h,
    s: getNewSaturation(step),
    v: rgbToHsv(lightColor).v,
  })

  return `#${toHexByte(retColor.r)}${toHexByte(retColor.g)}${toHexByte(retColor.b)}`
}
