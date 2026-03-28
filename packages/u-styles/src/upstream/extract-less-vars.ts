const LESS_VAR_RE = /^\s*@(?<name>[a-z0-9-]+)\s*:\s*(?<value>.+?);\s*$/gim
const CSS_VAR_RE = /--(?<name>[a-z0-9-]+)\s*:\s*(?<value>[^;]+);/gim

interface TokenPair {
  name: string
  value: string
}

export function extractLessVars(source: string): TokenPair[] {
  return Array.from(source.matchAll(LESS_VAR_RE)).map((match) => ({
    name: match.groups?.name ?? '',
    value: (match.groups?.value ?? '').trim(),
  }))
}

export function extractCssVars(source: string): TokenPair[] {
  return Array.from(source.matchAll(CSS_VAR_RE)).map((match) => ({
    name: match.groups?.name ?? '',
    value: (match.groups?.value ?? '').trim(),
  }))
}
