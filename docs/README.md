# Design System Documentation

Every component page on the docsite is built from a component spec. A spec says which tabs the page has, their order, and where each tab's content comes from. The specs follow the [Design System Documentation Schema][dsds] (DSDS) version 0.25.1.

The specs are the only source of the component pages. The docsite does not look for files to decide which components or tabs exist. A component that is not listed has no page, and a tab that is not listed returns 404, even if its file exists.

## Layout

- [`spirit.dsds.yaml`][spirit-dsds] next to this file is the global spec, a DSDS base document. It has one `system` entry and one `rel: file` ref per component, sorted by id.
- `components/<id>/` is one folder per component, named in kebab-case, for example `button` or `split-tag`. It holds:
  - `<Name>.dsds.yaml`, the DSDS `component` entry, named after the folder in PascalCase, for example `Button.dsds.yaml` or `SplitTag.dsds.yaml`. Its `id` must match the folder name.
  - The Markdown of the documentation tabs: `overview.md`, `design.md`, and `accessibility.md`. `yarn supernova:extract` writes these files until Cutover, see [scripts/supernova-extract/README.md][supernova-extract].

- `components/<id>/sections/` holds the Markdown sections that a component README is built from, see [Component README](#component-readme).
- `sections/` holds the sections that all components share.

The Web and React READMEs, the previews, and `playground.json` stay with the code in `packages/web` and `packages/web-react`. A component with a `spirit.readme` extension has its READMEs built from the sections.

## Component Entry

```yaml
kind: component
id: card
name: Card
description: Card is a compact container for organizing and displaying content about a single topic.

metadata:
  status:
    status: stable

refs:
  - href: https://www.figma.com/design/w9Ca4hvkuYLshsrHu1bYwT/Spirit-UI-KIT?node-id=22510-7841
    rel: design
    role: Figma component

$extensions:
  spirit.docsite:
    context: Tabs of the component page on the Spirit docsite, in the order they are shown.
    tabs:
      - id: guidelines
        source:
          kind: markdown
          path: ./overview.md
      - id: web
        source:
          kind: markdown
          path: ../../../packages/web/src/scss/components/Card/README.md
      - id: react-preview
        source:
          kind: react-preview
          component: Card
```

- `name` is the display name, and also the name of the spec file.
- An experimental component has `status: experimental`, and that is the only place that says so. No folder, file name, `id`, or `name` under `docs` carries an `unstable` or `UNSTABLE_` prefix. The docsite adds it to the URL, `/components/unstable-<id>`, and to the web-react directory name, `UNSTABLE_<Name>`.
- `description` is the one-sentence description of the detail header and the Markdown exports. The catalog cards keep their own copy.
- `refs` with `rel: design` is the Figma link of the component. The detail header shows it as "Open in Figma", and the docsite falls back to the Spirit UI Kit when there is none. A component has at most one design ref, and its `href` must be an absolute `https` URL.
- `$extensions.spirit.docsite.tabs` lists the tabs in display order. The first tab must be `guidelines`, which is the component URL.
- A tab can set `placeholder: true` when its page is not written yet. The page stays on the docsite, and the LLM exports (`llms.txt`, `llms-full.txt`, and `?format=md`) skip it.
- A source `path` is relative to the folder of the spec, the way DSDS resolves relative paths.

## Tabs

| `id`            | Source `kind`   | `path` or `component`                                                |
| --------------- | --------------- | -------------------------------------------------------------------- |
| `guidelines`    | `markdown`      | `./overview.md`                                                      |
| `design`        | `markdown`      | `./design.md`                                                        |
| `accessibility` | `markdown`      | `./accessibility.md`                                                 |
| `web`           | `markdown`      | `../../../packages/web/src/scss/components/<Component>/README.md`    |
| `react`         | `markdown`      | `../../../packages/web-react/src/components/<Component>/README.md`   |
| `web-preview`   | `web-preview`   | `../../../packages/web/src/scss/components/<Component>/preview.html` |
| `react-preview` | `react-preview` | `component` is the web-react directory name, for example `Card`      |

Rules the loader enforces:

- Each tab id appears once and must be one of the IDs above.
- A declared file must exist and must stay inside the repository. A missing file, an unknown tab, or a wrong source kind fails the build and names the component, tab, and source.
- The React preview module is `packages/web-react/src/components/<Component>/preview/index.ts`.
- Every directory in `packages/web-react/src/components` must have a spec. A unit test checks it.

## Component README

A component spec can build the `README.md` files of the component from a few Markdown sections and generated parts. The README files stay committed in `packages/web` and `packages/web-react`, so GitHub, npm, and the docsite tabs read them as before. The spec lists which parts a README has, and in which order.

The extension lives next to `spirit.docsite` in the spec:

```yaml
$extensions:
  spirit.readme:
    web-react:
      output: ../../../packages/web-react/src/components/Button/README.md
      parts:
        - section: web-react/usage
        - section: web-react/accessibility
        - api:
            type: "SpiritButtonProps<'button', void, void>"
        - section: web-react/api-notes
```

Each key under `spirit.readme` is one README, for example `web` or `web-react`. `output` is the file that is built, relative to the spec. `parts` are added in the listed order, after the `# Name` heading and the description of the spec, which every README starts with:

| Part                  | Content                                                                                            |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| `section: <dir>/<id>` | `docs/components/<component>/sections/<dir>/<id>.md`, where `<dir>` is `common` or the README name |
| `global: <id>`        | `docs/sections/<id>.md`, a section that every component can use, for example a shared note         |
| `api`                 | A heading and a table of the props, generated from TypeScript (React READMEs), see below           |

Rules for the sections:

- Keep sections big and few. Write one `usage` section with all the examples of the README, and an `accessibility` section when the component has one. Do not write a file per example.
- Split a section only where a generated part has to come in between, or where the text is reused by more than one README. A section ends where a generated API table begins.
- A section starts with its own heading and holds the example code. Sections in `common/` are used by more than one README, so keep code that differs between Web and React in `web/` and `web-react/`.
- A section keeps its reference-style link definitions at its end. The build merges them, sorted, at the end of the README. One label with two different URLs, or a link without a definition, fails the build.
- A README is a build result. Do not edit it by hand, edit the sections and run the commands below. A hand edit is overwritten by the next build, and the `Component READMEs` job of the CI fails until the README matches the build.

The `api` part reads the props with [react-docgen-typescript][react-docgen-typescript] from the type in `type`. It writes `## API` above the table. `title` and `level` change the heading, for example `level: 3` for the table of a subcomponent. Use as many `api` parts as the README has tables:

- Description comes from the JSDoc of the prop, the default from its `@default` JSDoc tag, and "Required" from the optional marker. Write them in the props interface, for example in `packages/web-react/src/types/button.ts`.
- HTML attributes, style props, and context props are left out. The `api-footer` global section describes them, and the build adds it once, right below the last `api` part, so a spec does not list it. A section that follows the last `api` part, for example `api-notes`, comes after the footer. `exclude` lists more props to leave out.
- The type cell is resolved from the TypeScript types. The build follows the aliases, unions, and conditional types of the prop, and sees through `NonNullable`, `Partial`, `Required`, `Readonly`, and `SingleOrResponsive`. Tell in the JSDoc that a prop accepts an object of responsive values, the cell does not. A type listed in [`docs/components/type-links.yaml`][type-links] becomes a link, for example `ButtonSizesType` becomes `[Size dictionary][dictionary-size]`, string literals are listed as code, for example `` `button` \| `submit` \| `reset` ``, and an object type next to a link is written as `` `object` ``. The link definitions are added to the README, so a section does not repeat them. Add a type to `type-links.yaml` once and every component README uses it.
- A type that is neither listed nor made of up to eight string literals is printed as TypeScript writes it.
- `typeLinks` in the `api` part is an override for the rare prop that the types do not describe well, for example a type that unions several token types. It replaces the type cell of a prop, keyed by the prop name or by the exact type text, and its link definitions must be in a section of the README.
- Make the descriptions in the JSDoc good enough for readers of the README. Keep links to a README heading out of them, because the JSDoc is also shown in editor hovers, where the anchor points at nothing. Put such a link in a section, for example in `api-notes`.

A component with subcomponents, such as Card, lists a section and a table for each subcomponent in the order of its README. A table of a subcomponent is one level deeper, and the shared footer follows the last table:

```yaml
parts:
  - section: web-react/card
  - api: { type: "SpiritCardProps<'article'>", level: 3 }
  - section: web-react/card-media
  - api: { type: SpiritCardMediaProps, level: 3 }
  - section: web-react/accessibility
```

Commands, run from the repository root:

```bash
yarn readme:build          # write the READMEs of all components
yarn readme:build button   # write the READMEs of one component
yarn readme:check          # fail when a README differs from the build, also part of `yarn test` and run in CI
```

The tool is documented in [scripts/component-readme/README.md][component-readme].

## Adding a Component

1. Create `docs/components/<id>/` with `<Name>.dsds.yaml` and `overview.md`, plus any other tab Markdown.
2. Add a `rel: file` ref to [`spirit.dsds.yaml`][spirit-dsds], keeping the refs sorted by id.
3. Add the component to a category in [`docs/component-categories.yaml`][component-categories].
4. Run the validator below and `yarn workspace @alma-oss/spirit-docsite test`.
5. Start the docsite and open `/components/<id>`, or `/components/unstable-<id>` for an experimental component, and each tab.

## Validating

Check the specs with the reference validator, pinned to commit `90cfc15` of the [DSDS repository][dsds-repository]:

```bash
git clone https://github.com/somerandomdude/design-system-documentation-schema /tmp/dsds
git -C /tmp/dsds checkout 90cfc15
cd /tmp/dsds && npm ci
node scripts/validate/validate.js --strict <repo>/docs/spirit.dsds.yaml <repo>/docs/components/*/*.dsds.yaml
```

The validator checks the DSDS fields. It skips `$extensions`, so the docsite loader checks the `spirit.docsite` tabs.

[component-categories]: ./component-categories.yaml
[component-readme]: ../scripts/component-readme/README.md
[dsds]: https://designsystemdocspec.org/v0.25.1/
[dsds-repository]: https://github.com/somerandomdude/design-system-documentation-schema
[react-docgen-typescript]: https://github.com/styleguidist/react-docgen-typescript
[spirit-dsds]: ./spirit.dsds.yaml
[supernova-extract]: ../scripts/supernova-extract/README.md
[type-links]: ./components/type-links.yaml
