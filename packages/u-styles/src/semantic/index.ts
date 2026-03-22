import { borderKeys } from './border'
import { fillKeys } from './fill'
import { statusKeys } from './status'
import { surfaceKeys } from './surface'
import { textKeys } from './text'

export const semanticKeys = {
  text: textKeys,
  surface: surfaceKeys,
  fill: fillKeys,
  border: borderKeys,
  status: statusKeys,
} as const

