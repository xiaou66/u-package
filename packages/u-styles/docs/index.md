# u-styles Package Docs

## Metadata
- Package: `@xiaou66/u-styles`
- Doc: `index`
- Audience: AI agents, engineers
- Purpose: navigation hub for the package docs and safe update entrypoint
- Source of truth: `u-package/packages/u-styles/src/`
- Related files:
  - `u-package/packages/u-styles/README.md`
  - `u-package/packages/u-styles/docs/ai-collaboration.md`
  - `u-package/packages/u-styles/docs/usage.md`
  - `u-package/packages/u-styles/docs/update-flow.md`
- Last updated: `2026-03-22`

## Quick Start
- Read this page first when you need to understand the doc layout.
- Read `ai-collaboration.md` before changing any files.
- Read `usage.md` before consuming tokens from another package.
- Read `update-flow.md` before editing primitives, semantic tokens, themes, or generators.

## Rules
- Keep `u-styles` self-contained; do not change `packages/web` from this package workflow.
- Treat `src/` as the only source of truth.
- Use package exports in examples. Do not teach relative import paths for published APIs.
- Keep legacy theme files deprecated. New definitions belong in `src/`.

## Doc Map
| Document | When to read | What it covers |
| --- | --- | --- |
| `ai-collaboration.md` | Before any change | AI-friendly work order, ownership, safe changes, escalation |
| `usage.md` | Before consuming the package | TS, CSS, Less, and runtime usage patterns |
| `update-flow.md` | Before editing tokens | How to add or change tokens and regenerate assets |

## Related Files
- `u-package/packages/u-styles/package.json`
- `u-package/packages/u-styles/src/index.ts`
- `u-package/packages/u-styles/src/tokens.ts`
- `u-package/packages/u-styles/src/runtime/index.ts`
- `u-package/packages/u-styles/src/themes/index.ts`
- `u-package/packages/u-styles/src/themes/legacy-aliases.ts`
