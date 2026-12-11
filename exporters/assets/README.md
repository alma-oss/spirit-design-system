# Assets Exporter

`@alma-oss/spirit-assets-exporter` synchronizes SVG assets from a Figma Asset File into one or more repository
directories. Figma is the current source adapter; the CLI, configuration, and disk mirroring stay source-agnostic.

The package is private. Consumer repositories do not install it from npm.
This repository runs the CLI locally and from GitHub Actions.
A repository opts in as described in [Opting In][opting-in].

## Configuration

Create `spirit.config.json` at the repository root. Asset export is one tool on that shared file; sibling keys such as
`tokens` can sit next to `assets` without changing this shape:

```json
{
  "assets": {
    "fileKey": "your-figma-file-key",
    "targets": [
      {
        "brand": "Spirit",
        "out": "src/svg",
        "assets": ["icons"]
      }
    ]
  }
}
```

Repository opt-in also supports `.spiritrc.json` and static `spirit.config.{js,mjs,cjs,ts,cts,mts}` files. JSON takes
precedence when more than one supported root file exists. JavaScript and TypeScript configs must contain only a
JSON5-compatible object exported with `export default`; the CommonJS `.cjs` form uses `module.exports`. Imports,
function calls, `defineConfig`, `satisfies`, and `as const` are not executed or accepted. During trusted local use,
Cosmiconfig also supports an extensionless `.spiritrc` and a `spirit` key in `package.json`.

The Figma file key is not a secret. It identifies a published Figma file, the same way
[`packages/web-react/figma.config.json`][web-react-figma-config] stores a file URL.

Output paths are relative to the configuration file and must stay inside the repository. Each `out` directory must
contain only generated files. Synchronization is recursively destructive: every file and nested directory inside `out`
that is not part of the current export is deleted. Each target selects one or more asset types:

- `icons`: Brand-specific variants from `Icons/{icon-name}` component sets
- `benefit-icons`: shared, unbranded `Icons/benefit-*` components
- `flag-icons`: shared, unbranded `Icons/flag-*` components
- `illustrations`: Brand-specific variants from `Illustration/{illustration-name}` component sets

Multiple asset types in one target share the same output directory and are treated as one complete set:

```json
{
  "assets": {
    "fileKey": "your-figma-file-key",
    "targets": [
      {
        "brand": "Example",
        "out": "packages/example-icons/src/svg",
        "assets": ["icons", "benefit-icons"]
      }
    ]
  }
}
```

Branded icon and illustration component sets are exported only when they include a `Brand` variant matching the
configured target. Sets without that brand are skipped. Benefit icons and flag icons do not have a Brand variant and
are exported unchanged into every target that selects them, so adding a new country flag in Figma needs no exporter
config change.

Illustrations should use a separate target because they are not part of the 24×24 icon set:

```json
{
  "brand": "Spirit",
  "out": "src/illustrations",
  "assets": ["illustrations"]
}
```

## Usage

Set `FIGMA_ACCESS_TOKEN` to a Figma personal access token with `file_content:read` and access to the Asset File.
To renew the shared automation token, see [Renew the Figma Access Token][renew-figma-access-token].
Then run:

```shell
yarn icons:sync
```

Or invoke the CLI with an explicit config path:

```shell
yarn workspace @alma-oss/spirit-assets-exporter sync --config spirit.config.json
```

If `--config` is omitted, cosmiconfig searches the current working directory for a Spirit configuration.

The target directory becomes an exact mirror of the selected Brand. `out` must contain only generated files, because
anything else in that directory is removed:

- new SVGs are added
- changed SVGs are updated
- files and nested directories missing from the current Figma export are deleted, including the directories themselves

The sync aborts before changing a target when it cannot discover or download the complete asset set.

## Automated Delivery

A Figma library publish of the Asset File syncs the generated files into every repository that configures it.
The router, Make bridge, webhooks, and pull request behavior are shared with the tokens exporter.
See [Automated Delivery][automated-delivery] for them.

For assets, `figma-assets-sync.yaml` does the sync.
It opens or updates one pull request per `assets.targets` entry.
A repository opts in as described in [Opting In][opting-in].

Branch name, commit message, and pull request title are optional and belong only on the `assets` object.
Omitted fields keep these defaults:

- `branch`: `chore/figma-icons-sync-{slug}`
- `commitMessage`: `chore(icons): sync {brand} icons from Figma`
- `pullRequestTitle`: `Chore(icons): Sync {brand} icons from Figma`

Repo-wide defaults live next to `fileKey`. A target may override any of them.
See [Pull Requests][pull-requests] for the placeholders and the branch rules.

```json
{
  "assets": {
    "fileKey": "your-figma-file-key",
    "branch": "chore/figma-icons-sync-{slug}",
    "commitMessage": "chore(icons): sync {brand} icons from Figma",
    "pullRequestTitle": "Chore(icons): Sync {brand} icons from Figma",
    "targets": [
      {
        "brand": "Jobs",
        "out": "libs/design-icons/jobs.cz/svg",
        "assets": ["icons"],
        "commitMessage": "chore(jobs-icons): sync icons from Figma"
      }
    ]
  }
}
```

## Testing

Run the complete package checks with:

```shell
yarn workspace @alma-oss/spirit-assets-exporter test
```

[automated-delivery]: ../README.md#automated-delivery
[opting-in]: ../README.md#opting-in
[pull-requests]: ../README.md#pull-requests
[renew-figma-access-token]: ../README.md#renew-the-figma-access-token
[web-react-figma-config]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/figma.config.json
