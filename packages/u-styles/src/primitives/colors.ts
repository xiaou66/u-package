import { upstreamDarkTokens, upstreamLightTokens } from '../generated/source-tokens'

type Scale = readonly [
  '',
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
]

function buildScale(map: Record<string, string>, name: string): Scale {
  return [
    '',
    map[`${name}-1`] ?? '',
    map[`${name}-2`] ?? '',
    map[`${name}-3`] ?? '',
    map[`${name}-4`] ?? '',
    map[`${name}-5`] ?? '',
    map[`${name}-6`] ?? '',
    map[`${name}-7`] ?? '',
    map[`${name}-8`] ?? '',
    map[`${name}-9`] ?? '',
    map[`${name}-10`] ?? '',
  ]
}

const paletteNames = [
  'red',
  'gray',
  'green',
  'skyblue',
  'blue',
  'orange',
  'orangered',
  'gold',
  'yellow',
  'lime',
  'cyan',
  'pinkpurple',
  'magenta',
  'purple',
] as const

type PaletteName = (typeof paletteNames)[number]

export const colors = Object.fromEntries(
  paletteNames.map((name) => [name, buildScale(upstreamLightTokens as Record<string, string>, name)])
) as Record<PaletteName, Scale>

export const colorsDark = Object.fromEntries(
  paletteNames.map((name) => [name, buildScale(upstreamDarkTokens as Record<string, string>, name)])
) as Record<PaletteName, Scale>
