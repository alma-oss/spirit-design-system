# Component Selection

Do not memorize full APIs here. Confirm exports and props from the installed types, and defaults from the implementation in the installed package
(see “Locating Spirit Sources” in the skill), relative to `node_modules/@alma-oss/spirit-web-react/`:

- Exports: `dist/components/index.d.ts`
- Component signatures: `dist/components/<Name>/*.d.ts`
- Prop types: `dist/types/<name>.d.ts`
- Deprecations: `DEPRECATIONS.md`
- Usage docs: the component README on GitHub `main` (not published to npm)

Prefer a Spirit component when it owns the needed semantics, behavior, or styling. Decide in this
order:

1. **Figma identity** — layer / component name and Code Connect (strongest hint for which
   component). A layer named Section or Container is a detached or expanded Design block. It
   selects `Section` or `Container`. The element still comes from the band's content. See
   [Layout](layout.md).
2. **Layout pattern** — how items repeat, align, overflow, or compare; use the table below.
3. **Export search** — `dist/components/index.d.ts` for a composite that already covers it.

A composite keeps both the look and the behaviour (overflow controls, feature tooltips, dividers).

Use native HTML when no Spirit component is responsible (plain paragraphs inside Card, list items,
decorative wrappers).

## Routing

| Figma signal                           | Spirit starting point                                 | Notes                                                                                                                        |
| -------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Section / page block                   | `Section`                                             | Includes `Container` by default. `elementType` from band content; see [layout](layout.md)                                    |
| Named Container layer                  | `Container` or `Section containerProps`               | Multiple distinct widths → extra `Container`s; see [layout](layout.md)                                                       |
| Autolayout row/column                  | `Flex`                                                | Uniform repeating items → `Grid`; vertical list with dividers → `Stack`                                                      |
| Local surface (color, padding, border) | `Box`                                                 | No layout. Prefer `colorScheme`. Inside a band or component; see [layout](layout.md). Settings → `Box`, not `Card isBoxed`   |
| Heading text styles                    | `Heading`                                             | `elementType` required                                                                                                       |
| Display text styles                    | `UNSTABLE_DisplayHeading`                             | `elementType` required; no `fontWeight`. Not `Heading`                                                                       |
| Body text styles                       | `Text`                                                |                                                                                                                              |
| Caption text styles                    | `CaptionText`                                         | Do not map Caption to `Text size="small"`                                                                                    |
| Standalone Action typography           | `ActionText`                                          | Button, ButtonLink, and Link already own their label typography                                                              |
| Link text style or `themed/link/...`   | `Link` or `CardLink`                                  | See [typography](typography.md) and [cards](cards.md)                                                                        |
| Button / ButtonLink                    | `Button` / `ButtonLink`                               | Color is `color`, not `variant`. Full-width via parent `alignmentX="stretch"`. Opens a popover → [Dropdown](#dropdown)       |
| Button cluster                         | `ActionGroup`                                         | Defaults: vertical+stretch on mobile, horizontal+left from tablet. Submit/cancel: [forms](forms.md)                          |
| Close / dismiss control                | `CloseButton`                                         | Replaces old per-overlay close buttons                                                                                       |
| Icon glyph                             | `Icon`                                                | Prop is `name`. Requires `IconsProvider`                                                                                     |
| Icon in a shaped container             | `IconBox`                                             | Prop is `iconName`, not `name`                                                                                               |
| Card family                            | `Card` + subcomponents                                | Only when artwork/title/footer/link composition applies; else `Box`. See [cards](cards.md)                                   |
| Form control                           | Matching field (`TextField`, `Select`, `Checkbox`, …) | Compose Label, HelperText, ValidationText from current field docs. Form shell: [forms](forms.md)                             |
| File upload                            | `File` + `FileUpload`                                 | Not the removed `FileUploader`                                                                                               |
| Header / Navigation / Footer           | Stabilized `Header`, `Navigation`, `Footer`           | Not `UNSTABLE_Header`                                                                                                        |
| Overlay                                | `Dialog`, `Modal`, `Drawer`, `Tooltip`, `Dropdown`    | Follow that family’s focus and composition README. Dropdown trigger mapping: [Dropdown](#dropdown)                           |
| Dropdown / popover menu                | `Dropdown`                                            | Figma trigger is often a detached Button or ControlButton. See [Dropdown](#dropdown)                                         |
| Collapse / accordion disclosure        | `Collapse` / `UncontrolledCollapse`                   | `id` required; controlled `Collapse` needs `isOpen`; use `isDisposable`, not `hideOnCollapse`                                |
| Responsive show/hide                   | `Hidden` or `hideOn` / `hideFrom` style props         |                                                                                                                              |
| Screen-reader-only label               | `VisuallyHidden`                                      |                                                                                                                              |
| Clamped copy                           | `Truncate`                                            | Common inside Card body                                                                                                      |
| Nested stacks that must align          | `Matrix`                                              |                                                                                                                              |
| Pricing table / plan comparison        | `PricingPlan` + `Matrix`                              | Feature details use PricingPlan’s Tooltip/Modal composition                                                                  |
| Overflow region                        | `ScrollView`                                          | Wraps any overflowing content. Set `direction` to `horizontal` or `vertical` (default). Size children with layout components |

Experimental public names start with `UNSTABLE_` (`UNSTABLE_DisplayHeading`, `UNSTABLE_Combobox`,
`UNSTABLE_Picker`, `UNSTABLE_SplitTag`, `UNSTABLE_Table`). Use them when Figma or Code Connect maps
to them (Display/\* → `UNSTABLE_DisplayHeading`), or when the user asks. Do not silently substitute
a stable sibling.

## Dropdown

In Figma the trigger is usually a `Button` or `ControlButton` and is **not** nested under the
Dropdown instance. In code it is `DropdownTrigger` with `elementType` set to that visual host.

- Do not emit a standalone `Button` or `ControlButton` when the control opens a popover.
- Compose `Dropdown` (or `UncontrolledDropdown`) + `DropdownTrigger` + `DropdownPopover`.
- Default `DropdownTrigger` `elementType` is native `button`. Pass `elementType={Button}`,
  `elementType={ControlButton}`, or another button-like host (`Tag`, `NavigationAvatar`) to match
  the design.
- Confirm against the Dropdown Code Connect mapping (when present) and the Dropdown README.

## Icons

- `Icon` → `name`
- `IconBox` → `iconName` (IconBox README examples that use `name` are stale; types require `iconName`)
- Keep `placeholder` and other Figma identifiers exactly
- Exception: if sibling controls are identified by Figma layers, component properties, annotations,
  or provided design context as **distinct** actions (for example previous and next), do not collapse
  them to duplicate placeholders. Use the confirmed glyph for each action. If the glyphs cannot be
  confirmed, keep the placeholders and flag the ambiguity.
- Decorative icons: Icon defaults to `ariaHidden={true}`. Informative icons need an accessible name (`title` or surrounding text)

## When Nothing Maps

If Figma uses a custom frame with no Spirit equivalent, compose layout + typography from this skill.
Do not invent a new component. If the pattern looks like a missing DS component, ask whether to
compose primitives or wait for a design-system component.
