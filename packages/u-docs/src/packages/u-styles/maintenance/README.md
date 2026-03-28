# Maintenance

## Quick Facts
- Package: `@xiaou66/u-styles`
- Site page: `/packages/u-styles/maintenance/`
- Best fit: docs updates, token updates, theme mapping changes, and validation workflow
- Source of truth: `u-package/packages/u-styles/src/`
- Related files: `docs/index.md`, `docs/ai-collaboration.md`, `docs/update-flow.md`

## When to Read This
- Read this page before changing tokens, themes, runtime helpers, or generated assets.
- Read it before removing or adding legacy aliases.
- Read it when you need the expected validation order for a change.
- Read the legacy mapping pages when the task involves old theme variables or batch replacement.

## Source of Truth
- `src/` is the canonical implementation source.
- `docs/` explains safe change flow and public usage.
- `dist/` is generated and should be rebuilt from source changes.
- Legacy aliases stay in `src/themes/legacy-aliases.ts`.

## Related Files
- `u-package/packages/u-styles/docs/index.md`
- `u-package/packages/u-styles/docs/ai-collaboration.md`
- `u-package/packages/u-styles/docs/usage.md`
- `u-package/packages/u-styles/docs/update-flow.md`
- `u-package/packages/u-styles/package.json`
- `u-package/packages/u-styles/src/themes/contract.ts`
- `u-package/packages/u-styles/src/themes/legacy-aliases.ts`
- `u-package/packages/u-styles/src/generators/css-vars.ts`
- `u-package/packages/u-styles/src/generators/less-vars.ts`

## Legacy Migration Guides
- [Legacy Theme Variable Mapping](/packages/u-styles/legacy-theme-variable-mapping/)
- [Legacy Theme Regex Replace Checklist](/packages/u-styles/legacy-theme-regex-replace-checklist/)

## Safe Change Boundaries

Keep changes narrow:

- Docs-only work usually stays under `docs/` and does not require source regeneration.
- Token or theme work belongs in `src/` and may require regenerated assets.
- Runtime work belongs in `src/runtime/`.
- Public export changes are higher risk and should be treated deliberately.

Do not use legacy Less files as a place to invent new shared tokens.
Do not change downstream packages from the `u-styles` workflow.

## Update Flow

Follow the smallest useful path:

1. Read `docs/index.md` and the relevant guide.
2. Open the source files that own the change.
3. Edit the smallest source set that satisfies the request.
4. Regenerate assets only when the implementation changed.
5. Update docs if the public usage or update procedure changed.

The package docs intentionally separate source changes from documentation changes so maintenance stays predictable.

## Validation

For source or generated-asset changes, run:

```bash
cd "u-package/packages/u-styles" && pnpm run build:tokens
cd "u-package/packages/u-styles" && pnpm run test:unit
cd "u-package/packages/u-styles" && pnpm run build
```

Then confirm the generated files exist:

```bash
cd "u-package/packages/u-styles" && test -f "dist/index.es.js" && test -f "dist/tokens.es.js" && test -f "dist/runtime.es.js" && test -f "dist/theme.css" && test -f "dist/theme.less"
```

Use the validation output to confirm the public surface still matches the package exports.

## Legacy Alias Policy

- Keep aliases for downstream migration.
- Add new aliases only when there is a real compatibility need.
- Do not treat alias names as canonical API.
- Remove aliases only after downstream consumers have migrated.

When the canonical surface changes, update the source contract first and the alias bridge second.
