# u-styles Usage Guide

## Metadata
- Package: `@xiaou66/u-styles`
- Doc: `usage`
- Audience: AI agents, engineers
- Purpose: show the supported ways to consume tokens, CSS, Less, and runtime helpers
- Source of truth: `u-package/packages/u-styles/src/`
- Related files:
  - `u-package/packages/u-styles/package.json`
  - `u-package/packages/u-styles/src/index.ts`
  - `u-package/packages/u-styles/src/tokens.ts`
  - `u-package/packages/u-styles/src/runtime/index.ts`
  - `u-package/packages/u-styles/src/themes/index.ts`
- Last updated: `2026-03-22`

## Quick Start
- Use `@xiaou66/u-styles` for TS token access.
- Use `@xiaou66/u-styles/theme.css` for global CSS variables.
- Use `@xiaou66/u-styles/theme.less` only for Less-based consumers.
- Use `@xiaou66/u-styles/runtime` for `applyTheme`.

## Rules
- Prefer package exports over relative imports.
- Prefer semantic tokens over primitive palettes when writing app code.
- Treat `legacyAliasMap` as a migration bridge, not the preferred long-term API.
- Do not import legacy Less files directly from consumers.

## TS Usage

Use the main entry for the common shared objects:

```ts
import { primitives, lightTheme, darkTheme, applyTheme } from '@xiaou66/u-styles'
import { semanticKeys, legacyAliasMap } from '@xiaou66/u-styles/tokens'
import type { ThemeContract } from '@xiaou66/u-styles/tokens'
```

Use the token subpath when you need the full token surface:

```ts
import { primitives, lightTheme, darkTheme, semanticKeys, legacyAliasMap } from '@xiaou66/u-styles/tokens'
import type { ThemeContract } from '@xiaou66/u-styles/tokens'
```

Use the runtime subpath when you only need theme switching:

```ts
import { applyTheme } from '@xiaou66/u-styles/runtime'

applyTheme('dark')
```

Typical pattern:

```ts
import { lightTheme } from '@xiaou66/u-styles/tokens'

// Use semantic values in your app-level theme extension.
const appTheme = {
  ...lightTheme,
  surface: {
    ...lightTheme.surface,
    page: 'var(--u-surface-page)',
  },
}
```

Correct examples:
- `import { applyTheme } from '@xiaou66/u-styles/runtime'`
- `import { semanticKeys } from '@xiaou66/u-styles/tokens'`
- `import type { ThemeContract } from '@xiaou66/u-styles/tokens'`

Forbidden examples:
- `import { applyTheme } from './runtime'`
- `import { semanticKeys } from './tokens'`
- `import '@xiaou66/u-styles/src/runtime'`

## CSS Usage

Import the generated CSS asset once at app bootstrap:

```ts
import '@xiaou66/u-styles/theme.css'
```

Then consume variables in styles:

```css
.card {
  color: var(--u-text-primary);
  background: var(--u-surface-page);
  border-radius: var(--u-radius-md);
}
```

Notes:
- The generated CSS includes light values under `:root`.
- Dark values are activated with `html[theme-mode="dark"]` or `html.dark`.
- Legacy aliases are included for migration compatibility.

## Less Usage

Use the generated Less entry only when your stack still relies on Less imports:

```less
@import "@xiaou66/u-styles/theme.less";

.card {
  color: var(--u-text-primary);
  background: var(--u-surface-page);
}
```

Notes:
- The Less output mirrors the generated CSS variable declarations.
- Do not treat Less as the source of truth.

## Runtime Usage

Use the runtime helper to toggle the theme selector:

```ts
import { applyTheme } from '@xiaou66/u-styles/runtime'

applyTheme('dark')
applyTheme('light')
```

Advanced usage:

```ts
import { applyTheme } from '@xiaou66/u-styles/runtime'

const target = document.querySelector('html')

if (target) {
  applyTheme('dark', { target })
}
```

## Common Patterns
- Use `lightTheme` and `darkTheme` as the shared theme contract values.
- Use `semanticKeys` when you need to build app-side guards or mapping tables.
- Use `legacyAliasMap` only during migration or compatibility debugging.
- Prefer semantic variable names such as `--u-surface-page` and `--u-text-primary`.

## Common Mistakes
- Importing from relative paths instead of package exports.
- Defining new shared token names in legacy Less files.
- Using old names such as `--u-bg-color-*` as the canonical API.
- Copying theme values into downstream packages instead of consuming `u-styles`.

## Related Files
- `u-package/packages/u-styles/docs/index.md`
- `u-package/packages/u-styles/docs/ai-collaboration.md`
- `u-package/packages/u-styles/docs/update-flow.md`
- `u-package/packages/u-styles/src/themes/contract.ts`
- `u-package/packages/u-styles/src/themes/legacy-aliases.ts`
