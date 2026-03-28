import { upstreamLightTokens } from '../generated/source-tokens'

export const shadow = {
  sm: upstreamLightTokens['shadow1-down'] ?? '0 2px 5px rgba(0, 0, 0, 0.1)',
  lg: upstreamLightTokens['shadow3-down'] ?? '0 8px 20px rgba(0, 0, 0, 0.1)',
} as const
