# Legacy Theme Variable Mapping

## Quick Facts
- Package: `@xiaou66/u-styles`
- Site page: `/packages/u-styles/legacy-theme-variable-mapping/`
- Purpose: map legacy theme variables to the current `u-styles` output surface
- Source of truth: `u-package/packages/u-styles/dist/theme.less`, `u-package/packages/u-styles/dist/theme.css`
- Companion guide: [Regex Replace Checklist](/packages/u-styles/legacy-theme-regex-replace-checklist/)

## When to Read This
- Read this page before migrating legacy theme variables into `u-styles`.
- Read it when you need a stable legacy-to-current mapping for batch replacement.
- Read it when a variable name still exists but its value or semantics have changed.

## Scope
- This page focuses on legacy `theme-light.less`, `theme-dark.less`, and the current distributed theme output.
- It prefers mechanical replacements that are safe across light and dark mode.
- It treats business-specific aliases as migration targets, not as canonical API.

## Stable Bulk Mappings

These mappings are safe to replace mechanically when the old and new values stay aligned in both modes.

| Legacy pattern | Current pattern | Notes |
| --- | --- | --- |
| `--red-{1..10}` | `--u-red-{1..10}` | Stable palette rename |
| `--gray-{1..10}` | `--u-gray-{1..10}` | Stable palette rename |
| `--green-{1..10}` | `--u-green-{1..10}` | Stable palette rename |
| `--orange-{1..10}` | `--u-orange-{1..10}` | Stable palette rename |
| `--orangered-{1..10}` | `--u-orangered-{1..10}` | Stable palette rename |
| `--gold-{1..10}` | `--u-gold-{1..10}` | Stable palette rename |
| `--yellow-{1..10}` | `--u-yellow-{1..10}` | Stable palette rename |
| `--lime-{1..10}` | `--u-lime-{1..10}` | Stable palette rename |
| `--cyan-{1..10}` | `--u-cyan-{1..10}` | Stable palette rename |
| `--purple-{1..10}` | `--u-purple-{1..10}` | Stable palette rename |
| `--pinkpurple-{1..10}` | `--u-pinkpurple-{1..10}` | Stable palette rename |
| `--magenta-{1..10}` | `--u-magenta-{1..10}` | Stable palette rename |
| `--blue-{1..10}` | `--u-skyblue-{1..10}` | Legacy `blue` maps to `u-skyblue`, not `u-blue` |
| `--color-bg-1` | `--u-color-bg-1` | Stable background mapping |
| `--color-bg-2` | `--u-color-bg-2` | Stable background mapping |
| `--color-bg-3` | `--u-color-bg-3` | Recommended mapping |
| `--color-bg-5` | `--u-color-bg-5` | Stable background mapping |
| `--color-bg-white` | `--u-color-bg-white` | Stable background mapping |

## Names That Still Exist But Changed

Do not assume same-name variables remain equivalent.

### `--u-blue-*`
- The current `--u-blue-*` ramp is a new brand blue scale.
- Legacy `--blue-*` should move to `--u-skyblue-*`.
- If you depended on the old dark-mode blue values, keep a compatibility layer in the consuming app.

### `--u-color-neutral-*` and `--u-color-fill-*`
- These variables still exist, but several values were normalized to constants.
- They remain valid public tokens, yet their internal reference chain should not be treated as stable implementation detail.

### `--u-text-color-*`

| Legacy variable | Recommended replacement |
| --- | --- |
| `--u-text-color` | `--u-color-text-1` |
| `--u-text-color-primary` | `--u-color-text-1` |
| `--u-text-color-secondary` | `--u-color-text-2` |
| `--u-text-color-placeholder` | `--u-color-text-3` |
| `--u-text-color-disabled` | `--u-color-text-4` |

### `--u-radius-*`

| Legacy variable | Recommended replacement | Current value |
| --- | --- | --- |
| `--u-radius-small` | `--u-border-radius-small` | `2px` |
| `--u-radius-default` | `--u-border-radius-medium` | `4px` |
| `--u-radius-medium` | `--u-border-radius-medium` | `4px` |
| `--u-radius-large` | `--u-border-radius-large` | `8px` |
| `--u-radius-circle` | `--u-border-radius-circle` | `50%` |

## Variables Without a Direct Mechanical Replacement

These names need semantic review instead of blind search-and-replace.

- `--u-bg-inverse-1`
- `--u-bg-1`
- `--u-bg-color`
- `--u-bg-color-2`
- `--u-bg-color-3`
- `--u-bg-color-3-hover`
- `--u-bg-color-3-active`
- `--u-text-color-tips`
- `--u-text-color-hover`
- `--u-text-color-brand`
- `--u-text-color-link`
- `--u-text-color-danger`
- `--u-shadow-sm`
- `--u-shadow-lg`
- `--u-select-hover`
- `--u-wechat-color`

## Recommended Migration Order

1. Replace legacy raw palettes first.
2. Replace compatibility aliases such as `--u-text-color-*` and `--u-radius-*`.
3. Review the remaining business variables manually.
4. Validate light and dark themes after each batch.

## Notes
- Do not rewrite `--blue-*` to `--u-blue-*`; the correct target is `--u-skyblue-*`.
- Do not rely on old alias chaining inside generated assets.
- Prefer canonical `--u-color-*` and `--u-border-radius-*` variables in new code.
