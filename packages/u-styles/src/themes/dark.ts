import { businessDarkTokens, upstreamDarkTokens } from '../generated/source-tokens'
import type { ThemeContract } from './contract'
import { lightTheme } from './light'

export const darkTheme: ThemeContract = {
  ...lightTheme,
  ...upstreamDarkTokens,
  ...businessDarkTokens,
}
