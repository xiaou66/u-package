# u-styles AI Collaboration Guide

## Metadata
- Package: `@xiaou66/u-styles`
- Doc: `ai-collaboration`
- Audience: AI agents, engineers
- Purpose: define the safe, repeatable workflow for changing this package
- Source of truth: `u-package/packages/u-styles/src/`
- Related files:
  - `u-package/packages/u-styles/docs/index.md`
  - `u-package/packages/u-styles/README.md`
  - `u-package/packages/u-styles/package.json`
  - `u-package/packages/u-styles/src/themes/legacy-aliases.ts`
- Last updated: `2026-03-22`

## Quick Start
1. Open `docs/index.md`.
2. Open this guide.
3. Open `package.json` and the relevant source files.
4. Make the smallest change that satisfies the request.
5. Run the package validation commands.

## Rules
- Use `src/` as the single source of truth.
- Do not edit `packages/web` from this package workflow.
- Do not add new token definitions to legacy `theme-light.less` or `theme-dark.less`.
- Prefer direct package exports over relative paths when writing usage docs.
- If a change affects tokens, themes, or generated assets, run the package checks before claiming success.

## Agent Fast Path
- Documentation-only task:
  - Edit files under `docs/` and optionally `README.md`.
  - Do not touch token source files.
- Token or theme task:
  - Open `src/primitives/*`, `src/semantic/*`, `src/themes/*`, and `src/generators/*` as needed.
  - Update tests in the matching `__tests__` files.
  - Regenerate assets after the source change.
- Runtime task:
  - Edit `src/runtime/*`.
  - Verify the exported API still matches `src/runtime/index.ts` and `package.json`.

## Ownership Boundaries
- `u-styles` owns shared design tokens, theme mappings, runtime theme toggling, and generated CSS/Less assets.
- `web` owns project-specific aliasing and derived variables.
- Legacy compatibility names live in `src/themes/legacy-aliases.ts`.
- New shared variables must be added in `src/`, not in downstream packages.

## Safe Changes
- Safe without extra review:
  - Updating docs
  - Fixing typos in comments
  - Adding or improving tests for existing behavior
- Needs careful review:
  - Changing `ThemeContract`
  - Changing the theme selector behavior
  - Adding or removing legacy aliases
  - Changing package exports or generated asset names
- High-risk and must be deliberate:
  - Deleting legacy compatibility files
  - Renaming public exports
  - Removing old aliases before downstream packages migrate

## Do
- Read the smallest relevant source set before editing.
- Keep changes in one responsibility per file.
- Update tests when changing token structure or generated output.
- Use the package validation commands after every meaningful change.
- Mention exact file paths in notes and handoffs.

## Don't
- Do not invent new import paths that bypass `package.json exports`.
- Do not add new shared token names in legacy Less files.
- Do not treat alias names as the new canonical API.
- Do not touch unrelated packages while working in `u-styles`.

## Update Checklist
- Confirm whether the task changes docs, tokens, themes, generators, or runtime.
- Confirm the real public API in `package.json` and the source entry files.
- Confirm whether legacy aliases need to be extended.
- Run `pnpm run build:tokens`.
- Run `pnpm run test:unit`.
- Run `pnpm run build`.
- Confirm `dist/index.es.js`, `dist/tokens.es.js`, `dist/runtime.es.js`, `dist/theme.css`, and `dist/theme.less` exist.

## Escalation
- Stop and ask before deleting legacy files.
- Stop and ask before changing the theme contract shape.
- Stop and ask before changing the public package export surface.
- Stop and ask if a request appears to require editing `packages/web`.

## Related Files
- `u-package/packages/u-styles/docs/usage.md`
- `u-package/packages/u-styles/docs/update-flow.md`
- `u-package/packages/u-styles/src/index.ts`
- `u-package/packages/u-styles/src/tokens.ts`
- `u-package/packages/u-styles/src/runtime/index.ts`
- `u-package/packages/u-styles/src/themes/index.ts`
