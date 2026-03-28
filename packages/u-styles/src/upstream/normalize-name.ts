const DIRECT_PASS_PREFIXES = [
  'red-',
  'gray-',
  'green-',
  'orange-',
  'orangered-',
  'gold-',
  'yellow-',
  'lime-',
  'cyan-',
  'purple-',
  'pinkpurple-',
  'magenta-',
  'color-',
  'size-',
  'spacing-',
  'font-size-',
  'font-weight-',
  'transition-',
  'z-index-',
] as const

export function normalizeUpstreamName(name: string) {
  if (name.startsWith('upstreamblue-')) return name.replace(/^upstreamblue-/, 'blue-')
  if (name.startsWith('blue-')) return name.replace(/^blue-/, 'skyblue-')
  if (DIRECT_PASS_PREFIXES.some((prefix) => name.startsWith(prefix))) return name
  return name
}
