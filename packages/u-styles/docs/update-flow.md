# u-styles Update Flow

## Metadata
- Package: `@xiaou66/u-styles`
- Doc: `update-flow`
- Audience: AI agents, engineers
- Purpose: define the safe process for changing tokens, themes, generated assets, and compatibility aliases
- Source of truth: `u-package/packages/u-styles/src/`
- Related files:
  - `u-package/packages/u-styles/package.json`
  - `u-package/packages/u-styles/scripts/build-tokens.ts`
  - `u-package/packages/u-styles/src/themes/contract.ts`
  - `u-package/packages/u-styles/src/themes/legacy-aliases.ts`
  - `u-package/packages/u-styles/src/generators/css-vars.ts`
  - `u-package/packages/u-styles/src/generators/less-vars.ts`
- Last updated: `2026-03-22`

## Quick Start
- Decide whether the change belongs to primitives, semantic tokens, theme mapping, generators, or runtime.
- Update the smallest source file set that matches the change.
- Run the package validation commands.
- Update docs only if the public usage or update procedure changed.

## Rules
- `src/` is the source of truth.
- `theme-light.less` and `theme-dark.less` are deprecated compatibility files.
- Keep legacy aliases only as migration bridges.
- Do not add new shared token names directly in generated assets.

## Change Types
- `Add a Primitive`: add a new primitive value used by multiple semantic slots.
- `Add a Semantic Token`: add a new shared usage token such as text, surface, fill, border, or status.
- `Update Theme Mapping`: change how a semantic slot resolves in light or dark mode.
- `Regenerate Assets`: re-run the generator after source changes.
- `Compatibility Only`: extend or adjust `legacyAliasMap` without changing the canonical semantic surface.

## Add a Primitive
1. Update the matching file under `src/primitives/`.
2. Export the new value from `src/primitives/index.ts` if needed.
3. Confirm the value is used by the right semantic or theme file.
4. Run the validation commands.

## Add a Semantic Token
1. Update the matching file under `src/semantic/`.
2. Update `src/themes/contract.ts` if the contract shape changes.
3. Update `src/themes/light.ts` and `src/themes/dark.ts` together.
4. Update tests in `src/themes/__tests__/contract.spec.ts` if the shape changes.
5. Run the validation commands.

## Update Theme Mapping
1. Change the relevant key in `src/themes/light.ts` and `src/themes/dark.ts`.
2. Keep the `ThemeContract` key sets identical.
3. Keep new canonical names in structured `--u-*` form.
4. Keep old names only in `src/themes/legacy-aliases.ts`.

## Regenerate Assets
Run the package commands in this order:

```bash
cd "u-package/packages/u-styles" && pnpm run build:tokens
cd "u-package/packages/u-styles" && pnpm run test:unit
cd "u-package/packages/u-styles" && pnpm run build
```

The generated artifacts must exist:

```bash
cd "u-package/packages/u-styles" && test -f "dist/index.es.js" && test -f "dist/tokens.es.js" && test -f "dist/runtime.es.js" && test -f "dist/theme.css" && test -f "dist/theme.less"
```

## Validation
- Confirm `lightTheme` and `darkTheme` expose the same key set.
- Confirm legacy names only appear in `legacyAliasMap`.
- Confirm new canonical names use the structured `--u-*` form.
- Confirm the generated files exist after build.
- Confirm package exports still point at real files in `dist/`.

Reference checks:

```bash
cd "u-package/packages/u-styles" && pnpm run test:unit
cd "u-package/packages/u-styles" && rg -n -- "--u-bg-color|--color-bg" "src/themes/legacy-aliases.ts" "src/themes"
```

## Legacy Alias Policy
- Keep aliases for downstream migration.
- Add new aliases only when there is an existing consumer need.
- Do not create new source-of-truth variables in the alias map.
- Remove aliases only after downstream consumers have migrated.

## Release Notes
- Document whether the change is source-only, generated-assets-only, or a public API change.
- Note whether `README.md` or any docs changed because of the update.
- Call out any alias additions or removals explicitly.

## Related Files
- `u-package/packages/u-styles/docs/index.md`
- `u-package/packages/u-styles/docs/ai-collaboration.md`
- `u-package/packages/u-styles/docs/usage.md`
- `u-package/packages/u-styles/src/primitives/index.ts`
- `u-package/packages/u-styles/src/semantic/index.ts`
- `u-package/packages/u-styles/src/themes/index.ts`
- `u-package/packages/u-styles/src/generators/shared.ts`
