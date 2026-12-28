# Design System Documentation

Every component page on the docsite is built from a component spec. A spec says which tabs the page has, their order, and where each tab's content comes from. The specs follow the [Design System Documentation Schema][dsds] (DSDS) version 0.25.1.

The specs are the only source of the component pages. The docsite does not look for files to decide which components or tabs exist. A component that is not listed has no page, and a tab that is not listed returns 404, even if its file exists.

## Layout

- [`spirit.dsds.yaml`][spirit-dsds] next to this file is the global spec, a DSDS base document. It has one `system` entry and one `rel: file` ref per component, sorted by id.
- `components/<id>/` is one folder per component, named in kebab-case, for example `button` or `split-tag`. It holds:
  - `<Name>.dsds.yaml`, the DSDS `component` entry, named after the folder in PascalCase, for example `Button.dsds.yaml` or `SplitTag.dsds.yaml`. Its `id` must match the folder name.
  - The Markdown of the documentation tabs: `overview.md`, `design.md`, and `accessibility.md`. `yarn supernova:extract` writes these files until Cutover, see [scripts/supernova-extract/README.md][supernova-extract].

The Web and React READMEs, the previews, and `playground.json` stay with the code in `packages/web` and `packages/web-react`.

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
    context: Platform status and tabs of the component page on the Spirit docsite, with the tabs in the order they are shown.
    platforms:
      figma:
        status: up-to-date
      web:
        status: not-available
        tooltip: Use the React component instead.
      react:
        status: up-to-date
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
- `$extensions.spirit.docsite.platforms` says where the component is available. See [Platform Status](#platform-status).
- `$extensions.spirit.docsite.tabs` lists the tabs in display order. The first tab must be `guidelines`, which is the component URL.
- A tab can set `placeholder: true` when its page is not written yet. The page stays on the docsite, and the LLM exports (`llms.txt`, `llms-full.txt`, and `?format=md`) skip it.
- A source `path` is relative to the folder of the spec, the way DSDS resolves relative paths.

## Platform Status

The detail header shows the status under "Copy page". An experimental component also has an "Unstable" tag there, from `metadata.status`. Stable is the default and has no tag. The Markdown exports list the platforms too, and always say "Stable" or "Unstable".

- `figma`, `web`, and `react` are all required, and no other platform is allowed. The docsite shows `web` as "Web Package" and `react` as "React Package".
- `status` is `up-to-date`, `outdated`, or `not-available`.
- `tooltip` is an optional text. It can contain inline Markdown links, for example `Available only as [typography helpers](/helpers/typography).`, and no other Markdown. A link target is a site path that starts with one `/`, or an absolute `https` URL. The tooltip of the platform always shows the status, for example "Web Package: Not available", and this text below it.

An unknown platform, an unknown status, an empty tooltip, or a wrong link target fails the build and names the component.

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

The validator checks the DSDS fields. It skips `$extensions`, so the docsite loader checks the `spirit.docsite` platforms and tabs.

[component-categories]: ./component-categories.yaml
[dsds]: https://designsystemdocspec.org/v0.25.1/
[dsds-repository]: https://github.com/somerandomdude/design-system-documentation-schema
[spirit-dsds]: ./spirit.dsds.yaml
[supernova-extract]: ../scripts/supernova-extract/README.md
