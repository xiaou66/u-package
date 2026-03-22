# CSS Variables

<script setup lang="ts">
import { tableHeaders, tableSectionsById } from '/.vuepress/components/uStylesCssVariableTableData'
</script>

## Quick Facts
- Package: `@xiaou66/u-styles`
- Site page: `/packages/u-styles/css-variables/`
- Audience: app engineers, theme authors, and AI agents that need the canonical CSS variable surface
- Source of truth: `u-package/packages/u-styles/dist/theme.css`, `u-package/packages/u-styles/src/themes/contract.ts`, `u-package/packages/u-styles/src/themes/legacy-aliases.ts`
- Canonical semantic families: `--u-text-*`, `--u-surface-*`, `--u-fill-*`, `--u-border-*`, `--u-status-*`
- Base tokens: `--u-radius-*`, `--u-shadow-*`, `--u-space-*`
- Compatibility surface: `legacyAliasMap` is migration-only

## When to Read This
- Read this page when you need the exact CSS variable names shipped by `u-styles`.
- Read it before adding theme-aware UI styles that must work in both light and dark mode.
- Read it when you are replacing legacy aliases with canonical variable names.
- Read it when an AI agent needs a compact, copyable reference instead of reading source files directly.

## Source of Truth
- `u-package/packages/u-styles/dist/theme.css` shows the actual emitted light and dark variable values.
- `u-package/packages/u-styles/src/themes/contract.ts` defines the shared semantic contract shape.
- `u-package/packages/u-styles/src/themes/legacy-aliases.ts` defines compatibility aliases only.
- This page is documentation, not the implementation source.

## Related Files
- `/Users/xiaou/code/utools/u-package/packages/u-styles/dist/theme.css`
- `/Users/xiaou/code/utools/u-package/packages/u-styles/src/themes/contract.ts`
- `/Users/xiaou/code/utools/u-package/packages/u-styles/src/themes/legacy-aliases.ts`
- `/Users/xiaou/code/utools/u-package/packages/u-docs/src/packages/u-styles/usage/README.md`
- `/Users/xiaou/code/utools/u-package/packages/u-docs/src/packages/u-styles/architecture/README.md`

## How to Use This Page
1. Start with the `Quick Index` to jump to the token family you need.
2. Use the semantic sections first. They are the preferred public API.
3. Use the tables for canonical names and copyable values, then inspect `dist/theme.css` when you need exact mode-specific output.
4. Use `Primitive Palette Variables` only when you are building or adjusting a theme layer.
5. Treat `Legacy Alias Mapping` as a migration aid, not as the long-term API.
6. Copy from `Copy Examples` when you need a safe default.

## Quick Index
- [Text Variables](#text-variables)
- [Surface Variables](#surface-variables)
- [Fill Variables](#fill-variables)
- [Border Variables](#border-variables)
- [Status Variables](#status-variables)
- [Radius Variables](#radius-variables)
- [Shadow Variables](#shadow-variables)
- [Spacing Variables](#spacing-variables)
- [Primitive Palette Variables](#primitive-palette-variables)
- [Legacy Alias Mapping](#legacy-alias-mapping)
- [Copy Examples](#copy-examples)

## Text Variables

Use text variables for foreground copy, emphasis, links, and stateful text colors.

<CssVariableTable
  :rows="tableSectionsById.text.rows"
  :headers="tableHeaders.en"
  copied-label="Copied"
  table-label="Text Variables"
/>

## Surface Variables

Use surface variables for page chrome, panels, popups, containers, and interaction overlays.

<CssVariableTable
  :rows="tableSectionsById.surface.rows"
  :headers="tableHeaders.en"
  copied-label="Copied"
  table-label="Surface Variables"
/>

## Fill Variables

Use fill variables for neutral fills, subtle emphasis, and layered content blocks.

<CssVariableTable
  :rows="tableSectionsById.fill.rows"
  :headers="tableHeaders.en"
  copied-label="Copied"
  table-label="Fill Variables"
/>

## Border Variables

Use border variables for outlines, separators, and focus treatment.

<CssVariableTable
  :rows="tableSectionsById.border.rows"
  :headers="tableHeaders.en"
  copied-label="Copied"
  table-label="Border Variables"
/>

## Status Variables

Use status variables for semantic success, warning, danger, and information states.

<CssVariableTable
  :rows="tableSectionsById.status.rows"
  :headers="tableHeaders.en"
  copied-label="Copied"
  table-label="Status Variables"
/>

## Radius Variables

Radius tokens are shared base tokens. They do not change between light and dark mode.

| Variable | Value | Recommended use | Note |
| --- | --- | --- | --- |
| `--u-radius-sm` | `4px` | Small controls, chips, and compact containers | Source token for `--u-radius-small` |
| `--u-radius-md` | `8px` | Standard cards and common surface rounding | Source token for `--u-radius-default` and `--u-radius-medium` |
| `--u-radius-lg` | `10px` | Larger cards and more open container corners | Source token for `--u-radius-large` |
| `--u-radius-full` | `50%` | Circular shapes and avatar masks | Source token for `--u-radius-circle` |

## Shadow Variables

Shadow tokens are shared base tokens. They do not change between light and dark mode.

| Variable | Value | Recommended use | Note |
| --- | --- | --- | --- |
| `--u-shadow-sm` | `rgba(0, 0, 0, 0.1) 0px 1px 2px 0px` | Small elevation, subtle cards, compact popovers | Keep it lightweight |
| `--u-shadow-lg` | `0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05)` | Pronounced elevation for dialogs and floating panels | Use sparingly |

## Spacing Variables

Spacing tokens are shared base tokens. They do not change between light and dark mode.

| Variable | Value | Recommended use | Note |
| --- | --- | --- | --- |
| `--u-space-xs` | `4px` | Tight internal gaps | Smallest shared spacing token |
| `--u-space-sm` | `8px` | Dense component spacing | Useful for compact layouts |
| `--u-space-md` | `12px` | Default content spacing | Good general-purpose baseline |
| `--u-space-lg` | `16px` | Comfortable section spacing | Common layout rhythm token |
| `--u-space-xl` | `24px` | Larger page and section gaps | Use for clear separation |

## Primitive Palette Variables

Primitive palette variables are raw RGB channel values. Prefer semantic variables unless you are building a new theme layer or generator.

| Family | Step range | Typical role | Notes |
| --- | --- | --- | --- |
| `--blue-*` | `1-10` | General blue ramp | Palette values are emitted as RGB channels in `dist/theme.css` |
| `--cyan-*` | `1-10` | Cyan ramp | Use through semantic tokens unless you need the raw scale |
| `--gold-*` | `1-10` | Gold ramp | Useful for warm highlights and warning-adjacent theme work |
| `--gray-*` | `1-10` | Neutral ramp | Feeds text, border, fill, and surface semantics |
| `--green-*` | `1-10` | Green ramp | Supports success and positive theme states |
| `--lime-*` | `1-10` | Lime ramp | Alternate green-adjacent primitive scale |
| `--magenta-*` | `1-10` | Magenta ramp | Available for themed accent work |
| `--orange-*` | `1-10` | Orange ramp | Supports warning-adjacent theme work |
| `--orangered-*` | `1-10` | Orange-red ramp | Strong warm accent ramp |
| `--pinkpurple-*` | `1-10` | Pink-purple ramp | Accent palette for thematic variation |
| `--purple-*` | `1-10` | Purple ramp | Accent palette for thematic variation |
| `--red-*` | `1-10` | Red ramp | Supports danger and destructive theme states |
| `--u-blue-*` | `1-10` | Brand blue ramp | Most important primitive ramp for `u-styles` semantic mappings |
| `--yellow-*` | `1-10` | Yellow ramp | Highlight and warning-adjacent primitive scale |
| `--u-bg-1` | single value | Base theme background primitive | Light theme uses `255, 255, 255`; dark theme uses `0, 0, 0` |
| `--u-bg-inverse-1` | single value | Inverse base background primitive | Light theme uses `0, 0, 0`; dark theme uses `255, 255, 255` |

Representative raw palette examples:

```css
:root {
  --u-blue-5: 64, 128, 255;
  --gray-3: 229, 230, 235;
  --red-6: 245, 63, 63;
}

html[theme-mode="dark"] {
  --u-blue-5: 48, 111, 255;
  --gray-3: 72, 72, 73;
  --red-6: 247, 105, 101;
}
```

## Legacy Alias Mapping

This table is migration only. Use the canonical variables above for new work.

| Legacy variable | Canonical variable | Notes |
| --- | --- | --- |
| `--u-text-color` | `var(--u-text-primary)` | migration only; text alias |
| `--u-text-color-primary` | `var(--u-text-primary)` | migration only; text alias |
| `--u-text-color-secondary` | `var(--u-text-secondary)` | migration only; text alias |
| `--u-text-color-placeholder` | `var(--u-text-placeholder)` | migration only; text alias |
| `--u-text-color-disabled` | `var(--u-text-disabled)` | migration only; text alias |
| `--u-text-color-tips` | `var(--u-text-tips)` | migration only; text alias |
| `--u-text-color-hover` | `var(--u-text-hover)` | migration only; text alias |
| `--u-text-color-brand` | `var(--u-text-brand)` | migration only; text alias |
| `--u-text-color-link` | `var(--u-text-link)` | migration only; text alias |
| `--u-text-color-danger` | `var(--u-text-danger)` | migration only; text alias |
| `--u-bg-color` | `var(--u-surface-page)` | migration only; surface alias |
| `--u-bg-color-2` | `var(--u-surface-panel)` | migration only; surface alias |
| `--u-bg-color-3` | `var(--u-surface-container)` | migration only; surface alias |
| `--u-bg-color-3-hover` | `var(--u-surface-hover)` | migration only; surface alias |
| `--u-bg-color-3-active` | `var(--u-surface-active)` | migration only; surface alias |
| `--u-color-bg-popup` | `var(--u-surface-popup)` | migration only; surface alias |
| `--u-color-fill-1` | `var(--u-fill-weak)` | migration only; fill alias |
| `--u-color-fill-2` | `var(--u-fill-default)` | migration only; fill alias |
| `--u-color-fill-3` | `var(--u-fill-strong)` | migration only; fill alias |
| `--u-color-fill-4` | `var(--u-fill-stronger)` | migration only; fill alias |
| `--u-radius-small` | `var(--u-radius-sm)` | migration only; radius alias |
| `--u-radius-default` | `var(--u-radius-md)` | migration only; radius alias |
| `--u-radius-medium` | `var(--u-radius-md)` | migration only; radius alias |
| `--u-radius-large` | `var(--u-radius-lg)` | migration only; radius alias |
| `--u-radius-circle` | `var(--u-radius-full)` | migration only; radius alias |

## Copy Examples

Text color example:

```css
.article-title {
  color: var(--u-text-primary);
}
```

Background and container example:

```css
.card {
  color: var(--u-text-primary);
  background: var(--u-surface-container);
}
```

Border and radius example:

```css
.panel {
  border: 1px solid var(--u-border-subtle);
  border-radius: var(--u-radius-md);
  box-shadow: var(--u-shadow-sm);
}
```
