# Legacy Theme Regex Replace Checklist

## Quick Facts
- Package: `@xiaou66/u-styles`
- Site page: `/packages/u-styles/legacy-theme-regex-replace-checklist/`
- Purpose: provide a safe regex checklist for bulk migration work
- Companion guide: [Legacy Theme Variable Mapping](/packages/u-styles/legacy-theme-variable-mapping/)
- Scope: mechanical replacements only

## When to Read This
- Read this page when you are migrating many files at once.
- Read it before running any automated replacement across style files.
- Read it together with the mapping page to separate safe replacements from semantic edits.

## Scope
- Prefer running these replacements in `*.css`, `*.less`, `*.scss`, `*.vue`, `*.ts`, and `*.tsx`.
- Keep the order below. Some rules overlap by design.
- Review the diff manually after each batch.

## Replacement Rules

| Order | Find | Replace | Notes |
| --- | --- | --- | --- |
| 1 | `--(red|gray|green|orange|orangered|gold|yellow|lime|cyan|purple|pinkpurple|magenta)-([1-9]|10)\b` | `--u-$1-$2` | Add the `u-` prefix to legacy raw palettes |
| 2 | `--blue-([1-9]|10)\b` | `--u-skyblue-$1` | Legacy `blue` maps to `u-skyblue` |
| 3 | `--color-bg-(1|2|3|5|white)\b` | `--u-color-bg-$1` | Stable background variables |
| 4 | `--u-text-color-primary\b` | `--u-color-text-1` | Canonical text mapping |
| 4 | `--u-text-color-secondary\b` | `--u-color-text-2` | Canonical text mapping |
| 4 | `--u-text-color-placeholder\b` | `--u-color-text-3` | Canonical text mapping |
| 4 | `--u-text-color-disabled\b` | `--u-color-text-4` | Canonical text mapping |
| 4 | `--u-text-color\b` | `--u-color-text-1` | Legacy default text color |
| 5 | `--u-radius-small\b` | `--u-border-radius-small` | Canonical radius mapping |
| 5 | `--u-radius-default\b` | `--u-border-radius-medium` | Default aligns to medium |
| 5 | `--u-radius-medium\b` | `--u-border-radius-medium` | Canonical radius mapping |
| 5 | `--u-radius-large\b` | `--u-border-radius-large` | Canonical radius mapping |
| 5 | `--u-radius-circle\b` | `--u-border-radius-circle` | Canonical radius mapping |

## Manual Review Required

Do not replace these names mechanically.

- `--u-blue-*`
- `--u-bg-inverse-1`
- `--u-bg-1`
- `--u-bg-color*`
- `--u-text-color-tips`
- `--u-text-color-hover`
- `--u-text-color-brand`
- `--u-text-color-link`
- `--u-text-color-danger`
- `--u-shadow-sm`
- `--u-shadow-lg`
- `--u-select-hover`
- `--u-wechat-color`

## Execution Template

Use the checklist as a narrow migration pass, then validate the result with search and visual review.

```bash
# Preview first
rg -n --pcre2 --glob '*.{css,less,scss,vue,ts,tsx}' -- '--(red|gray|green|orange|orangered|gold|yellow|lime|cyan|purple|pinkpurple|magenta)-([1-9]|10)\\b|--blue-([1-9]|10)\\b|--color-bg-(1|2|3|5|white)\\b' .

# Apply only the rules you have reviewed
```

## Validation

After replacement, confirm that no mechanical candidates remain and that the remaining legacy variables were reviewed intentionally.

```bash
rg -n --pcre2 --glob '*.{css,less,scss,vue,ts,tsx}' -- '--(red|gray|green|orange|orangered|gold|yellow|lime|cyan|purple|pinkpurple|magenta)-([1-9]|10)\\b|--blue-([1-9]|10)\\b|--color-bg-(1|2|3|5|white)\\b|--u-text-color\\b|--u-text-color-(primary|secondary|placeholder|disabled)\\b|--u-radius-(small|default|medium|large|circle)\\b' .
```

## Notes
- Keep this checklist focused on mechanical edits.
- Use the mapping page for semantic decisions and exceptions.
- Verify both light and dark themes after the migration.
