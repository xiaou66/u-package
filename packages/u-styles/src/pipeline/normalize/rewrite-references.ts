import { normalizeTokenName } from './name-rules'

function rewriteCssReference(rawName: string) {
  if (rawName.startsWith('u-')) return `--${rawName}`
  return `--u-${normalizeTokenName(rawName)}`
}

function rewriteLessReference(rawName: string) {
  if (rawName.startsWith('u-')) return `@${rawName}`
  return `@u-${normalizeTokenName(rawName)}`
}

export function rewriteReferences(value: string) {
  return value
    .replace(/--([a-z0-9-]+)/gi, (_, rawName: string) => rewriteCssReference(rawName.trim()))
    .replace(/@(?!(?:\{))([a-z0-9-]+)/gi, (_, rawName: string) => rewriteLessReference(rawName.trim()))
}
