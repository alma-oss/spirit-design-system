# Spirit Tokens Exporter

The Spirit Tokens Exporter is a custom exporter for the Spirit Design System, developed by [Alma Career (formerly LMC)][alma-career],
to generate SCSS and JavaScript variables and maps for use in your projects.
Built for seamless integration with [Supernova][supernova-studio], the exporter processes design tokens extracted from Figma through Supernova,
transforming them into a structured set of reusable styles.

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

1. The entry (`src/index.ts`, which loads `src/bin/supernova.ts`) calls a source adapter, currently `SupernovaAdapter` (`src/adapters/supernova`).
   The adapter is the only place that uses the Supernova SDK types: it fetches tokens, groups and themes,
   resolves the themes and devices, and maps everything to the internal model (`src/core/types`).
2. Everything after the adapter (token processors, object processors, generators, filters and helpers)
   works only with the internal model (`TokenCollection`, `DesignToken`) and never imports the SDK types.
3. `generateTokens` (`src/generators/generateTokens.ts`) turns a collection into files, one output format at a time.
   It yields the files lazily, one by one, as an `Iterable<OutputFile>`.
4. A writer (`src/writers`) takes the files and puts them where they belong:
   `createFileSystemWriter` writes them to a directory as they are generated (the `export:figma` script),
   and `supernovaWriter` (`src/adapters/supernova/fileWriter.ts`) collects them as the files of the Supernova SDK.

```ts
const collection = await adapter.fetchTokens(config); // source -> internal model
const files = generateTokens(collection, { formats: ['scss', 'ts'], fontReplacements }); // model -> files
createFileSystemWriter(directory).write(files); // files -> destination
```

To support another source, implement the `SourceAdapter` interface (`src/adapters/SourceAdapter.ts`).
To write the files somewhere else, implement the `Writer` interface (`src/writers/Writer.ts`).

### Output Formats

The `formats` option is a list of names from the registry in `src/formats`, both `scss` and `ts` by default.
An unknown name fails before any file is generated.

A format (a `FormatGenerator`) owns everything that differs between the output syntaxes:
the names of the files and directories, the barrel files, the themes root file, and the syntax of the declarations,
names and objects. What is shared (splitting the tokens into global, theme and device sections and deciding which files
exist) is done once for all the formats in `generateTokens`, so the token and object processors never check which
format they generate.

To add a format, for example `json`:

1. Implement `FormatGenerator` (`src/formats/Format.ts`) in `src/formats/json.ts`, see `scss.ts` and `ts.ts`.
2. Add it to the `formats` registry in `src/formats/index.ts`.
3. Add tests of its syntax methods and extend the golden snapshot (`src/generators/__tests__/outputGolden.test.ts`),
   which guards the generated output of the whole pipeline.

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
token model (`src/core/types`). The Supernova adapter is the one the pipeline runs on today.

### Figma Adapter

`FigmaAdapter` (`src/adapters/figma`) reads a Figma Config file through the Figma REST API: local variables, style
metadata, and the style nodes (properties and variable bindings). One file is one brand. It is not wired into the
pipeline yet.

```ts
const adapter = new FigmaAdapter({ token: process.env.FIGMA_ACCESS_TOKEN, onWarning: console.warn });
const collection = await adapter.fetchTokens({ source: { fileKey: 'BXRF3VABXQm2TGkL0nwS4i' } });
```

The token needs the `file_content:read`, `file_variables:read` and `library_content:read` scopes. The file key is not a
secret.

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

The `export:figma` script runs the adapter from Node.js and writes the generated files to `.build-figma/`, the way the
Supernova run fills `.build/`. Font replacements are not applied yet.

The `fileKey` is the part of the Figma file URL after `/design/`. The token is read from `FIGMA_ACCESS_TOKEN`, either
set in the shell or in an `exporters/tokens/.env` file (`FIGMA_ACCESS_TOKEN=...`, ignored by Git).

```shell
yarn workspace @alma-oss/spirit-tokens-exporter export:figma <fileKey> [brandId]

yarn workspace @alma-oss/spirit-tokens-exporter export:figma BXRF3VABXQm2TGkL0nwS4i # Spirit Config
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

### Font Family Replacement (Supernova)

The `fontFamily` in Typography can be replaced using Supernova pipeline fields defined in `config.json` and their corresponding types in `config.ts`.
This allows replacement for up to **5** font families.

#### Replacement Logic

- `searchFont1` is replaced by `replaceFont1`. If `replaceFont1` is empty, the default value from Figma is used.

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

### TODO: Font Family Replacement (Figma Adapter)

**TODO ([DS-2877][ds-2877]):** this is not implemented yet, so a Figma run keeps the plain font names from the file.

The Figma adapter has no pipeline fields, so the replacements are planned to come from the Spirit config file instead.
The proposed shape is a `tokens` section with any number of pairs, applied in order, where `search` is a regular
expression. The final file name, lookup and shape are decided in [DS-2877][ds-2877]:

```json
{
  "tokens": {
    "fontReplacements": [
      { "search": "Inter", "replace": "General Sans" },
      { "search": "'Roboto Mono', sans-serif", "replace": "'Roboto Mono', monospace" }
    ]
  }
}
```

[alma-career]: https://github.com/lmc-eu
[ds-2877]: https://almacareer.atlassian.net/browse/DS-2877
[supernova-studio]: https://github.com/Supernova-Studio
