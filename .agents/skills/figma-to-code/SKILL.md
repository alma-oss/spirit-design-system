---
name: spirit:figma-to-code
description: >-
  Implement production React UI from a Figma design using @alma-oss/spirit-web-react.
  Use when the requested output is React code and a Figma node, URL, selection, screenshot,
  or specification is provided. Do not use for design review, Code Connect authoring,
  code-to-Figma workflows, or non-React Spirit packages.
---

# Figma to Code

Convert a Figma design into React with `@alma-oss/spirit-web-react`. Works in any repository that
uses Spirit. Target the Spirit version installed in that repository. Do not invent APIs, tokens,
breakpoints, routes, data, or assets.

Do **not** use this skill for:

- Design-system review or handoff reports (use `/spirit:review-figma-design` if installed)
- Writing or updating Figma Code Connect mappings
- Building or syncing designs **in** Figma from code
- Vanilla HTML/SCSS with `@alma-oss/spirit-web` or other non-React packages

## References

- [Component selection](references/component-selection.md)
- [Layout](references/layout.md)
- [Typography](references/typography.md)
- [Cards](references/cards.md)
- [Forms](references/forms.md)
- Accessibility: use `/spirit:accessibility` when installed; otherwise read its
  [accessibility patterns][a11y-patterns] and [accessibility checklist][a11y-checklist] on GitHub
  `main`. That skill is the single source of truth for accessibility rules.

## Locating Spirit Sources

Every “check the types / README / deprecations” instruction in this skill resolves in this order:

1. **Installed package** in `node_modules/@alma-oss/spirit-web-react/`:
   - `package.json` — the installed `version`
   - `dist/components/index.d.ts` — public component exports
   - `dist/components/<Name>/*.d.ts` — component signatures and exports
   - `dist/components/<Name>/<Name>.js` — default prop values (type declarations usually omit them)
   - `dist/types/*.d.ts` and `dist/types/shared/*.d.ts` — prop types, dictionaries, responsive types
   - `DEPRECATIONS.md` — deprecated and removed APIs
   - `MIGRATIONS.md` — links to the migration guides on GitHub
2. **Component README on GitHub `main`** — `https://github.com/alma-oss/spirit-design-system/tree/main/packages/web-react/src/components/<Name>/README.md`.
   READMEs are not published to npm and describe `main`, which may be newer than the installed
   version. Installed types win when they disagree.

Design tokens resolve from `node_modules/@alma-oss/spirit-design-tokens/types/` (for example
`types/global-tokens/spacing.d.ts`).

### Inside the Spirit Monorepo

In the Spirit monorepo the **working tree is the source of truth**, not the last published
release. This is intentional: maintainers get the current, possibly unreleased, API, while
consumer repositories get the version they have installed. Keep both behaviors when editing this
skill.

- Read `packages/web-react/src/` (types and implementation, which holds the defaults), the
  component README next to it, and `packages/web-react/DEPRECATIONS.md`.
- Read tokens from `packages/design-tokens/src/`.
- Do not read `dist/`; it may be missing or stale when the packages are not built.
- Skip the Version Check below.

### Version Check

Outside the monorepo, compare the installed version with the latest published one before
generating code.

1. Read `version` from the installed `package.json`.
2. Look up the latest published version, for example with
   `npm view @alma-oss/spirit-web-react version`. If the lookup is not possible, say so and mark the
   check as unverified in the handoff.
3. Compare the major versions:
   - **Same major** — follow this skill as written.
   - **Installed major is lower** — warn the user, suggest upgrading, and link the
     [migration guide][migration-guides] for the latest major (`migration-v<N>.md`). Meanwhile emit
     the API that the installed types support. Do not rely on the packaged `MIGRATIONS.md`; older
     packages predate newer guides. Do not emit props the installed types reject. If a component
     this skill recommends is not exported, say so and use the closest exported component. The
     references describe the latest major, so confirm each recommended prop exists in the installed
     type definitions before using it.
   - **Installed major is higher** — it is a prerelease. Follow the installed types and note that
     this skill may lag behind.
4. **Not installed** — target the latest published version and say so in the handoff.

## Source Authority

Resolve conflicts in this order. A later source does not override an earlier one.

1. **Valid APIs, defaults, deprecations, composition** — the installed package: types for props
   and values, the implementation for defaults, `DEPRECATIONS.md`, then the component README. If they disagree, the installed package wins over the README. Do not copy stale
   README examples.
2. **Component identity and variants** — Figma Code Connect mappings (when present).
3. **Visual measurements, tokens, assets** — Figma design context, variables, and exported assets.
4. **Behavior, copy, routing, and accessibility** — product requirements and the surrounding app.

Normalize Code Connect and generated snippets to the installed API: replace removed or deprecated
props, omit values equal to current defaults, and keep design intent. Code Connect is not always
complete or up to date. Nested `CardLink` is a common omission: a “Card Basic” snippet with a bare
`CardTitle` is not proof the card is static if the title node uses a `themed/link/…` token. See
[Cards](references/cards.md).

Never guess from screenshots. If Figma data, Code Connect, or product context is missing, stop,
list the assumptions, and ask. Do not silently invent breakpoints, icon names, colors, spacing,
accessible names, hrefs, or image sources.

## Workflow

### 1. Acquire the Design

If a Figma design-to-code skill is available, follow it before calling `get_design_context`.

1. Parse a Figma URL when provided (`fileKey`, `nodeId` from `node-id` with `-` → `:`). If the MCP
   needs `fileKey` even for the current selection, ask for a node URL instead of guessing.
2. Call `get_design_context` first. Treat the returned code as a **reference**, not paste-ready
   output. Adapt it to Spirit React.
3. Use supporting tools only when needed: metadata to pick a node, variable definitions for tokens,
   screenshots for visual comparison, asset download for images/icons, motion context for animation.
4. When the MCP lets you set client context, request React and TypeScript.

### 2. Map Structure, Not Figma’s Layer Count

Preserve reading order, visual grouping, max-width boundaries, and Spirit composition contracts.
Figma frames often exist for editing, clipping, or naming — they are not 1:1 DOM nodes.

- Use a Spirit component when it owns the needed semantics, behavior, or styling contract. Match
  Figma names and layout patterns first, then search for an existing composite
  (`PricingPlan` + `Matrix`, `ScrollView`, `Stack`). See [Component selection](references/component-selection.md).
- Use native semantic elements (`p`, `ul`/`ol`/`li`, `article`, `form`) when no Spirit component is
  responsible, including inside Card body content.
- Do not wrap extra layout components around Card, Dialog, Drawer, or other families that require a
  flat, ordered composition.
- Add `Container` only where a distinct width constraint exists. See [Layout](references/layout.md).
- When the design is a form, wrap **both** the field area and the action buttons in a named native
  `<form>`. See [Forms](references/forms.md).

### 3. Choose Components and Props

1. Route from Figma component names, text styles, and Code Connect to Spirit components using
   [Component selection](references/component-selection.md).
2. Confirm props and values against the installed types, and defaults in the installed
   implementation. Omit props that match defaults.
3. Heading and `UNSTABLE_DisplayHeading` `elementType` is always required. CardTitle already
   defaults to `h4`. Map Figma **Display/\*** styles to `UNSTABLE_DisplayHeading`, not `Heading`.
4. Keep exact icon identifiers from Figma: `Icon` uses `name`, `IconBox` uses `iconName`. Do not
   replace `placeholder` with a “better” icon.
5. Map Figma spacing tokens such as `--global/spacing/space-1400` to `spacing="space-1400"`.
6. Map CSS alignment to Spirit `alignmentX` / `alignmentY` (`flex-start` → `left`/`top`,
   `flex-end` → `right`/`bottom`). On vertical Flex, `align-items` is `alignmentX`. On horizontal
   Flex, `justify-content` is `alignmentX`.
7. Prefer `Box colorScheme` for semantic surfaces. Use component-specific color dictionaries; do
   not reuse Heading/Text colors on Box, Section, Link, or Button.

Deprecated or removed APIs must not appear in new code. Current traps (latest major; on older versions the
installed types decide, see [Version Check](#version-check)):

- `emphasis` → `fontWeight` and `isItalic`
- Flex `row` / `column` → `horizontal` / `vertical` (plus `horizontal-reversed` when needed)
- `hideOnCollapse` → `isDisposable` on UncontrolledCollapse
- `CardDescription`, `CardTitle headingProps`, `CardLink isExternal`, Button `variant`

If Code Connect still emits those, tell the user and emit the current API.

### 4. Responsive Behavior

Spirit breakpoints are `mobile` from `0`, `tablet` from `48rem`, `desktop` from `80rem`
(typically 768px and 1280px). Do not infer a 1024px desktop breakpoint from frame width.

- Encode only transitions supported by Figma frames, variables, or annotations.
- A scalar applies at every breakpoint. Partial objects cascade forward
  (`{ mobile: 'small', desktop: 'large' }` keeps `small` on tablet).
- If only one frame is provided, match that frame. Do not invent other breakpoints.
- Figma layout guides (column counts, gutters) are often absent from MCP output. If the user
  mentions them, implement with Grid and ask when the column count is unclear. Infer column counts
  from how the frame divides the parent (tokens and the 12-column system), not from a pixel formula.
  See [Layout](references/layout.md).

### 5. Accessibility

Apply `/spirit:accessibility` when installed; otherwise follow the canonical
[accessibility patterns][a11y-patterns] and [accessibility checklist][a11y-checklist]. This step is a **semantics pass**, not a prop re-check. Cover landmarks, heading outline, list markup,
and role/`elementType` from meaning — not from the Figma component name.

- Choose `elementType` from meaning, not from visual size or a Figma layer name. For `Section`,
  follow [Layout](references/layout.md).
- Prefer not to skip heading ranks; fix the outline rather than forcing a visual size onto the
  wrong tag.
- Repeating cards or items that are a list in meaning use `ul`/`ol` with `li`, not a bare Flex/Grid
  of `div`s.
- Preserve DOM source order. If Flex `horizontal-reversed` or similar changes visual order, keep
  the accessible reading order correct.
- Give controls accessible names, states, and relationships (label, description, error, required).
- Decide decorative vs informative for images and icons; do not invent alt text from pixels.
- Do not nest interactive elements. A stretched CardLink may coexist with footer buttons because
  Card raises those controls; do not add extra wrapping links.
- Honor reduced-motion and focus management for Dialog, Drawer, Dropdown, and similar overlays.
- For form fields, look up these topics in the accessibility skill instead of improvising:
  [Form Labels][a11y-patterns-form-labels] (including personal-data `autoComplete`),
  [Conditional `aria-controls`][a11y-patterns-aria-controls] for checkbox-revealed fields, and
  [Forms][a11y-checklist-forms] (including password `autocomplete`).

### 6. Assets

- Prefer Figma MCP assets, files already in the repository, or an explicit product image source.
- MCP asset URLs expire; for committed code, download the bytes or wire the app’s image source.
- Do not use `picsum.photos` or other random remote placeholders.
- If no asset is available, use a clearly labeled local placeholder and flag it in the handoff.

## Validation

Validation is required, not optional. Use the target repository’s own tooling. After
implementation:

1. Confirm every Spirit prop against the installed type definitions. A passing type check is not
   proof: polymorphic props can accept unknown keys (notably in older majors). Fix invalid token names and
   removed APIs.
2. Run the repository’s type check and linters on edited files and fix new issues.
3. Run relevant unit tests.
4. Render and compare. Start the app’s dev server, open the page in a browser (browser automation
   if available), and compare against the Figma screenshot. Run the repository’s accessibility or
   end-to-end checks when it has them. Do not skip visual comparison silently.
5. Re-fetch Figma context if the implementation drifted from tokens, icons, or composition.

If a gate cannot run, say so in the handoff (`verified` vs `unverified`) and list what was skipped.

> **In the Spirit monorepo:** start Vite with `make start` (`http://localhost:3456/packages/web-react/`),
> inspect with Playwright MCP, and use `make test-e2e` and `make test-e2e-a11y` for suite runs.

## Implementation Checklist

- \[ \] Installed Spirit version compared with the latest published one; major mismatch reported to the user
- \[ \] Design acquired with `get_design_context`; missing data flagged, not guessed
- \[ \] Code Connect intent kept; snippets normalized to installed APIs and defaults
- \[ \] Icon identifiers unchanged (`Icon name`, `IconBox iconName`)
- \[ \] No deprecated or removed APIs (`emphasis`, `row`/`column`, `hideOnCollapse`, `CardDescription`)
- \[ \] Semantic structure preserved; Figma-only wrapper frames not copied 1:1
- \[ \] Existing composite used where one covers the pattern (`PricingPlan`, `ScrollView`, `Stack`)
- \[ \] Widths expressed as Grid column spans or Container `size` tokens, not one-off pixel formulas
- \[ \] Card vs Box decided by composition (artwork/title/footer/link), not Figma name
- \[ \] Card titles with `themed/link/…` tokens use `CardLink` even if Code Connect omitted it
- \[ \] `Section` `elementType` follows band content; repeating cards use list markup
- \[ \] Heading `elementType` set; Display/\* → `UNSTABLE_DisplayHeading`; typography mapped by text style, not by size alone
- \[ \] Form wraps fields and actions; submit first in DOM; personal-data `autoComplete` per [Form Labels][a11y-patterns-form-labels]
- \[ \] Responsive values exist only where Figma supports them; breakpoints are Spirit tokens
- \[ \] Assets are stable; alt/decorative decisions are explicit
- \[ \] Accessibility, TypeScript, lint, tests, and render checks ran — or the handoff is marked unverified
- \[ \] Unclear patterns were asked about instead of improvised

[a11y-checklist]: https://github.com/alma-oss/spirit-design-system/blob/main/.agents/skills/accessibility/references/accessibility-checklist.md
[a11y-checklist-forms]: https://github.com/alma-oss/spirit-design-system/blob/main/.agents/skills/accessibility/references/accessibility-checklist.md#forms
[a11y-patterns]: https://github.com/alma-oss/spirit-design-system/blob/main/.agents/skills/accessibility/references/accessibility-patterns.md
[a11y-patterns-aria-controls]: https://github.com/alma-oss/spirit-design-system/blob/main/.agents/skills/accessibility/references/accessibility-patterns.md#conditional-aria-controls--disclosure-pattern-412
[a11y-patterns-form-labels]: https://github.com/alma-oss/spirit-design-system/blob/main/.agents/skills/accessibility/references/accessibility-patterns.md#form-labels-332
[migration-guides]: https://github.com/alma-oss/spirit-design-system/tree/main/docs/migrations/web-react
