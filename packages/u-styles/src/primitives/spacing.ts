import { upstreamLightTokens } from '../generated/source-tokens'

export const spacing = {
  1: upstreamLightTokens['spacing-1'] ?? '2px',
  2: upstreamLightTokens['spacing-2'] ?? '4px',
  3: upstreamLightTokens['spacing-3'] ?? '6px',
  4: upstreamLightTokens['spacing-4'] ?? '8px',
  5: upstreamLightTokens['spacing-5'] ?? '10px',
  6: upstreamLightTokens['spacing-6'] ?? '12px',
  7: upstreamLightTokens['spacing-7'] ?? '16px',
  8: upstreamLightTokens['spacing-8'] ?? '20px',
} as const
