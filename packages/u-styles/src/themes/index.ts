import type { ThemeContract } from './contract'
import { legacyAliasMap } from './legacy-aliases'
import { darkTheme } from './dark'
import { lightTheme } from './light'
import { tokenGroups } from '../generated/source-tokens'

export const semanticKeys = tokenGroups

export { legacyAliasMap, lightTheme, darkTheme }
export type { ThemeContract }
