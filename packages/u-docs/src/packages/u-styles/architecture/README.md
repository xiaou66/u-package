# Architecture

## Quick Facts
- Package: `@xiaou66/u-styles`
- Site page: `/packages/u-styles/architecture/`
- Main model: primitives -> semantic tokens -> themes -> generated assets -> runtime
- Source of truth: `u-package/packages/u-styles/src/`
- Related files: `src/primitives/*`, `src/semantic/*`, `src/themes/*`, `src/generators/*`

## When to Read This
- Read this page before changing token structure or theme mapping.
- Read it when you need to understand where a value becomes a public API.
- Read it before adding or removing compatibility aliases.

## Source of Truth
- `src/` defines the canonical token and theme surface.
- `src/themes/contract.ts` defines the shared theme contract shape.
- `src/themes/legacy-aliases.ts` holds compatibility aliases only.
- Generated CSS and Less files are derived artifacts.

## Related Files
- `u-package/packages/u-styles/src/primitives/index.ts`
- `u-package/packages/u-styles/src/semantic/index.ts`
- `u-package/packages/u-styles/src/themes/contract.ts`
- `u-package/packages/u-styles/src/themes/index.ts`
- `u-package/packages/u-styles/src/themes/light.ts`
- `u-package/packages/u-styles/src/themes/dark.ts`
- `u-package/packages/u-styles/src/themes/legacy-aliases.ts`
- `u-package/packages/u-styles/src/runtime/apply-theme.ts`
- `u-package/packages/u-styles/src/generators/css-vars.ts`
- `u-package/packages/u-styles/src/generators/less-vars.ts`

## Token Layers

The package is organized in clear layers:

- `primitives` define reusable raw values such as colors, radius, shadow, and spacing.
- `semantic` maps primitives into shared usage tokens such as text, surface, fill, border, and status.
- `themes` map the semantic contract into light and dark outputs.
- `generators` turn the theme contract into CSS and Less assets.
- `runtime` applies the selected mode at the document root.

This layering keeps the public surface stable while allowing theme mapping and asset generation to evolve independently.

## Theme Model

The package exposes one contract with two mode-specific implementations:

- `lightTheme`
- `darkTheme`

Both themes must expose the same key set from `ThemeContract`.
The runtime helper switches mode by setting `theme-mode="dark"` on the target element, or removing the attribute for light mode.

The CSS output follows the same model:

- light values live under `:root`
- dark values activate under `html[theme-mode="dark"]`

This makes the package predictable for both TS consumers and stylesheet consumers.

## Legacy Alias Boundary

Legacy names exist only to ease migration.

- Canonical variables use the structured `--u-*` semantic naming style.
- Compatibility names such as `--u-text-color` and `--u-bg-color` stay in `legacyAliasMap`.
- New shared tokens should not be defined in legacy alias files.
- Consumers should treat aliases as a bridge, not as the long-term API.

The deprecated Less files `theme-light.less` and `theme-dark.less` are compatibility surfaces, not the source of truth.

## Document Navigation
- For canonical and legacy variable details, read [CSS Variables](/packages/u-styles/css-variables/).
