import { colorPalette, colorPaletteDark, formatColorAsRgb, formatColorAsRgba, parseColor } from './color'

export interface EvaluateContext {
  tokens: Record<string, string>
}

type Resolver = (name: string) => string

function createError(message: string) {
  return new Error(`[evaluate] ${message}`)
}

function normalizeReferenceName(rawName: string) {
  const name = rawName.trim()
  return name.startsWith('u-') ? name.slice(2) : name
}

function parseDirectReference(value: string) {
  const trimmed = value.trim()

  const cssMatch = /^--([a-z0-9-]+)$/i.exec(trimmed)
  if (cssMatch) return normalizeReferenceName(cssMatch[1])

  const lessMatch = /^@([a-z0-9-]+)$/i.exec(trimmed)
  if (lessMatch) return normalizeReferenceName(lessMatch[1])

  const braceMatch = /^@\{([a-z0-9-]+)\}$/i.exec(trimmed)
  if (braceMatch) return normalizeReferenceName(braceMatch[1])

  return null
}

function parseFunctionCall(value: string) {
  const text = value.trim()
  const openIndex = text.indexOf('(')
  if (openIndex <= 0 || !text.endsWith(')')) return null

  const name = text.slice(0, openIndex).trim()
  if (!/^[a-z][a-z0-9-]*$/i.test(name)) return null

  let depth = 0
  let quote: "'" | '"' | null = null

  for (let i = openIndex; i < text.length; i += 1) {
    const char = text[i]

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
      if (depth === 0) {
        if (i !== text.length - 1) return null
        return {
          name: name.toLowerCase(),
          args: splitArguments(text.slice(openIndex + 1, i)),
        }
      }
    }
  }

  return null
}

function splitArguments(value: string) {
  const args: string[] = []
  let depth = 0
  let quote: "'" | '"' | null = null
  let chunkStart = 0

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
      args.push(value.slice(chunkStart, i).trim())
      chunkStart = i + 1
    }
  }

  const tail = value.slice(chunkStart).trim()
  if (tail.length > 0) args.push(tail)

  return args
}

function splitTopLevelBinary(value: string, operators: string[]) {
  let depth = 0
  let quote: "'" | '"' | null = null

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

    if (depth !== 0) continue

    for (const operator of operators) {
      if (!value.startsWith(operator, i)) continue
      return {
        left: value.slice(0, i).trim(),
        operator,
        right: value.slice(i + operator.length).trim(),
      }
    }
  }

  return null
}

function isQuotedLiteral(value: string) {
  return /^~?['"].*['"]$/s.test(value.trim())
}

function unquote(value: string) {
  const trimmed = value.trim()
  const body = trimmed.startsWith('~') ? trimmed.slice(1) : trimmed
  const quote = body[0]
  return body.slice(1, -1)
}

function interpolateTemplate(value: string, resolveToken: Resolver) {
  return value.replace(/@\{([a-z0-9-]+)\}/gi, (_, rawName: string) => resolveToken(normalizeReferenceName(rawName)))
}

function evaluateQuotedLiteral(value: string, resolveToken: Resolver) {
  return interpolateTemplate(unquote(value), resolveToken)
}

function parseNumber(value: string) {
  const match = /^(-?(?:\d+|\d*\.\d+))([a-z%]*)$/i.exec(value.trim())
  if (!match) return null

  return {
    value: Number(match[1]),
    unit: match[2] ?? '',
  }
}

function formatNumber(value: number, unit: string) {
  const normalized = Number(value.toFixed(6))
  const text = Number.isInteger(normalized) ? String(normalized) : String(normalized)
  return `${text}${unit}`
}

function evaluateArithmetic(value: string, resolveToken: Resolver) {
  const binary = splitTopLevelBinary(value, ['+', '-'])
  if (!binary) return null

  const left = parseNumber(evaluateExpression(binary.left, resolveToken))
  const right = parseNumber(evaluateExpression(binary.right, resolveToken))

  if (!left || !right) {
    throw createError(`Unsupported arithmetic expression: ${value}`)
  }

  if (left.unit !== right.unit && left.unit !== '' && right.unit !== '') {
    throw createError(`Mismatched units in arithmetic expression: ${value}`)
  }

  const unit = left.unit || right.unit
  const result = binary.operator === '+' ? left.value + right.value : left.value - right.value
  return formatNumber(result, unit)
}

function evaluateCondition(value: string, resolveToken: Resolver) {
  const binary = splitTopLevelBinary(value, ['>=', '<=', '!=', '=', '>', '<'])
  if (!binary) {
    const resolved = evaluateExpression(value, resolveToken)
    if (/^-?(?:\d+|\d*\.\d+)$/.test(resolved)) return Number(resolved) !== 0
    return resolved.length > 0 && resolved !== 'false'
  }

  const left = evaluateExpression(binary.left, resolveToken)
  const right = evaluateExpression(binary.right, resolveToken)
  const leftNumber = parseNumber(left)
  const rightNumber = parseNumber(right)

  if (leftNumber && rightNumber) {
    switch (binary.operator) {
      case '=':
        return leftNumber.value === rightNumber.value
      case '!=':
        return leftNumber.value !== rightNumber.value
      case '>':
        return leftNumber.value > rightNumber.value
      case '<':
        return leftNumber.value < rightNumber.value
      case '>=':
        return leftNumber.value >= rightNumber.value
      case '<=':
        return leftNumber.value <= rightNumber.value
    }
  }

  switch (binary.operator) {
    case '=':
      return left === right
    case '!=':
      return left !== right
    case '>':
      return left > right
    case '<':
      return left < right
    case '>=':
      return left >= right
    case '<=':
      return left <= right
  }
}

function parseAlpha(value: string, resolveToken: Resolver) {
  const resolved = evaluateExpression(value, resolveToken)
  if (resolved.endsWith('%')) {
    return Number(resolved.slice(0, -1)) / 100
  }

  return Number(resolved)
}

function evaluateRgbLike(name: string, args: string[], resolveToken: Resolver) {
  if (args.length === 1) {
    return formatColorAsRgb(evaluateExpression(args[0], resolveToken))
  }

  if (args.length === 2) {
    const color = evaluateExpression(args[0], resolveToken)
    return formatColorAsRgba(color, parseAlpha(args[1], resolveToken))
  }

  if (args.length === 3 || args.length === 4) {
    const channels = args.map((arg) => Number(evaluateExpression(arg, resolveToken)))
    if (channels.some((channel) => Number.isNaN(channel))) {
      throw createError(`Unable to evaluate ${name}(${args.join(', ')})`)
    }

    if (args.length === 3) {
      return formatColorAsRgb(`rgb(${channels.join(', ')})`)
    }

    return `rgba(${channels.slice(0, 3).join(', ')}, ${trimAlpha(channels[3])})`
  }

  throw createError(`Unsupported ${name} expression: ${name}(${args.join(', ')})`)
}

function trimAlpha(value: number) {
  const normalized = Number(value.toFixed(6))
  return Number.isInteger(normalized) ? String(normalized) : String(normalized)
}

function evaluateVar(args: string[], resolveToken: Resolver) {
  if (args.length === 0) {
    throw createError('var() requires at least one argument.')
  }

  return evaluateExpression(args[0], resolveToken)
}

function evaluateFunction(name: string, args: string[], resolveToken: Resolver) {
  switch (name) {
    case 'var':
      return evaluateVar(args, resolveToken)
    case 'color-palette':
      if (args.length !== 2) throw createError(`color-palette() requires 2 arguments.`)
      return colorPalette(evaluateExpression(args[0], resolveToken), Number(evaluateExpression(args[1], resolveToken)))
    case 'color-palette-dark':
      if (args.length !== 2) throw createError(`color-palette-dark() requires 2 arguments.`)
      return colorPaletteDark(
        evaluateExpression(args[0], resolveToken),
        Number(evaluateExpression(args[1], resolveToken))
      )
    case 'rgb':
    case 'rgba':
      return evaluateRgbLike(name, args, resolveToken)
    case 'fade':
      if (args.length !== 2) throw createError(`fade() requires 2 arguments.`)
      return formatColorAsRgba(evaluateExpression(args[0], resolveToken), parseAlpha(args[1], resolveToken))
    case 'if':
      if (args.length !== 3) throw createError(`if() requires 3 arguments.`)
      return evaluateCondition(args[0], resolveToken)
        ? evaluateExpression(args[1], resolveToken)
        : evaluateExpression(args[2], resolveToken)
    default:
      throw createError(`Unsupported function: ${name}`)
  }
}

function resolveReference(value: string, resolveToken: Resolver) {
  const direct = parseDirectReference(value)
  if (direct) return resolveToken(direct)
  return value
}

function createResolver(tokens: Record<string, string>) {
  const cache = new Map<string, string>()
  const resolving = new Set<string>()

  const resolveToken: Resolver = (name: string) => {
    const normalizedName = normalizeReferenceName(name)
    if (cache.has(normalizedName)) return cache.get(normalizedName) as string

    const source = tokens[normalizedName]
    if (source === undefined) {
      throw createError(`Unable to resolve token "${normalizedName}".`)
    }

    if (resolving.has(normalizedName)) {
      throw createError(`Circular token reference detected for "${normalizedName}".`)
    }

    resolving.add(normalizedName)
    try {
      const resolved = evaluateExpression(source, resolveToken)
      cache.set(normalizedName, resolved)
      return resolved
    } finally {
      resolving.delete(normalizedName)
    }
  }

  return resolveToken
}

export function evaluateExpression(value: string, resolveToken: Resolver): string {
  const trimmed = value.trim()
  if (!trimmed) throw createError('Cannot evaluate an empty token value.')

  if (isQuotedLiteral(trimmed)) {
    return evaluateQuotedLiteral(trimmed, resolveToken)
  }

  const functionCall = parseFunctionCall(trimmed)
  if (functionCall) {
    return evaluateFunction(functionCall.name, functionCall.args, resolveToken)
  }

  const directReference = parseDirectReference(trimmed)
  if (directReference) {
    return resolveToken(directReference)
  }

  const arithmetic = evaluateArithmetic(trimmed, resolveToken)
  if (arithmetic !== null) return arithmetic

  const color = parseColor(trimmed)
  if (color) {
    if (color.a !== undefined && color.a !== 1) {
      return `rgba(${color.r}, ${color.g}, ${color.b}, ${trimAlpha(color.a)})`
    }
    return /^#/i.test(trimmed) ? trimmed.toLowerCase() : `rgb(${color.r}, ${color.g}, ${color.b})`
  }

  return trimmed
}

export function evaluateTokenValue(value: string, context: EvaluateContext) {
  return evaluateExpression(value, context.tokens ? createResolver(context.tokens) : createResolver({}))
}

export function evaluateTokenValueWithResolver(value: string, resolveToken: Resolver) {
  return evaluateExpression(value, resolveToken)
}

export function evaluateThemeMap(themeMap: Record<string, string>) {
  const resolveToken = createResolver(themeMap)

  return Object.fromEntries(Object.keys(themeMap).map((key) => [key, resolveToken(key)]))
}

