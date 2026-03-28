import { upstreamLightTokens } from '../generated/source-tokens'

export const radius = {
  none: upstreamLightTokens['border-radius-none'] ?? '0',
  sm: upstreamLightTokens['border-radius-small'] ?? '2px',
  md: upstreamLightTokens['border-radius-medium'] ?? '4px',
  lg: upstreamLightTokens['border-radius-large'] ?? '8px',
  full: upstreamLightTokens['border-radius-circle'] ?? '50%',
} as const
