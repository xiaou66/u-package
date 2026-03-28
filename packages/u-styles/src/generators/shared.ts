import { normalizeUpstreamName } from '../upstream/normalize-name'

export function serializeBlock(selector: string, lines: string[]) {
  const body = lines.map((line) => `  ${line}`).join('\n')
  return `${selector} {\n${body}\n}\n`
}

export function toCssVarName(tokenKey: string) {
  return `--u-${tokenKey}`
}

const VENDOR_CSS_VAR_REF_RE = /var\(\s*~?\s*'@\{(?:upstream-cssvars-prefix|upstream-vars-prefix)\}-(?<name>[a-z0-9-]+)'\s*\)/gi
const CSS_VAR_REF_RE = /var\(\s*--(?<name>u-[a-z0-9-]+|[a-z0-9-]+)\s*\)/gi
const LESS_VAR_DECLARATION_RE =
  /^\s*@(?<name>[a-z0-9-]+)\s*:\s*(?<value>[\s\S]*?);\s*(?:(?:\/\/.*)|(?:\/\*[\s\S]*?\*\/))?\s*$/gim

function normalizeLessReferences(value: string) {
  return value
    .replace(VENDOR_CSS_VAR_REF_RE, (_, name: string) => `@${name}`)
    .replace(CSS_VAR_REF_RE, (_, name: string) => {
      const rawName = name.startsWith('u-') ? name.slice(2) : name
      return `@${normalizeUpstreamName(rawName)}`
    })
}

export function normalizeLessValue(value: string) {
  return normalizeLessReferences(value).replace(/\s+/g, ' ').trim()
}

export function serializeVar(name: string, value: string) {
  return `${name}: ${normalizeLessReferences(value)};`
}

export interface LessDeclaration {
  name: string
  value: string
}

export function extractLessDeclarations(source: string): LessDeclaration[] {
  return Array.from(source.matchAll(LESS_VAR_DECLARATION_RE)).map((match) => ({
    name: match.groups?.name ?? '',
    value: (match.groups?.value ?? '').trim(),
  }))
}

export function formatLessPrelude(source: string) {
  return extractLessDeclarations(source)
    .map((declaration) => serializeVar(`@${declaration.name}`, declaration.value))
    .join('\n')
}

export function formatResolvedDeclaration(name: string, value: string) {
  return serializeVar(name, value)
}
