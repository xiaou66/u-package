# u-styles

## Quick Facts
- Package: `@xiaou66/u-styles`
- Site page: `/packages/u-styles/`
- Role: shared style token core for the workspace
- Source of truth: `u-package/packages/u-styles/src/`
- Public outputs: `dist/index.es.js`, `dist/tokens.es.js`, `dist/runtime.es.js`, `dist/theme.css`, `dist/theme.less`
- Legacy compatibility: `theme-light.less` and `theme-dark.less` are deprecated bridges, not canonical sources

## When to Read This
- Read this page first if you need a fast map of the package.
- Read it before consuming `u-styles` from another package.
- Read it before changing theme contracts, exports, or generated assets.

## Source of Truth
- Canonical package source lives in `src/`.
- `README.md` and `docs/*.md` are human-oriented guides, not the implementation source.
- Generated assets in `dist/` are build outputs.
- Legacy alias names stay in `src/themes/legacy-aliases.ts` as compatibility bridges.

## Related Files
- `u-package/packages/u-styles/package.json`
- `u-package/packages/u-styles/src/index.ts`
- `u-package/packages/u-styles/src/tokens.ts`
- `u-package/packages/u-styles/src/runtime/index.ts`
- `u-package/packages/u-styles/src/themes/index.ts`
- `u-package/packages/u-styles/src/themes/contract.ts`
- `u-package/packages/u-styles/docs/usage.md`
- `u-package/packages/u-styles/docs/ai-collaboration.md`
- `u-package/packages/u-styles/docs/update-flow.md`

## Package Role
- `u-styles` owns the shared token surface for color, spacing, radius, shadow, and theme-driven semantic values.
- It exposes token data through TypeScript exports and ships CSS and Less assets for non-TS consumers.
- The package is meant to be consumed through public exports, not internal source paths.

## Outputs
- `@xiaou66/u-styles` exports shared primitives, themes, and `applyTheme`.
- `@xiaou66/u-styles/tokens` exports the full token surface and `ThemeContract`.
- `@xiaou66/u-styles/runtime` exports the runtime theme helper.
- `@xiaou66/u-styles/theme.css` and `@xiaou66/u-styles/theme.less` are generated style assets.
- `src/themes/legacy-aliases.ts` preserves migration aliases such as `--u-text-color` and `--u-bg-color`.
