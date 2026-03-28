const REQUIRED_SELECTORS = [':root {', 'html[theme-mode="dark"], html.dark {'] as const
const FORBIDDEN_PATTERNS = [/var\(--u-/i, /var\(--/i, /color-palette/i, /fade\(/i, /if\(/i, /@/]

export interface VerifyOutputInput {
  themeCss: string
  themeLess: string
}

function parseChannels(value: string) {
  return value
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
}

function verifyColorFunctions(label: 'theme.css' | 'theme.less', output: string) {
  const rgbMatches = output.matchAll(/\brgb\(([^)]+)\)/gi)
  for (const match of rgbMatches) {
    const channels = parseChannels(match[1])
    if (channels.length !== 3) {
      throw new Error(`${label} has invalid rgb() channel count: ${match[0]}`)
    }
  }

  const rgbaMatches = output.matchAll(/\brgba\(([^)]+)\)/gi)
  for (const match of rgbaMatches) {
    const channels = parseChannels(match[1])
    if (channels.length !== 4) {
      throw new Error(`${label} has invalid rgba() channel count: ${match[0]}`)
    }

    const alpha = Number(channels[3])
    if (!Number.isFinite(alpha) || alpha < 0 || alpha > 1) {
      throw new Error(`${label} has out-of-range rgba alpha: ${match[0]}`)
    }
  }
}

function verifySingleOutput(label: 'theme.css' | 'theme.less', output: string) {
  if (!output.trim()) {
    throw new Error(`${label} is empty.`)
  }

  for (const selector of REQUIRED_SELECTORS) {
    if (!output.includes(selector)) {
      throw new Error(`${label} is missing required selector: ${selector}`)
    }
  }

  for (const pattern of FORBIDDEN_PATTERNS) {
    if (pattern.test(output)) {
      throw new Error(`${label} contains forbidden pattern: ${pattern}`)
    }
  }

  verifyColorFunctions(label, output)
}

export function verifyOutput({ themeCss, themeLess }: VerifyOutputInput) {
  verifySingleOutput('theme.css', themeCss)
  verifySingleOutput('theme.less', themeLess)
}
