# Component Docs

> **Status:** the loader and the pilot specs for `button`, `card`, and `text` are in place. The docsite does not read the specs yet, so it still discovers pages from the files. The remaining specs and the switch follow in the same stack.

Every component page on the docsite is built from a component spec. A spec says which tabs the page has, their order, and where each tab's content comes from. The specs follow the [Design System Documentation Schema][dsds] (DSDS) version 0.25.0.

The specs are the only source of the component pages. The docsite does not look for files to decide which components or tabs exist. A component that is not listed has no page, and a tab that is not listed returns 404, even if its file exists.

## Layout

- [`spirit.dsds.yaml`][spirit-dsds] in the repository root is the global spec, a DSDS base document. It has one `system` entry and one `rel: file` ref per component, sorted by id.
- `docs/components/<id>/` is one folder per component, named after its URL slug, for example `button` or `unstable-combobox`. It holds:
  - `component.dsds.yaml`, the DSDS `component` entry. Its `id` must match the folder name.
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

- `name` is the display name. An experimental component drops the `UNSTABLE_` prefix and has `status: experimental`.
- `description` is the one-sentence description of the detail header and the Markdown exports. The catalog cards keep their own copy.
- `refs` with `rel: design` is the Figma link of the component. The detail header shows it as "Open in Figma", and the docsite falls back to the Spirit UI Kit when there is none. A component has at most one design ref, and its `href` must be an absolute `https` URL.
- `$extensions.spirit.docsite.tabs` lists the tabs in display order. The first tab must be `guidelines`, which is the component URL.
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
- Every directory in `packages/web-react/src/components` needs a spec before the docsite switches to the specs.

## Adding a Component

1. Create `docs/components/<id>/` with `component.dsds.yaml` and `overview.md`, plus any other tab Markdown.
2. Add a `rel: file` ref to [`spirit.dsds.yaml`][spirit-dsds], keeping the refs sorted by id.
3. Add the component to a category in [`docs/component-categories.yaml`][component-categories].
4. Run the validator below and `yarn workspace @alma-oss/spirit-docsite test`.
5. Start the docsite and open `/components/<id>` and each tab.

## Validating

Check the specs with the reference validator, pinned to commit `c1b41e6` of the [DSDS repository][dsds-repository]:

```bash
git clone https://github.com/somerandomdude/design-system-documentation-schema /tmp/dsds
git -C /tmp/dsds checkout c1b41e6
cd /tmp/dsds && npm ci
node scripts/validate/validate.js --strict <repo>/spirit.dsds.yaml <repo>/docs/components/*/component.dsds.yaml
```

The validator checks the DSDS fields. It skips `$extensions`, so the docsite loader checks the `spirit.docsite` tabs.

[component-categories]: ../component-categories.yaml
[dsds]: https://designsystemdocspec.org/v0.25.0/
[dsds-repository]: https://github.com/somerandomdude/design-system-documentation-schema
[spirit-dsds]: ../../spirit.dsds.yaml
[supernova-extract]: ../../scripts/supernova-extract/README.md
