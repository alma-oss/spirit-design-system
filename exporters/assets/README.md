# Assets Exporter

`@alma-oss/spirit-assets-exporter` synchronizes SVG assets from a Figma Asset File into one or more repository
directories. Figma is the current source adapter; the CLI, configuration, and disk mirroring stay source-agnostic.

The package is private. Consumer repositories do not install it from npm. This repository runs the CLI locally and from
GitHub Actions. A repository opts in by installing the GitHub App and merging a supported Spirit config at its root.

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

Set `FIGMA_ACCESS_TOKEN` to a Figma personal access token with `file_content:read` and access to the Asset File (for
shared automation-token renewal, see [Renew the Figma Access Token](../README.md#renew-the-figma-access-token)), then
run:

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

A Figma library publish starts the router workflow `figma-library-publish.yaml`, which discovers the opted-in
repositories once and calls this exporter's reusable workflow `figma-assets-sync.yaml` for the assets and the tokens
exporter's `figma-tokens-sync.yaml` for product tokens. See [ADR 019][adr-019] for the decision and the
[tokens exporter README][tokens-readme] for the connections and the step-by-step workflow. The router can also be started manually, optionally with a Figma file key. Credentials live in the `figma`
GitHub Actions environment. Renew the token in [Renew the Figma Access Token](../README.md#renew-the-figma-access-token).

The router authenticates as the GitHub App and probes the supported root config filenames in each repository the App
can access via the GitHub Contents API. Discovery resolves the repository default branch to an exact commit and reads
the first matching config at that revision. Repositories without a supported config, or without an `assets` object, are
skipped for assets. Config files are parsed as data and never executed. A run is rejected if discovery produces more
than 128 targets per section. Repository dispatch events must provide `client_payload.file_key`; manual runs can
synchronize every opted-in file.

Each configured target gets its own updating pull request. The router builds this CLI once and the sync jobs download
it; they do not install this monorepo. They check out the exact revision inspected by discovery with
non-cone sparse checkout limited to the discovered root config and the validated output directory. Figma publish notes
are resolved inside each target job and written directly to a temporary pull-request body file; private checkout data
and publish notes are never uploaded as workflow artifacts.

Webhooks for every configured file are created by the manually triggered `figma-webhooks.yaml` workflow, which defaults
to a dry run:

```shell
yarn workspace @alma-oss/spirit-assets-exporter webhooks --dry-run
```

It reads `FIGMA_ACCESS_TOKEN` (with `webhooks:read` and `webhooks:write` access; for shared automation-token renewal,
see [Renew the Figma Access Token](../README.md#renew-the-figma-access-token)), `FIGMA_WEBHOOK_ENDPOINT`, and
`FIGMA_WEBHOOK_PASSCODE`. It creates missing library publish webhooks and reactivates matching paused webhooks. The Make
scenario behind that endpoint (one Custom webhook for every file, GitHub `repository_dispatch`, secrets in the `figma`
environment) is documented under [Make bridge][make-bridge] in the tokens exporter README.

The orchestrator repository and its Actions run are public. Job names and logs are redacted, and repository-specific
values are masked before checkout, but sparse checkout is a risk reduction rather than a strict confidentiality
boundary: Git and GitHub Actions can still expose repository or tree metadata. Repositories that require zero public
metadata exposure must run synchronization from a private orchestrator instead.

Branch name, commit message, and pull request title are optional and belong only on the `assets` object. Omitted fields
keep these defaults:

- `branch`: `chore/figma-icons-sync-{slug}`
- `commitMessage`: `chore(icons): sync {brand} icons from Figma`
- `pullRequestTitle`: `Chore(icons): Sync {brand} icons from Figma`

Repo-wide defaults live next to `fileKey`. A target may override any of them. `pullRequestTitle` is not copied from
`commitMessage`.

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

Allowed placeholders: `{brand}`, `{slug}`, `{out}`, `{repo}`, `{owner}`. Unknown `{tokens}` fail config parse.

For `branch` only, interpolated `{brand}` and `{out}` are slugified so names like `Práce` stay valid git refs.
`{slug}`, `{repo}`, and `{owner}` are left as-is. If two targets in the same repository resolve to the same branch, that
repository is skipped.

An existing automation branch is kept. A later sync appends a `fixup!` commit for the original App-authored asset sync
commit and preserves later human commits, such as visual-test fixes. The push is a normal fast-forward, so a concurrent
branch update is rejected instead of overwritten.

An open pull request is updated in place. A closed, unmerged pull request is reopened, or a new pull request is opened
when that pull request cannot be reopened. A merged pull request stays merged, and new asset changes open another pull
request. A pull request that was deleted (HTTP 404) or is otherwise gone (HTTP 410) is replaced by a new pull request.
A rerun with no asset changes does not add a commit; it refreshes the open pull request, reopens the closed, unmerged
one, or opens a replacement when that pull request no longer exists.

The configured output directory mirrors the current Figma export. Icons and any other files removed from that export
are deleted, including nested directories inside the output path.

A repository opts in by:

1. installing the same GitHub App, with `Contents: write` and `Pull requests: write`
2. merging a supported Spirit config at the repository root
3. allowing the App to push the automation branch

The target repository does not run the exporter or store Figma credentials.

## Testing

Run the complete package checks with:

```shell
yarn workspace @alma-oss/spirit-assets-exporter test
```

[web-react-figma-config]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/figma.config.json
[adr-019]: ../../docs/decisions/019-figma-tokens-sync.md
[make-bridge]: ../tokens/README.md#make-bridge
[tokens-readme]: ../tokens/README.md#connections-and-workflow
