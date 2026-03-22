export function serializeBlock(selector: string, lines: string[]) {
  const body = lines.map((line) => `  ${line}`).join('\n')
  return `${selector} {\n${body}\n}\n`
}

export function toCssVarName(parts: string[]) {
  return `--u-${parts.join('-')}`
}

export function serializeVar(name: string, value: string) {
  return `${name}: ${value};`
}

export function isSelfReferentialAlias(variableName: string, value: string) {
  const normalized = value.trim().replace(/\s+/g, '')
  return normalized === `var(${variableName})`
}

export function flattenLeafEntries(obj: unknown) {
  const out: Array<{ path: string[]; value: string }> = []

  function walk(node: unknown, path: string[]) {
    if (!node || typeof node !== 'object') return
    const record = node as Record<string, unknown>

    for (const key of Object.keys(record).sort()) {
      const next = record[key]
      const nextPath = [...path, key]

      if (next && typeof next === 'object') {
        walk(next, nextPath)
        continue
      }

      out.push({ path: nextPath, value: String(next) })
    }
  }

  walk(obj, [])
  return out
}

