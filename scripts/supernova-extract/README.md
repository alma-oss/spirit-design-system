# Supernova Documentation Extract

Fetches the published Supernova documentation sitemap, filters out pages that already live in this repository, and writes Canonical Pages into established repository locations:

- Component tabs: `docs/components/<slug>/` without the `unstable-` prefix of the slug, next to the component spec. A tab is written only when that folder exists.
- General documentation: `docs/{introduction,design,development}/`
- Migrations Folder Landing: `docs/migrations/index.md`

Skipped sources:

- Component `web`, `html`, and `react` subpages (package `README` files)
- The `all-components` catalog
- Nested migration guides, Codemods, and all releases (`docs/migrations` guides, package `CHANGELOG` files, release schedule / names). The migrations Folder Landing is still extracted.
- Docsite-owned token pages listed in `src/docsiteOwnedPaths.ts` (color palette, theme tokens, global `spirit-tokens` pages, and typography `device-tokens`). The docsite renders them from `@alma-oss/spirit-design-tokens`. The same list names the `border` and `breakpoint` folder indexes, which stay absent so the docsite generates a page listing their child pages.

Until Cutover, re-running this command overwrites Owned Paths recorded in `owned-paths.json`. It never deletes a file that is not owned.

## Usage (from Repository Root)

```sh
# Full run (network; writes to the repository destinations above)
yarn supernova:extract

# Dry run — fetch the sitemap and resolve targets (no page fetches or files)
yarn supernova:extract --dry-run

# Tune parallelism and delay between fetches
yarn supernova:extract -c 4 -d 100
```

**Note:** In Yarn, pass `yarn supernova:extract --dry-run` (do not put an extra `--` before `--dry-run` or the flag may not reach the script).

## Outputs

- **Canonical Pages** — one Markdown file per page, with `{ title }` frontmatter only, under `docs/`, component tabs in the folder of the component spec.
- **`owned-paths.json`** — sidecar list of repository-relative, allowlisted files this script may overwrite or delete.
- **`REPORT.md`** — human-readable summary and failure list.

## Implementation Notes

- **Slug cleaning** removes Supernova id suffixes from the URL path, without stripping short lowercase words (e.g. `spirit` in `what-is-spirit`).
- **Folder Landings** are written as `index.md` (`overview`, `intro`, `spirit-design-system`, and same-named hubs).
- **Component Tab Pages** stay `overview.md` / `design.md` / `accessibility.md` and live in the component folder under `docs/components/<slug>/`, without the `unstable-` prefix of the slug. The component folder must already exist.
- **Component status** ("Component Status" or "Component checklist") is dropped from the pages. It lives in the component specs.
- **Filtered URLs** are listed in the report (component `*/web-*`, `*/html-*`, `*/react-*`, `all-components`, nested migrations, and releases).

## Development

```sh
cd scripts/supernova-extract
yarn types
yarn test:unit
```
