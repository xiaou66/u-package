import { businessDarkTokens, businessLightTokens, upstreamDarkTokens, upstreamLightTokens } from '../generated/source-tokens'
import type { ThemeContract } from './contract'

export const lightTheme: ThemeContract = {
  ...upstreamDarkTokens,
  ...businessDarkTokens,
  ...upstreamLightTokens,
  ...businessLightTokens,
}
