# Spirit Tokens Exporter

The Spirit Tokens Exporter is a custom exporter for the Spirit Design System, developed by [Alma Career (formerly LMC)][alma-career].
It generates SCSS and JavaScript variables and maps for use in your projects.

The exporter does the following:

- generates lists of styles and structured style objects from tokens, as CSS and JavaScript,
- builds a hierarchical styles object from token name parts and splits tokens into typography and non-typography,
- organizes typography tokens into style objects by breakpoint and name structure,
- organizes non-typography tokens into the styles object,
- generates SCSS maps with color values and CSS variables for each theme,
- writes SCSS files with CSS values and variables, and JS files with values and style objects.

## Exported Tokens

The exporter generates three kinds of token outputs: Global Tokens, Theme Tokens, and Device Tokens.

### Global Tokens

Global tokens are all tokens that are not theme-related. They are grouped by type and exported as SCSS maps.

#### Outputs

- \_borders.scss - Contains border width values
- \_gradients.scss - Contains gradient values
- \_other.scss - Contains values which do not fit into other categories
- \_radii.scss - Contains border radius values
- \_shadows.scss - Contains shadow values
- \_spacing.scss - Contains spacing values
- \_typography.scss - Contains typography values
- index.scss

The index file forwards all other outputs.

### Theme Tokens

Theme tokens are the theme-specific tokens: color tokens and shadow length dimension tokens. Device collections are not included.
The exporter creates a directory for each theme. It holds SCSS maps and CSS variables grouped by color category.

#### Outputs

- \_color-tokens.scss - Contains color CSS variables for each color and mapping to color groups
- \_shadow-tokens.scss - Contains shadow length CSS variables for each shadow length
- index.scss

For each theme, the exporter generates these files:

- \\{theme_name}\\\_colors.scss - Contains color values and mapping to CSS variables
- \\{theme_name}\\\_shadows.scss - Contains shadow lengths of the theme collection and mapping to CSS variables
- \\{theme_name}\\index.scss

The index files forward all other outputs.

### Device Tokens

Device tokens are all tokens from the Device collection.
They are exported as SCSS maps and CSS variables, grouped by dimension and string categories.
The exporter updates them with the device theme.

- \_devices.scss - Contains dimension and string values and mapping to CSS variables
- index.scss

## Architecture

The exporter pipeline has two parts: a source adapter and a source-agnostic core.

1. The source adapter reads the source and maps it to the internal model (`TokenCollection`, `DesignToken`).
2. The core works only with the internal model. Token processors, object processors, generators, filters, and helpers
   never import the source SDK types.

To support another source, implement the `SourceAdapter` interface (`src/adapters/SourceAdapter.ts`).
The adapters that exist are listed in [Source Adapters][source-adapters].

## Sorting

Tokens are sorted alphabetically by variable name. Numbers are compared by value (`radius-200` comes before `radius-1000`).

Borders, Radii, Spacing, Other tokens, and all Device collection tokens are sorted differently.
They are sorted numerically by value first and by name second.

The Device collection needs this order for the breakpoints. The `$breakpoints` map (and the `breakpoints` object in JS) lists them from `0` to the widest.
The breakpoint tools of the web package (`packages/web/src/scss/tools/_breakpoint.scss`) iterate the map in that order.
They take the next breakpoint as the upper bound of a media query, so a narrower breakpoint must come first.

Device variants of a token that end up next to each other (same value and name) follow a fixed order: mobile, tablet, desktop.
The device keys of a typography style map follow it too. The order is defined by `DEVICE_ORDER` in `src/constants.ts`.
It does not change the CSS. It keeps the output stable whatever order the source lists its devices in.

A device missing from `DEVICE_ORDER` has no fixed place. Its variants are ordered by value and otherwise keep the source order.
Add a new device to `DEVICE_ORDER`.

## Handling Invariant and Special Cases

The exporter handles specific exceptions to the general token logic. They keep the output consistent and correct.

### Special Cases

- **Shadow tokens**: each length is wrapped in a CSS variable.
  - Pattern: `--{tokenPrefix}{name}-{offset-x|offset-y|blur-radius|spread-radius}-XX`, where `XX` is the shadow layer number.
  - The original shadow values serve as fallbacks.
  - The variables are set per theme from dimension tokens of the theme collection nested under the shadow token path, e.g. `Shadow/shadow-100/offset-x` for the `Shadow/shadow-100` shadow.
  - Token names without a layer number belong to the first layer and get the `-01` suffix.
  - Lengths of further layers carry their layer number, e.g. `Shadow/shadow-100/offset-x-02`.
- **Gradient tokens**: CSS variables are added for gradients.
  - They allow theme-based color customization and gradient angle adjustments.
  - The original gradient values serve as fallbacks.
- **Color tokens with multiple references**: a token with several color references (e.g. a gradient with multiple stops) gets a numbered CSS variable for each color.
  - Pattern: `--{tokenPrefix}color-{groupName}-{name}-color-XX`, where `XX` counts the color references in the token.
  - Every color component stays customizable.
  - Occurrences of `0px` are normalized to `0`.
- **Typography tokens with Link**: tokens with `Link` in their name are excluded. They would interfere with standard typography styling and style mappings.
- **Typography tokens with Italic**: tokens with `Italic` in their name are excluded. Italics are applied with the `.text-italic` helper instead of dedicated token variants.
- **Typography font weight tokens**: string tokens under `Typography/Font Weight` (e.g. `Bold`, `Semibold Italic`) are excluded. Typography styles export their weight as a number, so the names are not needed as separate tokens.
- **Tokens with `figma-`**: tokens with `figma-` in their name are excluded. Internal Figma tokens do not belong in the output.
- **`breakpoint-mobile` token**: it has a fixed value of `0`, which deviates from standard processing. This reflects its role in responsive design.

### Invariant Token Aliases

Tokens with a numeric part or a predefined name are adjusted to follow a consistent naming convention.
Currently, the exporter manages these invariant aliases:

- `radius-full` is transformed into `full`. This keeps token naming uniform across projects.

The aliases are configured in `src/config/invariantTokensAliasConfig.ts`. Add new ones there.

## Font Family Replacement

Typography `fontFamily` values can be rewritten with ordered search-and-replace pairs.
`search` is a regular expression. Pairs with an empty `search` or `replace` are skipped.
Without configured pairs, the exported font names stay as they are in the source.
Each adapter has its own way to configure the pairs, see [Source Adapters][source-adapters].

### Examples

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

### Notes

- Multiword font names **must** be wrapped in **single quotes**. Otherwise, spaces are not parsed correctly.
- **Double quotes** are removed.

## Source Adapters

A source adapter (`src/adapters`) maps the source's own format to the internal token model (`src/core/types`).
The exporter has two adapters:

- [Figma Adapter][figma-adapter] for library publish automation and the local `export:figma` and `sync:figma` scripts
- [Supernova Adapter][supernova-adapter] for the Pulsar library entry

### Figma Adapter

`FigmaAdapter` (`src/adapters/figma`) reads a Figma Config file through the Figma REST API.
It reads local variables, style metadata, and the style nodes (properties and variable bindings).
One file is one brand.

```ts
const adapter = new FigmaAdapter({ token: process.env.FIGMA_ACCESS_TOKEN, onWarning: console.warn });
const collection = await adapter.fetchTokens({ source: { fileKey: 'BXRF3VABXQm2TGkL0nwS4i' } });
```

#### Access

The token needs the `file_content:read`, `file_variables:read`, and `library_content:read` scopes.
The file key is not a secret.

The REST API can export less than the scopes allow:

- The local variables endpoint is only available to full members of a Figma Enterprise organization. The token must belong to one.
- The file key must be the key of the main file, not of a branch.
- The styles endpoint lists only published styles. A style that is not published to the library is not exported.

#### Mapping

- Only the `Global tokens`, `Theme tokens`, and `Device` collections are exported.
  `Primitives` and remote variables are alias sources. Remote variables, deleted variables, and other collections are skipped with a warning.
- Figma has four generic variable types. The token type is inferred from the variable's scopes and group. Ambiguous or conflicting definitions are errors.
- `tokens` has one token per variable in the default mode of every collection. The token id is the id of the variable.
- `themedTokens` has the tokens for each mode of the theme collection. The default mode comes first, tagged with `metadata.theme`.
- `deviceTokens` has the device variables for each mode of the device collection. They are tagged with `metadata.device` and listed in `devices`.
- Every token carries the kind of its collection in `metadata.collection`.
- A color alias to another exported token becomes a `reference` with the value resolved in that mode.
  Every reference left can be followed through a `TokenIndex` built from the collection.
- An alias to a token that is not exported (Primitives) and any numeric or string alias is a plain value.
- Dimensions are emitted in `px`. The px-to-rem rule converts them.
- Malformed names, ambiguous scopes, missing aliases, alias cycles, and styles without their node are reported together in one error.
  A run shows every problem of the file. Unused effect and paint styles only produce warnings.

#### Configuration

The Figma flows read the `tokens` section of the root Spirit config.
`tokens.targets` lists the Figma tokens files a repository wants to receive, the same way `assets.targets` does for assets.
A library publish of a file whose key matches a target syncs the generated files into `out`.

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
          "replacements": [{ "search": "'Roboto Mono', sans-serif", "replace": "'Roboto Mono', monospace" }]
        }
      }
    ]
  }
}
```

| Field                                         | Required | Description                                                                                                       |
| --------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------- |
| `fileKey`                                     | yes      | Figma file key of the tokens file                                                                                 |
| `brand`                                       | yes      | Brand to export                                                                                                   |
| `out`                                         | yes      | Output directory relative to the repository root, without `.` or `..` segments                                    |
| `font.replacements`                           | no       | Ordered [font family replacements][font-family-replacement] for this target, with no limit on the number of pairs |
| `branch`, `commitMessage`, `pullRequestTitle` | no       | Templates, see [Pull Requests][pull-requests]; set them on `tokens` for every target, or on a target to override  |

- The `out` of a target is unique, so it identifies the target even when several targets share a `fileKey`.
- The same `fileKey` can appear for several brands, but a `fileKey`, `brand`, and `out` combination must be unique.
- `loadRepositoryTokensConfig` validates the section. It fails with the config path and the index of the invalid target.
- `spirit.config.json` takes precedence over other supported files, including `spirit.config.ts` and `.spiritrc.json`.
  The exporter does not merge files, so use a single root Spirit config.

The root `spirit.config.json` of this repository uses the font pair above on the Spirit target.
It keeps a monospace fallback for Roboto Mono in the Figma exports.

#### Running Locally

The `export:figma` script runs the adapter from Node.js and writes the generated files to `.build-figma/`.

- `--target <out>` reads the `tokens.targets` entry with that output directory. It uses its `fileKey` and `font.replacements`.
- A plain `<fileKey>` exports the file as is, so the font names from the Figma file are kept.

```shell
yarn workspace @alma-oss/spirit-tokens-exporter export:figma --target <out>
yarn workspace @alma-oss/spirit-tokens-exporter export:figma <fileKey> [brandId]

yarn workspace @alma-oss/spirit-tokens-exporter export:figma --target packages/design-tokens/src # Spirit Config
```

The `fileKey` is the part of the Figma file URL after `/design/`.
The token is read from `FIGMA_ACCESS_TOKEN`. Set it in the shell or in an `exporters/tokens/.env` file (`FIGMA_ACCESS_TOKEN=...`, ignored by Git).
For local runs, create a personal access token with the scopes from [Access][access].
To renew the shared automation token, see [Renew the Figma Access Token][renew-figma-access-token].

The `sync:figma` script does what the automation does. It syncs every `tokens.targets` entry into its `out` directory.

```shell
yarn workspace @alma-oss/spirit-tokens-exporter sync:figma
yarn workspace @alma-oss/spirit-tokens-exporter sync:figma --file-key BXRF3VABXQm2TGkL0nwS4i --brand Spirit --out packages/design-tokens/src
```

The `out` directory becomes an exact mirror of the generated files.
It must contain only generated files, because anything else in it is removed:

- new files are added
- changed files are updated
- files and nested directories that are no longer generated are deleted

#### Automated Delivery

A Figma library publish of a configured tokens file syncs the generated files into every repository that configures it.
The router, Make bridge, webhooks, and pull request behavior are shared with the assets exporter.
See [Automated Delivery][automated-delivery] for them.

For tokens, `figma-tokens-sync.yaml` does the sync.

- It opens or updates one pull request per `tokens.targets` entry whose `fileKey` matches the published file.
- The pull request lists the changed token files and the Figma publish notes.
- A publish from a file that no repository configures syncs nothing.

Omitted pull request fields keep these defaults:

- `branch`: `chore/figma-tokens-sync-{slug}`
- `commitMessage`: `chore(design-tokens): sync {brand} tokens from Figma`
- `pullRequestTitle`: `chore(design-tokens): sync {brand} tokens from Figma`

The workflows run a standalone CLI. It is built from this package without installing the monorepo:

```shell
yarn workspace @alma-oss/spirit-tokens-exporter build:standalone
node exporters/tokens/dist/standalone.mjs sync --repository-root <dir> [--file-key <key> --brand <brand> --out <out>]
node exporters/tokens/dist/standalone.mjs deliver --help
```

- `--file-key`, `--brand`, and `--out` are used together to select one target.
- `sync` also takes `--config`, `--publish-notes-path`, and `--body-path` for the pull request body.
- `deliver` commits the `out` directory to the automation branch. It opens or updates the pull request as the GitHub App.

##### Adding a Brand

A new brand is a new Figma tokens file plus a `tokens.targets` entry.
It does not need a new Make scenario, because every file shares the [Make Bridge][make-bridge].
Adding the config does not register the Figma webhooks. That step is always manual in `alma-oss/spirit-design-system`.

For a product repository that is not yet on the Figma sync path:

1. Give the Spirit `FIGMA_ACCESS_TOKEN` access to the product tokens file. Keep the `webhooks:read` and `webhooks:write` scopes.
2. [Opt in][opting-in] the repository. Install the Spirit GitHub App, the same one the assets sync uses.
3. Add a root `spirit.config.json` with a `tokens.targets` entry. If the repository already has one for assets, append the tokens target.
4. Run **Figma Webhooks** by hand, first as a dry run and then with dry run off. Figma gets a `LIBRARY_PUBLISH` webhook for the new file.
   See [Figma Webhooks][figma-webhooks].
5. Run **Figma Library Publish** with the new file key for the first pull request, or wait for a real library publish.

For a repository that already has the Spirit GitHub App and a root `spirit.config.json`:

1. Give the Spirit `FIGMA_ACCESS_TOKEN` access to the new tokens file if it is not covered yet.
2. Append a `tokens.targets` entry to the existing config. Do not install the App again.
3. Run steps 4 and 5 from the list above.

### Supernova Adapter

`SupernovaAdapter` reads the tokens of a [Supernova][supernova-studio] workspace.
The library entry (`src/index.ts`) loads `src/bin/supernova.ts` and builds `generated/exporter.cjs` for Pulsar.

#### Font Family Replacement

The Supernova entry reads up to **5** pairs from the pipeline fields in `config.json` / `config.ts`.
`searchFont1` is replaced by `replaceFont1`, and so on through `searchFont5` / `replaceFont5`.
See [Font Family Replacement][font-family-replacement] for the rules and examples.

#### Naming Rules for Themes

Theme names are imported to Supernova from Figma. Designers are responsible for following these naming rules.
They keep the export of design tokens correct.

- Spaces are not allowed in theme names. They break the structure of the generated CSS (SCSS).
- Use kebab-case, such as `theme-light-default`, for consistency and compatibility.

#### Development

To inspect the data as the adapter hands it to the pipeline, enable the `generateOriginalDataFiles` option in `config.local.json`.
This is the internal model, not the native Supernova tokens.
The original data is then generated next to the other outputs and stored in the `original-data` folder.

- \_original-tokens.json
- \_original-groups.json

[access]: #access
[alma-career]: https://github.com/lmc-eu
[automated-delivery]: ../README.md#automated-delivery
[figma-adapter]: #figma-adapter
[figma-webhooks]: ../README.md#figma-webhooks
[font-family-replacement]: #font-family-replacement
[make-bridge]: ../README.md#make-bridge
[opting-in]: ../README.md#opting-in
[pull-requests]: ../README.md#pull-requests
[renew-figma-access-token]: ../README.md#renew-the-figma-access-token
[source-adapters]: #source-adapters
[supernova-adapter]: #supernova-adapter
[supernova-studio]: https://github.com/Supernova-Studio
