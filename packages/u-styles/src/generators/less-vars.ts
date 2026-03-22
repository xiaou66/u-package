import { buildThemeCss } from './css-vars'

// Less can consume raw CSS variable declarations. Keeping the output identical
// avoids maintaining two parallel generators.
export function buildThemeLess() {
  return buildThemeCss()
}

