import type { TokenIr, TokenIrEdge, TokenIrError, TokenIrNode, TokenSource } from './types'
import { readSources, type ReadSourcesOptions } from '../input/read-sources'

const DECLARATION_RE = /^\s*--(?<name>[a-z0-9-]+)\s*:\s*(?<value>[\s\S]*?);\s*(?:(?:\/\/.*)|(?:\/\*[\s\S]*?\*\/))?\s*$/gm
const CSS_REFERENCE_RE = /--(?<name>[a-z0-9-]+)/gi
const LESS_REFERENCE_RE = /@(?!(?:\{))(?<name>[a-z0-9-]+)/gi

function normalizeTokenName(name: string) {
  return name.startsWith('u-') ? name.slice(2) : name
}

function extractDeps(value: string) {
  const deps = new Set<string>()

  for (const match of value.matchAll(CSS_REFERENCE_RE)) {
    const name = match.groups?.name?.trim()
    if (name) deps.add(normalizeTokenName(name))
  }

  for (const match of value.matchAll(LESS_REFERENCE_RE)) {
    const name = match.groups?.name?.trim()
    if (name) deps.add(normalizeTokenName(name))
  }

  return [...deps]
}

function createEmptyInputIr(): TokenIr {
  return {
    nodes: [],
    edges: [],
    errors: [
      {
        code: 'EMPTY_INPUT',
        message: 'No token sources were provided.',
      },
    ],
  }
}

export function buildIrFromSources(sources: TokenSource[]): TokenIr {
  if (sources.length === 0) return createEmptyInputIr()

  const nodeMap = new Map<string, TokenIrNode>()

  for (const source of sources) {
    for (const match of source.text.matchAll(DECLARATION_RE)) {
      const rawName = match.groups?.name?.trim()
      if (!rawName) continue

      const id = normalizeTokenName(rawName)
      const value = (match.groups?.value ?? '').trim()
      const deps = extractDeps(value)
      const existing = nodeMap.get(id)

      if (existing) {
        existing.value = value
        existing.sources.push(source.path)
        existing.deps = [...new Set([...existing.deps, ...deps])]
        continue
      }

      nodeMap.set(id, {
        id,
        value,
        deps,
        sources: [source.path],
      })
    }
  }

  const edges: TokenIrEdge[] = []
  const errors: TokenIrError[] = []
  const edgeKeys = new Set<string>()

  for (const node of nodeMap.values()) {
    for (const dep of node.deps) {
      if (!nodeMap.has(dep)) {
        errors.push({
          code: 'UNRESOLVED_REFERENCE',
          message: `${node.id} references missing token ${dep}.`,
          token: node.id,
          ref: dep,
          source: node.sources[0],
        })
        continue
      }

      const key = `${node.id}->${dep}`
      if (edgeKeys.has(key)) continue
      edgeKeys.add(key)
      edges.push({ from: node.id, to: dep })
    }
  }

  return {
    nodes: [...nodeMap.values()],
    edges,
    errors,
  }
}

export async function buildIr(options: ReadSourcesOptions = {}): Promise<TokenIr> {
  return buildIrFromSources(await readSources(options))
}
