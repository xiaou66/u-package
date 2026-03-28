export function normalizeTokenName(name: string) {
  if (name.startsWith('upstreamblue-')) return name.replace(/^upstreamblue-/, 'blue-')
  if (name.startsWith('blue-')) return name.replace(/^blue-/, 'skyblue-')
  return name
}
