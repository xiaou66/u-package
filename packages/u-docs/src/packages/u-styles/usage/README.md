# Usage

## Quick Facts
- Package: `@xiaou66/u-styles`
- Site page: `/packages/u-styles/usage/`
- Primary consumers: application code, theme layer code, and runtime theme toggles
- Source of truth: `u-package/packages/u-styles/src/`
- Related entry points: `src/index.ts`, `src/tokens.ts`, `src/runtime/index.ts`, `package.json`

## When to Read This
- Read this page before importing `u-styles` into another package.
- Read it when you need the supported API surface for TS, CSS, Less, or runtime usage.
- Read it before replacing a legacy alias with a canonical token name.

## Source of Truth
- Public usage examples should follow the package exports declared in `package.json`.
- TS token access comes from `src/index.ts` and `src/tokens.ts`.
- Runtime theme switching comes from `src/runtime/index.ts`.
- Generated CSS and Less assets are outputs, not the source surface.

## Related Files
- `u-package/packages/u-styles/package.json`
- `u-package/packages/u-styles/src/index.ts`
- `u-package/packages/u-styles/src/tokens.ts`
- `u-package/packages/u-styles/src/runtime/index.ts`
- `u-package/packages/u-styles/src/themes/index.ts`
- `u-package/packages/u-styles/src/themes/legacy-aliases.ts`
- `u-package/packages/u-styles/docs/index.md`
- `u-package/packages/u-styles/docs/update-flow.md`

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

const appTheme = {
  ...lightTheme,
  surface: {
    ...lightTheme.surface,
    page: 'var(--u-surface-page)',
  },
}
```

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
- Dark values are activated with `html[theme-mode="dark"]`.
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

## Common Mistakes
- Importing from relative paths instead of package exports.
- Defining new shared token names in legacy Less files.
- Using old names such as `--u-bg-color-*` as the canonical API.
- Copying theme values into downstream packages instead of consuming `u-styles`.
- Treating `legacyAliasMap` as the preferred long-term API.

## Document Navigation
- For the full CSS variables reference, read [CSS Variables](/packages/u-styles/css-variables/).
