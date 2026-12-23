# UNSTABLE Combobox

⚠️ This component is **UNSTABLE**. Its API and behavior may change significantly. Use with caution.

Combobox is a form control built on [Dropdown][dropdown-readme]. Users filter options by typing and select multiple
items; the current selection appears as [Tags][tag-readme] or custom content from `renderTags`. Compose options with
[`UNSTABLE_ComboboxOption`](#unstable_comboboxoption).

Behavior (keyboard, ARIA, open/close, selection) is part of this package (unlike the web package, where JS is demo-only).

Combobox is a composition of:

- [UNSTABLE_Combobox](#unstable_combobox) – Main container; you control `selectedKeys`, `isOpen`, `onToggle`, `inputValue`, and `onInputChange` (same open pattern as [Dropdown][dropdown-readme])
- [UNSTABLE_ComboboxOption](#unstable_comboboxoption) – One option in the popover (`option` or grid `row`)
- [UNSTABLE_ComboboxTag](#unstable_comboboxtag) – Tag layout for custom `renderTags` output
- [UNSTABLE_ComboboxSplitTag](#unstable_comboboxsplittag) – SplitTag layout with a nested select for custom `renderTags` output

Optional convenience wrapper (you do not need it to build the composition):

- [UNSTABLE_UncontrolledCombobox](#unstable_uncontrolledcombobox) – Same API with internal open, selection, and input state

For structure, accessibility, and layout, see the [UNSTABLE Combobox web documentation][combobox-web].

## UNSTABLE_Combobox

UNSTABLE_Combobox is the main container of the composition. Popover open state uses **`isOpen`** and **`onToggle`**,
like [Dropdown][dropdown-readme] (internally `useComboboxDisclosureState`). You can drive that from
[`useDisclosureState`][disclosure-hooks] (`isOpen={isExpanded}` / `onToggle={toggle}`) or any other toggle. Selection
uses **`selectedKeys`** and **`onSelectionChange`**. The filter string is controlled via **`inputValue`** /
**`onInputChange`** — **filtering and async loading are owned by the consumer**.

### Basic Usage

```tsx
import React, { useMemo, useState } from 'react';
import { Label, UNSTABLE_Combobox, UNSTABLE_ComboboxOption, useDisclosureState } from '@alma-oss/spirit-web-react';

const ALL_OPTIONS = [
  { id: 'cs', label: 'Czech' },
  { id: 'en', label: 'English' },
];

export const Example = () => {
  const { isExpanded: isOpen, toggle: onToggle } = useDisclosureState({ defaultExpanded: false });
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const filteredOptions = useMemo(() => {
    const query = inputValue.trim().toLowerCase();

    return ALL_OPTIONS.filter((option) => option.label.toLowerCase().includes(query));
  }, [inputValue]);

  return (
    <UNSTABLE_Combobox
      id="languages"
      label="Languages"
      isOpen={isOpen}
      onToggle={onToggle}
      selectedKeys={selectedKeys}
      onSelectionChange={setSelectedKeys}
      inputValue={inputValue}
      onInputChange={setInputValue}
      optionKeys={ALL_OPTIONS.map((option) => option.id)}
      hasEmptyState={filteredOptions.length === 0}
    >
      {filteredOptions.map((option) => (
        <UNSTABLE_ComboboxOption key={option.id} value={option.id}>
          <Label>{option.label}</Label>
        </UNSTABLE_ComboboxOption>
      ))}
    </UNSTABLE_Combobox>
  );
};
```

### Building the Options List

Compose options as children with [`UNSTABLE_ComboboxOption`](#unstable_comboboxoption). For a static list, write them
inline; for search/filter, map your filtered data to the same components (see Basic Usage above). Clicking an option
(or pressing Enter / Space) toggles selection via `onSelectionChange`. Nested links and buttons keep their own
handlers.

When filtering unmounts options that are still selected, pass **`optionKeys`** with the full set of option ids so
“all selected” and “add more” stay correct. If every option stays mounted, you can omit `optionKeys`.

Empty, loading, and tip content belong next to the options list — use `hasEmptyState`, `isLoading`, and
`auxiliaryContent`. Override empty and loading text with `strings.emptyState` and `strings.loading`
(defaults to i18n `combobox.emptyState` and `combobox.loading`). `emptyStateLabel` and `loadingLabel` stay
top-level `ReactNode` slots and win when set.

The filter input min-width follows the visible placeholder (`strings.selection.empty` / `label`, or `strings.addMore.label`) via
`--spirit-combobox-input-min-width`. Override with
`UNSAFE_style={{ '--spirit-combobox-input-min-width': '18ch' }}` when you need a fixed width.

### Options Popup: Listbox or Grid

Combobox always supports **multi-select** (tags in the field). `optionsRole` only chooses how the **popover options**
are marked up for accessibility, not single vs multiple selection:

| Pattern               | Prop                    | Use when                                                                                             |
| --------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------- |
| **listbox** (default) | `optionsRole="listbox"` | Each row only toggles selection. See the **Search Results** demo.                                    |
| **grid**              | `optionsRole="grid"`    | Multi-action rows with one or more interactive elements (e.g. link + remove). See **Last Searches**. |
| none                  | `optionsRole={null}`    | Tip-only / `auxiliaryContent` only (**Custom Content** demo).                                        |

**Listbox (default):** no extra markup beyond the option content.

```tsx
<UNSTABLE_Combobox id="languages" label="Languages" /* …controlled props… */>
  <UNSTABLE_ComboboxOption value="cs">
    <Label>Czech</Label>
  </UNSTABLE_ComboboxOption>
</UNSTABLE_Combobox>
```

**Grid:** set `optionsRole="grid"`. Wrap custom actions in slots with `role="gridcell"` (the option label cell is
added for you).

```tsx
<UNSTABLE_Combobox id="last-searches" label="Last searches" optionsRole="grid" /* … */>
  <UNSTABLE_ComboboxOption
    value="painter"
    label="Painter"
    endSlot={
      <span role="gridcell">
        <CloseButton size="small" tabIndex={-1} label="Remove Painter" onClick={/* … */} />
      </span>
    }
  >
    <Link href="/search?q=painter">Painter</Link>
  </UNSTABLE_ComboboxOption>
</UNSTABLE_Combobox>
```

**None:** tip-only popover with `auxiliaryContent` and no options widget.

```tsx
<UNSTABLE_Combobox
  id="tips"
  label="Tips"
  optionsRole={null}
  auxiliaryContent={<Text>Tip: You can create a new tag</Text>}
  /* … */
/>
```

Selection tags use a dynamic role inside the field, independent of `optionsRole` (same idea as
[Picker][picker-readme] and [Item accessibility][item-readme]):

- **Empty selection** – `role="group"`
- **With tags** – `role="grid"` (keyboard navigation with roving `tabindex`)

In a **grid** popup, **Arrow Up / Down** move between rows and **Arrow Left / Right** move between the row and nested
cell controls (e.g. a remove button with `tabIndex={-1}`). Nested links are not part of that Left/Right cycle.
**Enter** on the active row activates an `a[href]` when present (otherwise toggles selection). **Tab** still closes
the popover. Disabled options are skipped by arrow / Home / End navigation.

DOM focus stays on the filter input (pure `aria-activedescendant`). Arrow keys only update the virtual focus on the
option or nested control; you can keep typing to filter at any time.

The popover opens on **pointer click**, **typing**, or **Arrow Up / Down**, not when the field receives keyboard focus
alone (e.g. Tab).

When a cell control removes its own row, restore the active option with
[`activateOption`](#ref): pass the nearest enabled neighbouring option id, or `null` when none is left (see the
grid demo). That clears any nested cell-control highlight and keeps DOM focus on the filter input.

### Custom Selection UI (renderTags)

Use `renderTags` when you need a custom selection area. The callback receives:

- **`selectedItems`** – Selected items in selection order (`{ value, label }`)
- **`onRemove(key)`** – Remove by option value
- **`removeTagAtIndex(index)`** – Remove by row index (prefer for remove buttons so focus moves like the default tags)
- **`getKeyboardGridRowProps(index)`** – Pass as `tagKeyboardProps` on each [`UNSTABLE_ComboboxTag`](#unstable_comboboxtag),
  or spread onto a custom `role="row"` wrapper. Use one row per selected item in DOM order (`0` … `n-1`).

If you omit `tagKeyboardProps` / row keyboard props, custom tags are not on the selection grid keyboard path; `onRemove` /
`removeTagAtIndex` still apply.

Default selection uses [`UNSTABLE_ComboboxTag`](#unstable_comboboxtag) (a single [Tag][tag-readme]). For joined
segments (label + select + remove), use [`UNSTABLE_ComboboxSplitTag`](#unstable_comboboxsplittag) — see the
**Locations** demo. For a fully custom row, compose your own `role="row"` (for example with
[`UNSTABLE_SplitTag`][splittag-readme]) and pass `getKeyboardGridRowProps`.

### Themes

The combobox, its label, and the popover can each use a different [theme][readme-style-props]:

- **`theme`** on `UNSTABLE_Combobox` — selection area and filter field.
- **`labelProps.theme`** — visible label above the field (set this when the label sits on a different surface than the field).
- **`popoverProps.theme`** — dropdown panel with options (defaults to `theme-light-default`).

On a **Light on Brand** surface, keep the label on-brand and use **Light Default** for the field (popover uses the
same default theme):

```tsx
<Box theme="theme-light-on-brand" backgroundColor="primary" padding="space-800" borderRadius="300">
  <div className="theme-light-default">
    <UNSTABLE_UncontrolledCombobox
      id="demo-combobox-themes"
      defaultSelectedKeys={['cs', 'en']}
      label="Languages"
      labelProps={{ theme: 'theme-light-on-brand' }}
      popoverProps={{ theme: 'theme-light-default' }}
    >
      {/* UNSTABLE_ComboboxOption children */}
    </UNSTABLE_UncontrolledCombobox>
  </div>
</Box>
```

See the [Themes demo][combobox-themes-demo].

### Passing Props to Inner Parts

Combobox is a compound component. Use these props when you need to tweak the inner `Label`, `Dropdown`,
`DropdownPopover`, or default `Tag` — for example theme, placement, or class names. Each `*Props` type only includes
values Combobox does not set itself.

- **`labelProps`** — [style props][readme-style-props] on the visible `Label` (for example `theme`).
- **`popoverProps`** — [style props][readme-style-props] on `DropdownPopover` (for example `theme`; default
  `{ theme: 'theme-light-default' }`).
- **`dropdownProps`** — `alignmentX`, `alignmentY`, [style props][readme-style-props], `placement`, `fullWidthMode`,
  and `onAutoClose`. Combobox always enables Dropdown `enableAutoClose` (not overridable).
- **`tagProps`** — [style props][readme-style-props] plus `textHyphens` / `textWordBreak` applied to every default
  `Tag` in the selection area (for example `UNSAFE_className`). Defaults: `textHyphens: 'none'`,
  `textWordBreak: 'long-words'`. Ignored when `renderTags` is used.

```tsx
<UNSTABLE_UncontrolledCombobox
  id="combobox-example"
  label="Languages"
  dropdownProps={{ fullWidthMode: 'all', placement: 'bottom-start' }}
  labelProps={{ theme: 'theme-light-on-brand' }}
  popoverProps={{ theme: 'theme-light-default' }}
  tagProps={{ UNSAFE_className: 'bg-accent-01-subtle', textWordBreak: 'anywhere' }}
>
  {/* UNSTABLE_ComboboxOption children */}
</UNSTABLE_UncontrolledCombobox>
```

### Addons

Use [InputAddon][readme-input-addon] with `startSlot` and `endSlot` to render non-input content
(icons, a clear-all button, …) inside the same input row. Slots are rendered as direct siblings of
`UNSTABLE_ComboboxSelection` (which contains both the selection tags and the filter input) — use
`InputAddon` as the wrapper for consistent spacing, sizing, and alignment.

```tsx
<UNSTABLE_Combobox
  id="combobox-example"
  label="Languages"
  startSlot={
    <InputAddon>
      <Icon name="search" />
      <VisuallyHidden>Search languages</VisuallyHidden>
    </InputAddon>
  }
  endSlot={
    <InputAddon>
      <Icon name="placeholder" />
    </InputAddon>
  }
  {/* ...other props */}
>
  {/* UNSTABLE_ComboboxOption children */}
</UNSTABLE_Combobox>
```

The field row (`InputContainer`) has its own `onClick` that focuses the filter input and opens the
popover on any click inside it (except on selection tags). A purely decorative addon, like the icons
above, should leave that click alone — clicking it opens the popover like clicking any other blank part
of the field. An addon with its own interactive control (a button, a link) should stop the click from
bubbling there instead, on both the `InputAddon` itself (covers clicks on its padding) and inside the
control (covers the click before it bubbles past the control).

#### With Clear Button

A clear-all button is not a built-in feature — build it as an `endSlot` addon and call
[`removeAll()`](#ref) on the Combobox ref. It clears the selection and moves focus back to the filter
input, so focus is not lost when the button unmounts together with the selection. Stop the click from
bubbling, otherwise clicking "Remove all" also reopens/refocuses the popover as an unwanted side effect.

```tsx
<UNSTABLE_Combobox
  ref={comboboxRef}
  id="combobox-example"
  label="Languages"
  endSlot={
    selectedKeys.length > 0 && (
      // Interactive control: stop propagation so clicking it doesn't also
      // reopen/refocus the popover.
      <InputAddon onClick={(event) => event.stopPropagation()}>
        <CloseButton
          label="Remove all"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            comboboxRef.current?.removeAll();
          }}
        />
      </InputAddon>
    )
  }
  {/* ...other props */}
>
  {/* UNSTABLE_ComboboxOption children */}
</UNSTABLE_Combobox>
```

### API

#### Ref

| Property                   | Description                                                                             |
| -------------------------- | --------------------------------------------------------------------------------------- |
| `activateOption(optionId)` | Visually activate an option by value, or pass `null` to clear; focuses the filter input |
| `close()`                  | Closes the popover (via `onToggle`)                                                     |
| `focus()`                  | Focuses the combobox filter input                                                       |
| `removeAll()`              | Clears the current selection; use to build a custom clear-all control via `endSlot`     |
| `selectedKeys`             | Current selected keys (mirrors the `selectedKeys` prop)                                 |

| Name                          | Type                                                        | Default                                              | Required | Description                                                                                                                                             |
| ----------------------------- | ----------------------------------------------------------- | ---------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `addMoreDescriptionText`      | `string`                                                    | i18n `combobox.addMore.descriptionAria`              | ✕        | _Deprecated, use `strings.addMore.descriptionAria`_                                                                                                     |
| `addMoreLabel`                | `string`                                                    | i18n `combobox.addMore.label`                        | ✕        | _Deprecated, use `strings.addMore.label`_                                                                                                               |
| `auxiliaryContent`            | `ReactNode`                                                 | —                                                    | ✕        | Extra popover content sibling of the options widget                                                                                                     |
| `children`                    | `ReactNode`                                                 | —                                                    | ✕        | Options inside the popover widget (optional for tip-only / `auxiliaryContent`)                                                                          |
| `contextualHelp`              | `ReactNode`                                                 | —                                                    | ✕        | Content next to the visible field label, typically [ContextualHelp][contextual-help]; omitted when `isLabelHidden`. The field supplies the tooltip `id` |
| `dropdownProps`               | `DropdownBaseProps`                                         | —                                                    | ✕        | Alignment and dropdown behavior for the inner `Dropdown`; see [Passing Props to Inner Parts](#passing-props-to-inner-parts)                             |
| `emptySelectionLabel`         | `string`                                                    | —                                                    | ✕        | _Deprecated, use `strings.selection.empty`_                                                                                                             |
| `emptyStateLabel`             | `ReactNode`                                                 | i18n `combobox.emptyState`                           | ✕        | Empty-state slot content                                                                                                                                |
| `endSlot`                     | `ReactNode`                                                 | —                                                    | ✕        | Content rendered as a sibling of the selection wrapper; see [Addons](#addons)                                                                           |
| `hasEmptyState`               | `bool`                                                      | `false`                                              | ✕        | Enables empty-state slot; shown when there are no option children                                                                                       |
| `hasValidationIcon`           | `bool`                                                      | `false`                                              | ✕        | Whether to show the validation icon                                                                                                                     |
| `helperText`                  | `ReactNode`                                                 | —                                                    | ✕        | Helper text below the field                                                                                                                             |
| `id`                          | `string`                                                    | —                                                    | ✓        | Stable id for the combobox and related elements                                                                                                         |
| `inputValue`                  | `string`                                                    | —                                                    | ✓        | Controlled filter/query string                                                                                                                          |
| `isDisabled`                  | `bool`                                                      | `false`                                              | ✕        | Disables input, tags, interaction, and contextual help                                                                                                  |
| `isLabelHidden`               | `bool`                                                      | `false`                                              | ✕        | Visually hides the label (remains accessible) and omits contextual help                                                                                 |
| `isLoading`                   | `bool`                                                      | `false`                                              | ✕        | Shows the loading slot                                                                                                                                  |
| `isOpen`                      | `bool`                                                      | —                                                    | ✓        | Popover open state                                                                                                                                      |
| `isRequired`                  | `bool`                                                      | `false`                                              | ✕        | Required indicator on the label and `aria-required` on the filter input                                                                                 |
| `label`                       | `string`                                                    | —                                                    | ✓        | Visible label and accessible name                                                                                                                       |
| `labelProps`                  | `StyleProps`                                                | —                                                    | ✕        | [Style props][readme-style-props] for the inner `Label`; see [Passing Props to Inner Parts](#passing-props-to-inner-parts)                              |
| `loadingLabel`                | `ReactNode`                                                 | i18n `combobox.loading`                              | ✕        | Loading slot content (text and/or spinner)                                                                                                              |
| `onInputChange`               | `(value: string) => void`                                   | —                                                    | ✓        | Called when the filter input changes                                                                                                                    |
| `onSelectionChange`           | `(keys: string[]) => void`                                  | —                                                    | ✓        | Called when the selection changes                                                                                                                       |
| `onToggle`                    | `() => void`                                                | —                                                    | ✓        | Toggle callback; parent updates `isOpen`                                                                                                                |
| `optionKeys`                  | `string[]`                                                  | from children                                        | ✕        | Full option id set for all-selected / add-more; required when filtered options unmount                                                                  |
| `optionsRole`                 | `'listbox'` \| `'grid'` \| `null`                           | `listbox`                                            | ✕        | Options widget pattern; see [Options Popup: Listbox or Grid](#options-popup-listbox-or-grid)                                                            |
| `popoverProps`                | `StyleProps`                                                | `{ theme: 'theme-light-default' }`                   | ✕        | [Style props][readme-style-props] for the inner `DropdownPopover`; see [Passing Props to Inner Parts](#passing-props-to-inner-parts)                    |
| `removeItemLabel`             | `string`                                                    | i18n `combobox.tag.removeAria`                       | ✕        | _Deprecated, use `strings.tag.removeAria`_                                                                                                              |
| `renderTags`                  | `(options: UnstableComboboxRenderTagsOptions) => ReactNode` | —                                                    | ✕        | Custom selection UI; see [Custom Selection UI (renderTags)](#custom-selection-ui-rendertags)                                                            |
| `selectedKeys`                | `string[]`                                                  | —                                                    | ✓        | Selected option ids (insertion order)                                                                                                                   |
| `selectionAriaLabel`          | `string`                                                    | i18n `combobox.selection.labelAria`                  | ✕        | _Deprecated, use `strings.selection.labelAria`_                                                                                                         |
| `selectionCountLabel`         | `string`                                                    | i18n `combobox.selection.countAria.plural`           | ✕        | _Deprecated, use `strings.selection.countAria.plural`_                                                                                                  |
| `selectionCountLabelSingular` | `string`                                                    | i18n `combobox.selection.countAria.singular`         | ✕        | _Deprecated, use `strings.selection.countAria.singular`_                                                                                                |
| `size`                        | [Size dictionary][dictionary-size]                          | `medium`                                             | ✕        | Size of the field shell                                                                                                                                 |
| `startSlot`                   | `ReactNode`                                                 | —                                                    | ✕        | Content rendered as a sibling of the selection wrapper; see [Addons](#addons)                                                                           |
| `strings`                     | `UnstableComboboxStrings`                                   | —                                                    | ✕        | Optional copy overrides; see [Translations](#translations)                                                                                              |
| `tagDescriptionText`          | `string`                                                    | i18n `combobox.tag.descriptionAria`                  | ✕        | _Deprecated, use `strings.tag.descriptionAria`_                                                                                                         |
| `tagProps`                    | `UnstableComboboxDefaultTagProps`                           | `textHyphens: 'none'`, `textWordBreak: 'long-words'` | ✕        | [Style props][readme-style-props] plus `Tag` `textHyphens` / `textWordBreak`; see [Passing Props to Inner Parts](#passing-props-to-inner-parts)         |
| `validationState`             | [Validation dictionary][dictionary-validation]              | —                                                    | ✕        | Validation state                                                                                                                                        |
| `validationText`              | `ReactNode` \| `ReactNode[]`                                | —                                                    | ✕        | Validation message                                                                                                                                      |
| `variant`                     | [Fill Variants dictionary][dictionary-variant]              | `fill`                                               | ✕        | `InputContainer` variant                                                                                                                                |

On top of the API options, the components accept [additional attributes][readme-additional-attributes].
If you need more control over the styling of a component, you can use [style props][readme-style-props]
and [escape hatches][readme-escape-hatches].

### Translations

Override optional copy with [`strings`][readme-component-strings]. Omitted keys use the built-in English default unless noted.
`emptyStateLabel` and `loadingLabel` stay top-level `ReactNode` slots and win over `strings.emptyState` and `strings.loading`.

| Key                            | Default key                             | English default                           | Description              |
| ------------------------------ | --------------------------------------- | ----------------------------------------- | ------------------------ |
| `addMore.label`                | `combobox.addMore.label`                | `+ Add more…`                             | Visible add-more prompt  |
| `addMore.descriptionAria`      | `combobox.addMore.descriptionAria`      | `Add more {label}`                        | Add-more accessible name |
| `selection.empty`              | —                                       | field `label`                             | Empty-field placeholder  |
| `selection.labelAria`          | `combobox.selection.labelAria`          | `Selected {label}`                        | Selection summary        |
| `selection.countAria.plural`   | `combobox.selection.countAria.plural`   | `{label}, {count} items selected`         | Count (plural)           |
| `selection.countAria.singular` | `combobox.selection.countAria.singular` | `{label}, {count} item selected`          | Count (singular)         |
| `tag.descriptionAria`          | `combobox.tag.descriptionAria`          | `Press Delete or Backspace to remove`     | Tag hint                 |
| `tag.removeAria`               | `combobox.tag.removeAria`               | `Remove {itemLabel}`                      | Remove one tag           |
| `emptyState`                   | `combobox.emptyState`                   | `Nothing found`                           | Empty-state text         |
| `loading`                      | `combobox.loading`                      | `Loading…`                                | Loading text             |
| `splitTag.listboxAria`         | `combobox.splitTag.listboxAria`         | `Options`                                 | Split-tag listbox name   |
| `splitTag.selectAria`          | `combobox.splitTag.selectAria`          | `Select option, selected {selectedLabel}` | Split-tag trigger name   |

### Deprecation Notice

The flat translation props are deprecated and will be removed in v6. Use `strings` instead. `emptyStateLabel` and
`loadingLabel` stay top-level `ReactNode` slots.

### Migration Guide

```diff
- <UNSTABLE_Combobox addMoreLabel="+ Add more…" emptySelectionLabel="Search" />
+ <UNSTABLE_Combobox strings={{
addMore: {
  label: '+ Add more…',
},
selection: {
  empty: 'Search',
},
}} />
```

## UNSTABLE_UncontrolledCombobox

UNSTABLE_UncontrolledCombobox wraps **UNSTABLE_Combobox** with internal state for popover open state, selection, and
the filter string. Filter starts as `''`. Use **`defaultIsOpen`** for the initial popover state (default `false`).

```tsx
import React from 'react';
import { Label, UNSTABLE_ComboboxOption, UNSTABLE_UncontrolledCombobox } from '@alma-oss/spirit-web-react';

export const Example = () => (
  <UNSTABLE_UncontrolledCombobox id="languages-uncontrolled" label="Languages" defaultSelectedKeys={['cs']}>
    <UNSTABLE_ComboboxOption value="cs">
      <Label>Czech</Label>
    </UNSTABLE_ComboboxOption>
    <UNSTABLE_ComboboxOption value="en">
      <Label>English</Label>
    </UNSTABLE_ComboboxOption>
  </UNSTABLE_UncontrolledCombobox>
);
```

### API

All props from **UNSTABLE_Combobox** apply except `isOpen`, `onToggle`, `selectedKeys`, and `inputValue`, which are
managed internally.

| Name                  | Type                       | Default | Required | Description                               |
| --------------------- | -------------------------- | ------- | -------- | ----------------------------------------- |
| `children`            | `ReactNode`                | —       | ✕        | Option rows (optional for tip-only)       |
| `defaultIsOpen`       | `bool`                     | `false` | ✕        | Initial popover open state                |
| `defaultSelectedKeys` | `string[]`                 | `[]`    | ✕        | Initial selection                         |
| `id`                  | `string`                   | —       | ✓        | Stable id                                 |
| `label`               | `string`                   | —       | ✓        | Label                                     |
| `onInputChange`       | `(value: string) => void`  | —       | ✕        | Optional callback when the filter changes |
| `onSelectionChange`   | `(keys: string[]) => void` | —       | ✕        | Optional callback when selection changes  |

On top of the API options, the components accept [additional attributes][readme-additional-attributes].
If you need more control over the styling of a component, you can use [style props][readme-style-props]
and [escape hatches][readme-escape-hatches].

## UNSTABLE_ComboboxOption

UNSTABLE_ComboboxOption is one option in the popover options widget (combobox popover context is required). `value` must
match entries in `selectedKeys`. Markup follows parent [`optionsRole`](#options-popup-listbox-or-grid): `role="option"` for listbox
(default), or `role="row"` with a nested `role="gridcell"` for grid. For multi-action rows (one or more interactive
elements), put extra cells in `endSlot` / `startSlot` (see the **Last Searches** demo).
Pass optional **`label`** when `children` are rich and the selection tag should show a short title.

Selection (`isSelected` / `aria-selected`), namespaced option `id`, and disabled state are controlled by the combobox.
Pass `isDisabled` on the option for a permanently disabled item; combobox-level `isDisabled` is inherited.

### API

| Name         | Type        | Default | Required | Description                                                                        |
| ------------ | ----------- | ------- | -------- | ---------------------------------------------------------------------------------- |
| `children`   | `ReactNode` | —       | ✓        | Option label content (wrapped in `role="gridcell"` when `optionsRole="grid"`)      |
| `isDisabled` | `bool`      | `false` | ✕        | Disables this option (also inherits Combobox `isDisabled`)                         |
| `label`      | `string`    | —       | ✕        | Short label for selection tags when `children` are rich; defaults to children text |
| `value`      | `string`    | —       | ✓        | Key used in `selectedKeys` (`data-spirit-value`; DOM `id` is namespaced)           |

On top of the API options, the components accept [additional attributes][readme-additional-attributes].
If you need more control over the styling of a component, you can use [style props][readme-style-props]
and [escape hatches][readme-escape-hatches].

## UNSTABLE_ComboboxTag

Tag shell for custom `renderTags` output. Matches default selection tags for accessibility (`role="row"`, remove
control). Pass `tagKeyboardProps` from `getKeyboardGridRowProps` so the row stays on the selection keyboard path.

### API

| Name               | Type                                      | Default                        | Required | Description                                                    |
| ------------------ | ----------------------------------------- | ------------------------------ | -------- | -------------------------------------------------------------- |
| `children`         | `ReactNode`                               | —                              | ✕        | Tag content (defaults to `label`)                              |
| `isDisabled`       | `bool`                                    | `false`                        | ✕        | Disables the tag                                               |
| `label`            | `ReactNode`                               | —                              | ✓        | Accessible label for the tag                                   |
| `onRemove`         | `() => void`                              | —                              | ✓        | Remove button handler                                          |
| `removeLabel`      | `string`                                  | i18n `combobox.tag.removeAria` | ✕        | Accessible name for the remove control; supports `{itemLabel}` |
| `tagKeyboardProps` | `SelectionGridRowProps`                   | —                              | ✕        | Row props from `getKeyboardGridRowProps` in `renderTags`       |
| `textHyphens`      | \[`none` \| `auto` \| `manual`]           | `none`                         | ✕        | Hyphens strategy applied to the tag content                    |
| `textWordBreak`    | \[`normal` \| `anywhere` \| `long-words`] | `long-words`                   | ✕        | Word break strategy applied to the tag content                 |

On top of the API options, the components accept [additional attributes][readme-additional-attributes].
If you need more control over the styling of a component, you can use [style props][readme-style-props]
and [escape hatches][readme-escape-hatches].

## UNSTABLE_ComboboxSplitTag

Selection row for `renderTags` with three segments: label, nested select, and remove. Use it for
Locations-style tags (city + distance). Wire `tagKeyboardProps` the same way as
[`UNSTABLE_ComboboxTag`](#unstable_comboboxtag). The label segment applies
`textHyphens="none"` and `textWordBreak="long-words"` so long values wrap inside the field.

The nested select is **controlled**: pass `select.isOpen` and `select.onToggle` (for example with
[`useDisclosureState`][disclosure-hooks]). Because each selected item needs its own open state, keep that
state in a small per-row component — do not call hooks inside `.map()`.

```tsx
const ComboboxLocationSplitTagRow = ({
  distance,
  item,
  onDistanceChange,
  onRemove,
  tagKeyboardProps,
}) => {
  const { isExpanded: isSelectOpen, toggle: onSelectToggle } = useDisclosureState({
    defaultExpanded: false,
  });

  return (
    <UNSTABLE_ComboboxSplitTag
      label={item.label}
      onRemove={onRemove}
      tagKeyboardProps={tagKeyboardProps}
      select={{
        value: distance,
        options: ['+5 km', '+10 km', '+20 km', '+50 km'],
        isOpen: isSelectOpen,
        onToggle: onSelectToggle,
        onChange: onDistanceChange,
      }}
    />
  );
};

renderTags={({ getKeyboardGridRowProps, removeTagAtIndex, selectedItems }) =>
  selectedItems.map((item, index) => (
    <ComboboxLocationSplitTagRow
      key={item.value}
      item={item}
      distance={distances[item.value]}
      onDistanceChange={(next) =>
        setDistances((current) => ({ ...current, [item.value]: next }))
      }
      onRemove={() => removeTagAtIndex(index)}
      tagKeyboardProps={getKeyboardGridRowProps(index)}
    />
  ))
}
```

The popover of the nested select inherits `popoverProps` of the Combobox (`theme-light-default` by default), so it
matches the Combobox popover. All style props are inherited, not only `theme`. Pass `popoverProps` to the split tag
(for example `popoverProps={{ theme: 'theme-light-on-brand' }}`) to override them.

See the **Locations (with SplitTag)** demo for a full example.

### API

| Name               | Type                                  | Default                        | Required | Description                                                                      |
| ------------------ | ------------------------------------- | ------------------------------ | -------- | -------------------------------------------------------------------------------- |
| `isDisabled`       | `bool`                                | Combobox `isDisabled`          | ✕        | Disables the row                                                                 |
| `label`            | `ReactNode`                           | —                              | ✓        | Primary label segment                                                            |
| `onRemove`         | `() => void`                          | —                              | ✓        | Remove button handler                                                            |
| `popoverProps`     | `StyleProps`                          | Combobox `popoverProps`        | ✕        | [Style props][readme-style-props] for the `DropdownPopover` of the nested select |
| `removeLabel`      | `string`                              | i18n `combobox.tag.removeAria` | ✕        | Accessible name for remove; supports `{itemLabel}`                               |
| `select`           | `UnstableComboboxSplitTagSelectProps` | —                              | ✓        | Controlled select segment (`value`, `options`, `onChange`, `isOpen`, `onToggle`) |
| `tagKeyboardProps` | `SelectionGridRowProps`               | —                              | ✕        | Row props from `getKeyboardGridRowProps` in `renderTags`                         |

#### `select`

| Name           | Type                             | Default                              | Required | Description                                                                     |
| -------------- | -------------------------------- | ------------------------------------ | -------- | ------------------------------------------------------------------------------- |
| `aria-label`   | `string`                         | i18n `combobox.splitTag.selectAria`  | ✕        | Accessible name for the select trigger. Overrides `strings.splitTag.selectAria` |
| `id`           | `string`                         | auto                                 | ✕        | Id prefix for Dropdown / option ids                                             |
| `isOpen`       | `bool`                           | —                                    | ✓        | Whether the nested select is open                                               |
| `listboxLabel` | `TranslatableString`             | i18n `combobox.splitTag.listboxAria` | ✕        | Accessible name for the listbox. Overrides `strings.splitTag.listboxAria`       |
| `onChange`     | `(value: string) => void`        | —                                    | ✓        | Selected option change                                                          |
| `onToggle`     | `() => void`                     | —                                    | ✓        | Toggle nested select open state                                                 |
| `options`      | `string[] \| { value, label }[]` | —                                    | ✓        | Select options                                                                  |
| `value`        | `string`                         | —                                    | ✓        | Selected option value                                                           |

On top of the API options, the components accept [additional attributes][readme-additional-attributes].
If you need more control over the styling of a component, you can use [style props][readme-style-props]
and [escape hatches][readme-escape-hatches].

[combobox-themes-demo]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/UNSTABLE_Combobox/demo/ComboboxThemes.tsx
[combobox-web]: https://github.com/alma-oss/spirit-design-system/tree/main/packages/web/src/scss/components/UNSTABLE_Combobox/README.md
[contextual-help]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/ContextualHelp/README.md
[dictionary-size]: https://github.com/alma-oss/spirit-design-system/blob/main/docs/DICTIONARIES.md#size
[dictionary-validation]: https://github.com/alma-oss/spirit-design-system/blob/main/docs/DICTIONARIES.md#validation
[dictionary-variant]: https://github.com/alma-oss/spirit-design-system/blob/main/docs/DICTIONARIES.md#fill-variants
[disclosure-hooks]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/hooks/disclosure/README.md
[dropdown-readme]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Dropdown/README.md
[item-readme]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Item/README.md
[picker-readme]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/UNSTABLE_Picker/README.md
[readme-additional-attributes]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#additional-attributes
[readme-component-strings]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#component-strings
[readme-escape-hatches]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#escape-hatches
[readme-input-addon]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/InputAddon/README.md
[readme-style-props]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#style-props
[splittag-readme]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/UNSTABLE_SplitTag/README.md
[tag-readme]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Tag/README.md
