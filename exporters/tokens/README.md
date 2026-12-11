# Spirit Tokens Exporter

The Spirit Tokens Exporter is a custom exporter for the Spirit Design System, developed by [Alma Career (formerly LMC)][alma-career],
to generate SCSS and JavaScript variables and maps for use in your projects.
Library publish automation and the local `export:figma` / `sync:figma` flows use Figma. The Pulsar library entry
(`generated/exporter.cjs`) still loads the [Supernova][supernova-studio] adapter until that path is removed.

The exporter performs the following operations to ensure an efficient and organized token structure:

- generates a list of styles and structured styles objects from a list of tokens, supporting both CSS and JavaScript outputs,
  with tailored handling for specific token types,
- creates a hierarchical styles object by processing token name parts and categorizing tokens into typography or non-typography types,
- processes typography tokens, organizing them into style objects by breakpoints and name structure,
- processes non-typography tokens and organizes them into the styles object,
- processes theme tokens, generating SCSS maps with color values and CSS variables for each theme,
- generates a SCSS files with CSS values/variables and a JS files with values and styles objects.

## Exported Tokens

The exporter generates two main types of token outputs: Global Tokens and Theme Tokens.

### Global Tokens

Global tokens include all non-theme-related tokens from Supernova, grouped by type and exported as SCSS maps.

#### Outputs

- \_borders.scss - Contains border width values
- \_gradients.scss - Contains gradient values
- \_other.scss - Contains values which do not fit into other categories
- \_radii.scss - Contains border radius values
- \_shadows.scss - Contains shadow values
- \_spacing.scss - Contains spacing values
- \_typography.scss - Contains typography values
- index.scss

The index file contains SCSS forwards of all other outputs.

### Theme Tokens

Theme tokens include all theme-specific tokens (color tokens and shadow length dimension tokens), with the exception of device collections from Supernova.
The exporter creates a dedicated directory for each theme, containing SCSS maps and CSS variables grouped by color categories.

#### Outputs

- \_color-tokens.scss - Contains color CSS variables for each color and mapping to color groups
- \_shadow-tokens.scss - Contains shadow length CSS variables for each shadow length
- index.scss

For each theme, the exporter generates the following files:

- \\{theme_name}\\\_colors.scss - Contains color values and mapping to CSS variables
- \\{theme_name}\\\_shadows.scss - Contains shadow lengths of the theme collection and mapping to CSS variables
- \\{theme_name}\\index.scss

The index files contains SCSS forwards of all other outputs.

### Device Tokens

Device tokens include all tokens from the Device collection in Supernova.
These tokens are exported as SCSS maps and CSS variables, grouped by dimension and string categories.
The exporter processes these tokens to ensure they are updated with the device theme.

- \_devices.scss - Contains dimension and string values and mapping to CSS variables
- index.scss

## Architecture

The exporter pipeline is split into a source adapter and a source-agnostic core:

1. The library entry (`src/index.ts`) loads `src/bin/supernova.ts` and builds `generated/exporter.cjs` for Pulsar.
   Figma automation uses a separate standalone CLI (`src/bin/standalone.ts` → `dist/standalone.mjs`) that runs
   `sync` and `deliver` without Pulsar. Local one-off Figma exports use `src/bin/figma.ts` via `export:figma`.
2. Everything after the adapter (token processors, object processors, generators, filters and helpers)
   works only with the internal model (`TokenCollection`, `DesignToken`) and never imports the source SDK types.
3. The Supernova Pulsar entry stays until that path is removed. Figma is already the source for sync and local export.

To support another source, implement the `SourceAdapter` interface (`src/adapters/SourceAdapter.ts`).

## Sorting

Tokens are sorted alphabetically by their variable name, with numbers compared by their value (`radius-200` comes before `radius-1000`).
Exceptions include Borders, Radii, Spacing, Other tokens, and all tokens from the Device collection which are sorted numerically by their value first and by name second.

Sorting the Device collection by value is what the breakpoints need: the `$breakpoints` map (and the `breakpoints` object in JS) lists them from `0` to the widest.
The breakpoint tools of the web package (`packages/web/src/scss/tools/_breakpoint.scss`) iterate the map in that order and take the next breakpoint as the upper bound of a media query, so a narrower breakpoint must always come first.

Device variants of a token that end up next to each other (the same value and name), and the device keys of a typography style map, follow the fixed order mobile, tablet, desktop (`DEVICE_ORDER` in `src/constants.ts`).
It is the order of the breakpoints, but it does not change the CSS: it puts the variants in the same order whatever order a source lists its devices in (Figma has desktop first, Supernova mobile first), so switching the source does not reorder them.

A device missing from `DEVICE_ORDER` has no fixed place. Its variants are ordered by their value and otherwise keep the source order, and next to the known devices the fixed order is not guaranteed, so add a new device to `DEVICE_ORDER`.

## Development

To generate the data as the adapter hands it to the pipeline (the internal model, not the native Supernova tokens), enable the `generateOriginalDataFiles` option in the `config.local.json` file.
Once activated, the original data will be generated alongside other outputs and stored in the `original-data` folder.

- \_original-tokens.json
- \_original-groups.json

## Source Adapters

The exporter reads tokens through a source adapter (`src/adapters`) that maps the source's own format to the internal
token model (`src/core/types`). Automated sync and `export:figma` use `FigmaAdapter`. The Pulsar library entry still
uses `SupernovaAdapter` (see [Architecture](#architecture)).

### Figma Adapter

`FigmaAdapter` (`src/adapters/figma`) reads a Figma Config file through the Figma REST API: local variables, style
metadata, and the style nodes (properties and variable bindings). One file is one brand. It is wired into the `sync`
and `export:figma` flows.

```ts
const adapter = new FigmaAdapter({ token: process.env.FIGMA_ACCESS_TOKEN, onWarning: console.warn });
const collection = await adapter.fetchTokens({ source: { fileKey: 'BXRF3VABXQm2TGkL0nwS4i' } });
```

The token needs the `file_content:read`, `file_variables:read` and `library_content:read` scopes. The file key is not a
secret.

What the REST API can export is narrower than what the scopes allow:

- The local variables endpoint is only available to full members of a Figma Enterprise organization, so the token must
  belong to one.
- The file key must be the key of the main file, not of a branch. The styles endpoint lists the published styles of a
  main file, so a style that is not published to the library is not exported.

- Only the `Global tokens`, `Theme tokens` and `Device` collections are exported. `Primitives` and remote variables
  are alias sources; remote variables, deleted variables and other collections are skipped with a warning.
- Figma has four generic variable types, so the token type is inferred from the variable's scopes and the group it
  lives in. Ambiguous or conflicting definitions are errors.
- `tokens` has one token per variable (its id is the id of the variable) in the default mode of every collection.
  `themedTokens` has the tokens for each mode of the theme collection (the default one first, tagged with
  `metadata.theme`), and `deviceTokens` the device variables for each mode of the device collection (tagged with
  `metadata.device`, listed in `devices`). Every token carries the kind of its collection in `metadata.collection`.
- A color alias to another exported token becomes a `reference` carrying the value resolved in that mode. An alias to a
  token that is not exported (Primitives) and any numeric or string alias is a plain value, so every reference left can
  be followed through a `TokenIndex` built from the collection.
- Dimensions are emitted in `px`; the px-to-rem rule converts them.
- Malformed names, ambiguous scopes, missing aliases, alias cycles and styles without their node are reported together
  in one error, so a run shows every problem of the file. Unused effect and paint styles only produce warnings.

#### Running Locally

The `export:figma` script runs the adapter from Node.js and writes the generated files to `.build-figma/`. With
`--target <out>` it reads the `tokens.targets` entry with that output directory from the root Spirit config and uses its
`fileKey` and `font.replacements`. With a plain `<fileKey>` the file is exported as is, so the font names from the Figma
file are kept.

The `fileKey` is the part of the Figma file URL after `/design/`. The token is read from `FIGMA_ACCESS_TOKEN`, either
set in the shell or in an `exporters/tokens/.env` file (`FIGMA_ACCESS_TOKEN=...`, ignored by Git). Create a personal
access token with `file_content:read`, `file_variables:read`, and `library_content:read` for local runs. For shared
automation-token renewal, see [Renew the Figma Access Token](../README.md#renew-the-figma-access-token).

```shell
yarn workspace @alma-oss/spirit-tokens-exporter export:figma --target <out>
yarn workspace @alma-oss/spirit-tokens-exporter export:figma <fileKey> [brandId]

yarn workspace @alma-oss/spirit-tokens-exporter export:figma --target packages/design-tokens/src # Spirit Config
```

The `out` of a target is unique, so it identifies the target even when several targets share a `fileKey`.

The `sync:figma` script does what the automation does: it syncs every `tokens.targets` entry of the root Spirit config
into its `out` directory.

```shell
yarn workspace @alma-oss/spirit-tokens-exporter sync:figma
yarn workspace @alma-oss/spirit-tokens-exporter sync:figma --file-key BXRF3VABXQm2TGkL0nwS4i --brand Spirit --out packages/design-tokens/src
```

The `out` directory becomes an exact mirror of the generated files. It must contain only generated files, because
anything else in that directory is removed:

- new files are added
- changed files are updated
- files and nested directories that are no longer generated are deleted

#### Automated Delivery

A Figma library publish of a configured tokens file starts the router workflow `figma-library-publish.yaml` of the Spirit
repository. It reads `tokens.targets` of each GitHub App repository once, and `figma-tokens-sync.yaml` opens or updates
one pull request per source whose `fileKey` matches the published file. The pull request lists the changed token files
and the Figma publish notes. A publish from a file that no repository configures syncs nothing. See [ADR 019][adr-019] for the decision and
[Connections and Workflow](#connections-and-workflow) for the step-by-step flow.

##### Adding a Brand

A new brand is a new Figma tokens file plus a `tokens.targets` entry. It does not need a new Make scenario: every file
shares the [Make bridge](#make-bridge). Adding the config alone does not register Figma webhooks; that step is always
manual in `alma-oss/spirit-design-system`.

###### First Time for a Product Repository

Do this when the product repository is not yet on the Figma sync path (no Spirit GitHub App, or no root
`spirit.config.json` used for assets/tokens sync).

1. Give the Spirit `FIGMA_ACCESS_TOKEN` access to the product tokens file (and keep the `webhooks:read` and
   `webhooks:write` scopes).
2. Install the Spirit GitHub App on the product repository (the same App the assets sync already uses when the repo
   syncs icons).
3. Add a root `spirit.config.json` with a `tokens.targets` entry (`fileKey`, `brand`, `out`, and any
   `font.replacements`). Reuse the existing file if the repo already has one for assets; only append the tokens target.
4. Run **Figma Webhooks** by hand (dry run, then with dry run off) so Figma gets a `LIBRARY_PUBLISH` webhook for the new
   file. Existing webhooks are left alone; the workflow never deletes a webhook.
5. Run **Figma Library Publish** with the new file key once for the first pull request, or wait for a real library
   publish in Figma.

###### Another Target in an Existing Repository

Do this when the product repository already has the Spirit GitHub App and a root `spirit.config.json` (for example it
already syncs assets or another tokens brand).

1. Give the Spirit `FIGMA_ACCESS_TOKEN` access to the new tokens file if it is not already covered.
2. Append a `tokens.targets` entry to the existing `spirit.config.json` (`fileKey`, `brand`, `out`, and any
   `font.replacements`). Do not install the App again and do not create another Make scenario.
3. Run **Figma Webhooks** by hand (dry run, then with dry run off) for the new file's webhook.
4. Run **Figma Library Publish** with the new file key once, or wait for a real library publish in Figma.

After either path, publishing that brand's library in Figma goes through Make into the router like every other file.

The workflows run a standalone CLI that is built from this package without installing the monorepo:

```shell
yarn workspace @alma-oss/spirit-tokens-exporter build:standalone
node exporters/tokens/dist/standalone.mjs sync --repository-root <dir> [--file-key <key> --brand <brand> --out <out>]
node exporters/tokens/dist/standalone.mjs deliver --help
```

`--file-key`, `--brand`, and `--out` are used together to select one target. `sync` also takes `--config`,
`--publish-notes-path`, and `--body-path` for the pull request body. `deliver` commits the `out` directory to the
automation branch, and opens or updates the pull request as the GitHub App.

#### Connections and Workflow

##### Connections

```mermaid
flowchart LR
    subgraph Figma
        assetsFile[Assets file]
        tokensFile[Product tokens files]
    end
    make[Make scenario]
    subgraph spirit[Spirit repository]
        router[figma-library-publish]
        assetsSync[figma-assets-sync]
        tokensSync[figma-tokens-sync]
        webhooks[figma-webhooks]
    end
    subgraph products[Product repositories]
        config[spirit.config.json]
        assetsPr[Assets pull request]
        tokensPr[Tokens pull request]
    end

    assetsFile -- library publish webhook --> make
    tokensFile -- library publish webhook --> make
    make -- repository dispatch: file_key, description --> router
    router -- reads once via GitHub App --> config
    router --> assetsSync
    router --> tokensSync
    assetsSync --> assetsPr
    tokensSync --> tokensPr
    webhooks -- creates missing webhooks --> tokensFile
    webhooks -- creates missing webhooks --> assetsFile
    webhooks -- reads file keys --> config
```

##### Make Bridge

Make ([make.com][make], Celonis) sits outside this repository. It is the only hop between Figma's `LIBRARY_PUBLISH`
webhooks and GitHub Actions. The scenario is not stored in Git; it lives in the Alma Career Make organization and is
owned by whoever maintains the Spirit Figma automation (the same scenario that already forwarded icon publishes).

###### In Make

1. One scenario for every assets and tokens file (not one scenario per brand).
2. A Webhooks → Custom webhook trigger. Its URL is `FIGMA_WEBHOOK_ENDPOINT` in the Spirit repository's `figma`
   GitHub Actions environment. The Make Figma app (OAuth modules such as Watch File Updates) is not used for this
   path.
3. An HTTP (or GitHub) module that `POST`s a `repository_dispatch` to `alma-oss/spirit-design-system` with
   `event_type: figma-library-publish` and `client_payload` `{ file_key, description }` taken from the Figma payload.
4. Optional Make API-key auth on the Custom webhook must stay off for Figma. Figma sends a JSON `passcode`, not an
   `x-make-apikey` header. That passcode is `FIGMA_WEBHOOK_PASSCODE` in the same `figma` environment; invent it once and
   keep it aligned with the webhooks workflow.

###### In Figma

- Figma has no UI for these webhooks. They are created by `figma-webhooks.yaml` (or the assets exporter `webhooks` CLI)
  through the Webhooks API. A file allows at most three webhooks; assets and every product tokens file each need one
  `LIBRARY_PUBLISH` webhook aimed at the same Make URL.
- Publishing the library (not only saving a variable) fires the event. Creating a webhook also sends a `PING` that Make
  may forward as a dispatch.

###### In GitHub

| Secret / piece               | Role                                                                  |
| ---------------------------- | --------------------------------------------------------------------- |
| `FIGMA_WEBHOOK_ENDPOINT`     | Make Custom webhook URL                                               |
| `FIGMA_WEBHOOK_PASSCODE`     | Shared with Figma when registering webhooks                           |
| `FIGMA_ACCESS_TOKEN`         | Reads files and manages webhooks (`webhooks:read` / `webhooks:write`) |
| `GH_APP_*`                   | Discovers product repos and opens pull requests                       |
| `figma-library-publish.yaml` | Router after Make's dispatch (or a manual run with a file key)        |
| `figma-webhooks.yaml`        | Creates missing file webhooks; defaults to dry run; never deletes     |

To verify without waiting on designers: run Figma Library Publish by hand. That skips Make and exercises the same
router and sync jobs.

##### Workflow

```mermaid
sequenceDiagram
    actor Designer
    participant Figma
    participant Make
    participant Router as figma-library-publish
    participant Sync as assets and tokens sync
    participant Product as Product repository

    Designer->>Figma: Publish the library
    Figma->>Make: Webhook with file key and description
    Make->>Router: Repository dispatch
    Router->>Product: List repositories, read root spirit.config.json once
    Router->>Router: Keep the entries matching the file key
    alt No repository configures the file key
        Router-->>Make: Nothing to sync
    else Targets found
        Router->>Sync: Assets matrix and tokens matrix
        Router->>Router: Build and upload the standalone CLIs
        Sync->>Sync: Download the prepared CLI
        Sync->>Product: Sparse checkout of the config and the output directory
        Sync->>Figma: Read the file, fetch the publish notes
        Sync->>Sync: Mirror the generated files
        Sync->>Product: Push the automation branch, open or update the pull request
    end
```

## Naming Rules for Themes

For the proper functionality of themes in the Spirit Tokens Exporter in Supernova, all theme names must adhere to specific conventions.
Themes names are imported to Supernova from Figma, and designers are responsible for following these naming rules to ensure the correct
export of design tokens.

- Spaces are not allowed in theme names, as they disrupt the structure of the generated CSS (SCSS), which relies on precise syntax.
- We recommend using a kebab-case naming format such as `theme-light-default` to ensure consistency and compatibility.

Adhering to these guidelines helps maintain the integrity of the exported files, ensuring they operate smoothly and without errors.

## Handling Invariant and Special Cases

The exporter handles specific exceptions to the general logic of token processing to ensure consistency and correctness:

### Special Cases

- Shadow tokens: each length is wrapped in a CSS variable `--{tokenPrefix}{name}-{offset-x|offset-y|blur-radius|spread-radius}-XX`, where `XX` is the shadow layer number. The original shadow values serve as fallbacks.
  The variables are set per theme from dimension tokens of the theme collection nested under the shadow token path, e.g. `Shadow/shadow-100/offset-x` for the `Shadow/shadow-100` shadow.
  Token names without a layer number belong to the first layer and get the `-01` suffix; lengths of further layers are named with their layer number, e.g. `Shadow/shadow-100/offset-x-02`.
- Gradient tokens: CSS variables are added for gradients, allowing for theme-based color customization and gradient angle adjustments. The original gradient values serve as fallbacks for these CSS variables.
- Color tokens with multiple references – When processing color tokens containing multiple color references (e.g., gradients with multiple stops), the exporter automatically generates numbered CSS variables for each color.
  These variables follow the pattern `--{tokenPrefix}color-{groupName}-{name}-color-XX`, where `XX` is an incremented counter for each color reference in the token. This ensures that all color components of a token remain
  customizable while maintaining a clear and structured naming convention. Additionally, occurrences of `0px` are normalized to `0` for consistency.
- Typography tokens with Link – Typography tokens that include `Link` in their name are intentionally excluded from processing. This ensures that these tokens do not interfere with standard typography styling
  and are not mistakenly included in style mappings.
- Typography tokens with Italic – Typography tokens that include `Italic` in their name are intentionally excluded from processing. Italics are applied with the `.text-italic` helper instead of dedicated token variants.
- Typography font weight tokens – String tokens under `Typography/Font Weight` (e.g. `Bold`, `Semibold Italic`) are intentionally excluded from processing. Typography styles export their weight as a number, so the names are not needed as separate tokens.
- Tokens with `figma-` – Tokens that contain `figma-` in their name are intentionally excluded from processing. This ensures that internal Figma tokens are not included in the exported output.
- `breakpoint-mobile` token: This token is assigned a fixed value of `0`, deviating from standard processing rules. This ensures compatibility with predefined requirements and reflects its role in responsive design settings.

### Invariant Token Aliases

Tokens with a numeric part or specific predefined names are adjusted to follow a consistent naming convention. Currently, the exporter manages the following invariant aliases:

- `radius-full` is transformed into `full`. This logic ensures uniformity in token naming and usage across projects.

The configuration for these invariant aliases is defined in the `src/config/invariantTokensAliasConfig.ts` file. This allows easy customization and extension if needed.

These exceptions are carefully managed to prevent errors and provide a reliable token structure.

### Font Family Replacement

Typography `fontFamily` values can be rewritten with ordered search-and-replace pairs. `search` is a regular expression.
Pairs with an empty `search` or `replace` are skipped, so without configured replacements the exported names stay as
they are in the source.

#### Supernova (Pulsar)

The Supernova entry still reads up to **5** pairs from the pipeline fields in `config.json` / `config.ts`:
`searchFont1` is replaced by `replaceFont1`, and so on through `searchFont5` / `replaceFont5`.

#### Figma (Spirit Config)

The Figma entry (`export:figma --target <out>`) applies the pairs of the selected `tokens.targets` entry in array order, with no limit
on the number of pairs. `--target <out>` selects the entry. Each
target carries its own replacements, the same way `assets.targets` lists per-brand asset outputs. Use a single root
Spirit config: `spirit.config.json` takes precedence over other supported files, including `spirit.config.ts` and
`.spiritrc.json`. The exporter does not merge files.

```json
{
  "tokens": {
    "targets": [
      {
        "fileKey": "BXRF3VABXQm2TGkL0nwS4i",
        "brand": "Spirit",
        "out": "packages/design-tokens/src",
        "font": {
          "replacements": [{ "search": "'Roboto Mono', sans-serif", "replace": "'Roboto Mono', monospace" }]
        }
      }
    ]
  }
}
```

This repository's root `spirit.config.json` uses that pair on the Spirit target so Figma exports keep a monospace
fallback for Roboto Mono.

#### Token Targets (Spirit Config)

`tokens.targets` lists the Figma tokens files a repository wants to receive, the same way `assets.targets` does for
assets. A library publish of a file whose key matches a target syncs the generated files into `out`.

```json
{
  "tokens": {
    "branch": "feature/figma-tokens-sync-{brand}",
    "commitMessage": "chore(design-tokens): sync {brand} tokens from Figma",
    "pullRequestTitle": "Chore(design-tokens): Sync {brand} tokens from Figma",
    "targets": [
      {
        "fileKey": "BXRF3VABXQm2TGkL0nwS4i",
        "brand": "Spirit",
        "out": "packages/design-tokens/src",
        "font": {
          "replacements": [{ "search": "Inter", "replace": "General Sans" }]
        }
      }
    ]
  }
}
```

| Field                                         | Required | Description                                                                                                                                             |
| --------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fileKey`                                     | yes      | Figma file key of the tokens file                                                                                                                       |
| `brand`                                       | yes      | Brand to export                                                                                                                                         |
| `out`                                         | yes      | Output directory relative to the repository root, without `.` or `..` segments                                                                          |
| `font.replacements`                           | no       | Ordered font family replacements for this target                                                                                                        |
| `branch`, `commitMessage`, `pullRequestTitle` | no       | Templates with the placeholders `{brand}`, `{out}`, `{owner}`, `{repo}` and `{slug}`; set them on `tokens` for every target, or on a target to override |

The same `fileKey` can appear for several brands, but a `fileKey`, `brand` and `out` combination must be unique.
`loadRepositoryTokensConfig` validates the section and fails with the config path and the index of the invalid target.

#### Examples

1. **Rename a font to include a dash**:

   | Original Value             | Search         | Replace        | Result                     |
   | -------------------------- | -------------- | -------------- | -------------------------- |
   | `'Comic Sans', sans-serif` | `'Comic Sans'` | `'Comic-Sans'` | `'Comic-Sans', sans-serif` |

2. **Add fallbacks**:

   | Original Value             | Search       | Replace            | Result                           |
   | -------------------------- | ------------ | ------------------ | -------------------------------- |
   | `'Comic Sans', sans-serif` | `sans-serif` | `Wingdings, serif` | `'Comic Sans', Wingdings, serif` |

3. **Change fallback for one font or replace the entire font stack**:

   | Original Value             | Search                     | Replace            | Result             |
   | -------------------------- | -------------------------- | ------------------ | ------------------ |
   | `'Comic Sans', sans-serif` | `'Comic Sans', sans-serif` | `Wingdings, Arial` | `Wingdings, Arial` |

#### Notes

- Multiword font names **must** be wrapped in **single quotes** to ensure proper parsing and handling of spaces.
- **Double quotes** will be removed.

[alma-career]: https://github.com/lmc-eu
[make]: https://www.make.com
[supernova-studio]: https://github.com/Supernova-Studio
[adr-019]: ../../docs/decisions/019-figma-tokens-sync.md
