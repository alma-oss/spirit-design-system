---
name: spirit:docsite-component-detail
description: >-
  Add or change the Spirit docsite component detail page: header, playground, tabs, and documentation
  blocks. Covers ComponentsBand detail variants, page actions, playground.json, Navigation tabs, and the
  small heading scale. Use when editing a component page, playground.json, or component documentation
  headings. Page composition and SCSS rules live in spirit:docsite-composition and spirit:docsite-styles;
  do not copy those skills into this one.
category: spirit
displayName: Spirit Docsite Component Detail
---

# Docsite Component Detail

Use this skill when someone changes a component page under `/components/[component]`: the header, the
playground, the tabs, or the documentation blocks. Card pictures on `/components` belong to
`/spirit:docsite-component-preview`.

Page layout and SCSS conventions are `/spirit:docsite-composition` and `/spirit:docsite-styles`. Do not
copy those skills here.

## Page Shape

The detail layout is `ComponentHeader`, then `ComponentTabNavigation`, then the view.

- The layout reads the component spec with `getComponentSpec` (description, status, tabs, Figma link), the Storybook
  link with `getComponentMetadata`, and the interactive playground with `getComponentPlayground`. A missing
  or broken playground never drops the links.
- The Figma link is the `rel: design` ref of the component spec. Do not read it from anywhere else.
  `getComponentMetadata` reads the Storybook link from `docs/playground.json` for now; a future source (for
  example a `rel: demo` ref of the spec) replaces only this function.
- Render `ComponentPlayground` inside the header only when `getComponentPlayground` returns a playground.
  `parsePlaygroundConfig` produces one only for a name in `PLAYGROUND_COMPONENTS` with valid controls.
- There is no Figma tab and no Figma embed. Do not add a `figma.md` or a `figma` tab to a spec.
- Do not put `ComponentCover` back on the detail page.
- Leave the `/components` listing as the card grid (`ComponentsBand` + `ComponentsPageHeader`). Do not
  restore the text list.

## Bands

Detail blocks use `ComponentsBand` from `domains/components/ui/ComponentsBand`. Do not add a second band component.

| Variant        | Use                                                                                      |
| -------------- | ---------------------------------------------------------------------------------------- |
| `detailHeader` | Header. No full-width bottom line, so the header flows into the tabs.                    |
| `tabs`         | Tab strip. Full-width bottom line.                                                       |
| `content`      | A documentation block. The divider is inside the container, and the last block has none. |

Do not change the listing variants `header`, `heading`, and `grid`.

## Where New UI Lives

Put header pieces in
`apps/docsite/src/domains/components/features/component-detail/ui/<Name>/`.

- Plain SCSS (`import './Name.scss'`) and string BEM classes. No CSS modules.
- A folder `index.ts`, and a barrel from `features/component-detail/index.ts`.

The playground is its own feature, `features/component-playground`. Its UI is
`features/component-playground/ui/ComponentPlayground/`. `playgroundConfig.ts` and `playgroundSnippet.ts`
sit at the feature root and are exported from `features/component-playground/index.ts`. Do not put the
playground back under `component-detail`.

## Page Actions

Listing and detail share `PageActions`. Detail links come from `getComponentPageLinks`.

- Copy writes the page title, the description, and the URL. Show the toast only after the clipboard write
  succeeds.
- Storybook uses the URL from `playground.json`, Figma the `rel: design` ref of the component spec. When one
  is missing, use the same fallback as the listing.
- Every component has its own Figma link in its spec, the Figma page (canvas) link
  `https://www.figma.com/design/<file>/<name>?node-id=<id>`:
  `refs: [{ href: "...", rel: design, role: Figma component }]`. Do not add `figmaUrl` to `playground.json`;
  a component that has no playground has no `playground.json`.
- The header has no separate icon links. Storybook, GitHub, and Figma live only in the `PageActions` dropdown,
  because Spirit has no icons for them yet.
- GitHub opens the component folder in `packages/web-react/src/components`.

## Component Status

`ComponentStatus` sits below `PageActions` in the header. It shows an Unstable `Tag` for an experimental component,
then one button per platform: a round logo, a round outlined status badge tucked behind it, and a tooltip.

- Stable is the default, so it has no tag. Only the Markdown exports write "Stable".
- Stability is `metadata.status` of the component spec, and the platforms are `$extensions.spirit.docsite.platforms`.
  Do not write a status into `overview.md`, and do not add an Unstable tag beside the title.
- A custom tooltip text is the `tooltip` of the platform in the spec. Do not hardcode one in the component.
  It can contain inline Markdown links to a site path or an `https` URL, and no other Markdown. `parsePlatformTooltip`
  reads them, and the spec loader checks the targets.
- The circles are `Box`, `Flex`, and `Icon`. `ComponentStatus.scss` holds only the button, the overlap, and the badge ring.
  Do not use `IconBox`: its smallest size is 32px.
- Every platform is a button with a full text name, for example "Web Package: Not available". The logo and the icon are decorative.
- The `web` platform is shown as "Web Package" and `react` as "React Package". The keys in the spec stay `web` and `react`.
- Platform logos are inline SVGs in `ComponentStatus/PlatformLogo.tsx`.

## Playground

A playground component is a name in `PLAYGROUND_COMPONENTS` plus a `docs/playground.json` next to the
component docs. `parsePlaygroundConfig` is the gate. Do not render a component that is not in the registry.

- One accessible name per control. Use the Spirit label. Do not add a second `<label>` and `isLabelHidden`.
- "Appearance" is `Text`, not a heading.
- Keep SCSS for what props cannot express: stage min-height, code overflow, and the fixed panel column.
  Device width is a stage modifier, not an inline style. A transition runs only inside
  `@media (prefers-reduced-motion: no-preference)`.
- Monospace copy uses the `typography-code-small-regular` utility.
- Do not select another component's elements (`> button`, `input`) and do not pass `UNSAFE_className` for
  font or margin.

## Tabs

Tabs are Spirit `Navigation` and `NavigationAction` inside the `tabs` band. `Tabs` only does in-page panes,
so do not copy `.Tabs` classes onto the route links.

The component spec (`docs/components/<folder>/<Name>.dsds.yaml`, listed in `docs/spirit.dsds.yaml`) is the only
source of the tabs, their order, and their files. Do not show a tab because its file exists, and do not hide
one by a setting elsewhere. To add or remove a tab, edit the spec. See `docs/README.md`.

## Headings

Component pages use `componentBlockHeadingPropsByTag`: h2 is `small`, h3–h6 are `xsmall`, margins are
`space-1200` and `space-600`. Leave `markdownHeadingPropsByTag` for every other page.

`rehypeMarkBlockTitle` marks the first heading of a block when that heading is the first element, and the
heading component then sets `fontWeight="semibold"` and `marginTop="space-0"`. Do not target `h2` from CSS.

- Do not put `createContext` in `mdx-components.tsx`. Server components import that module.
- Web and React READMEs compile through `compileCanonicalSource` with `componentBlockHeadingComponents`.
  Do not add a second `outputFileTracingIncludes` entry for those READMEs. `/components/**` already traces them.
- `splitMarkdownSections` only splits blocks, drops thematic breaks, and strips bold-only headings. Do not
  shift a heading level that `rehypeNormalizeHeadings` will shift again.

## Design.md

`design.md` is Supernova output. `yarn supernova:extract` overwrites hand edits. The Button color images
are intentionally absent on this branch. Do not put them back.

## Done

Open `/components/button` and check the header actions, the playground (controls, device, copy), the tabs,
and the doc blocks. Open `/components` and check that the listing lines and header are unchanged.

Run `yarn workspace @alma-oss/spirit-docsite test`. It runs lint, unit tests, and types.
