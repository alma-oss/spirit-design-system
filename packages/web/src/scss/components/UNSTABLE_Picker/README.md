# UNSTABLE Picker

⚠️ This component is UNSTABLE. It may significantly change at any point in the future. Please use it with caution.

Picker is a form control that allows users to select one or more options from a dropdown and displays the
selected values as tags.

> **JS interaction is not part of Spirit.** There is a demo-only example
> showing one possible interaction pattern. In your project, implement the keyboard handling,
> filtering, and selection management to match your own requirements and framework.

## Basic Usage

Picker is built on top of the [Dropdown][dropdown] component. It consists of a label, an input container
displaying chosen options as tags with a trigger button, and optional helper or validation text. The
popover is a `role="dialog"`, so it can hold any content.

```txt
Stack                                         space-400
├── Flex                                      Label + optional ContextualHelp
│   ├── Label
│   └── ContextualHelp                        (optional)
├── Dropdown
│   ├── InputContainer                        role="group"
│   │   ├── UNSTABLE_PickerSelection          role="group" (empty) · role="grid" (selected)
│   │   │   ├── [empty]      UNSTABLE_PickerSelection__empty
│   │   │   └── [selected]   Tag              role="row" (× N)
│   │   │       └── role="gridcell"
│   │   │           ├── tag label
│   │   │           └── ControlButton         (remove)
│   │   └── UNSTABLE_PickerTrigger            aria-haspopup="dialog"
│   └── DropdownPopover                       role="dialog"
│       ├── [group]     fieldset + legend     role="group" (checkboxes / radios)
│       ├── [listbox]   option list           role="listbox" · role="option"
│       └── [free-form] any content           (controls keep their own roles)
├── HelperText                                (optional)
└── ValidationText                            (optional)
```

When the label is visually hidden, omit the Flex and ContextualHelp. Place the label directly in the Stack with
`accessibility-hidden`.

⚠️ The DropdownPopover is rendered using absolute positioning relative to the trigger. Make sure there is
enough space below the Picker (or around it, depending on the popover placement) so the popover does not
overflow its scrollable container or get clipped.

Pick the presentation by what a single option contains; see [decision 014][decision-listbox-grid] for the
reasoning.

| Presentation                     | Markup                                          | Use when                                                                   |
| -------------------------------- | ----------------------------------------------- | -------------------------------------------------------------------------- |
| Group (default)                  | `<fieldset>` and `<legend>` of Checkbox / Radio | options are native form controls, need native submission or richer content |
| [Listbox](#listbox-presentation) | `role="listbox"` of `role="option"` items       | options are plain selectable labels with no interactive content            |
| Free-form                        | any content, controls keep their own roles      | the popover is not a uniform list (headings, inputs, an Apply button)      |

ℹ️ `role="grid"` belongs to the selection (tag) area, not to the popover — see
[Selected Tags](#selected-tags).

The example below uses the default group presentation, with an Apply button as a sibling of the
`<fieldset>`. The popover needs an accessible name (`aria-label` or `aria-labelledby`) and an `id` the
trigger points to via `data-spirit-target` and `aria-controls`:

```html
<div class="Stack Stack--spacing" style="--stack-spacing: var(--spirit-space-400);">
  <span class="Label Label--base Label--medium">Languages</span>
  <div class="Dropdown">
    <div role="group" aria-label="Languages" class="InputContainer InputContainer--fill InputContainer--medium">
      <div
        role="group"
        tabindex="-1"
        aria-atomic="false"
        aria-label="Selected languages"
        aria-live="off"
        aria-relevant="additions"
        id="picker-selection"
        class="UNSTABLE_PickerSelection"
      >
        <!-- The .UNSTABLE_PickerSelection role switches to "grid" and selectionEmpty is replaced with Tag elements when options are selected. -->
        <span class="UNSTABLE_PickerSelection__empty" aria-hidden="true">Languages</span>
      </div>
      <button
        data-spirit-toggle="dropdown"
        data-spirit-target="#picker-popover"
        aria-haspopup="dialog"
        aria-expanded="false"
        aria-controls="picker-popover"
        class="UNSTABLE_PickerTrigger"
      >
        <span class="accessibility-hidden">Add</span>
        <svg class="Icon" width="20" height="20" aria-hidden="true">
          <use href="/icons/svg/sprite.svg#chevron-down" />
        </svg>
      </button>
    </div>
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Languages"
      class="DropdownPopover placement-bottom-start"
      data-spirit-placement="bottom-start"
      id="picker-popover"
    >
      <fieldset class="border-0">
        <legend class="accessibility-hidden">Language</legend>
        <div class="Flex Flex--vertical Flex--alignmentXLeft" style="--flex-spacing-y: var(--spirit-space-500);">
          <div class="Item Item--medium">
            <div class="Item__slot" role="presentation">
              <input type="checkbox" id="lang-cs" class="Checkbox Checkbox--item" name="language" />
            </div>
            <div class="Item__content" role="presentation">
              <label class="Label Label--lighter Label--medium element-stretched cursor-pointer" for="lang-cs"
                >Czech</label
              >
            </div>
          </div>
          <!-- More checkboxes… -->
        </div>
      </fieldset>
      <div class="d-grid mt-600">
        <button type="button" class="Button Button--primary Button--medium">Apply</button>
      </div>
    </div>
  </div>
</div>
```

## Listbox Presentation

Inside the popover, set `role="listbox"` on the option list (plus `aria-multiselectable="true"` for multiple
selection) and `role="option"` with `aria-selected` on each option. Put a decorative check
(`Icon--selected`, wrapped in `d-none` until selected) in a **trailing** `Item__slot`, placed after
`Item__content` so unselected options are not indented by an empty leading slot, and give the selected option
`color-scheme-on-selected-subtle bg-color-scheme`.

Space the options out with `Stack Stack--spacing`, otherwise the focus ring of an option is cropped by the
background of the selected option next to it.

ℹ️ The listbox must contain **only** options, so place any Apply / close button as a sibling of it. Selection
lives in `aria-selected` alone, so it does not take part in native form submission — use the default group
presentation when you need that.

```html
<!-- The trigger's data-spirit-target and aria-controls point to the popover id. -->
<div
  role="dialog"
  aria-modal="true"
  aria-label="Languages"
  class="DropdownPopover placement-bottom-start"
  data-spirit-placement="bottom-start"
  id="picker-listbox"
>
  <div
    role="listbox"
    aria-multiselectable="true"
    aria-label="Languages"
    class="Stack Stack--spacing"
    style="--stack-spacing: var(--spirit-space-500);"
  >
    <div
      role="option"
      id="picker-listbox-cs"
      aria-selected="true"
      tabindex="0"
      class="Item Item--medium cursor-pointer color-scheme-on-selected-subtle bg-color-scheme"
    >
      <div class="Item__content" role="presentation">
        <span class="Label Label--base Label--medium element-stretched">Czech</span>
      </div>
      <div class="Item__slot" role="presentation">
        <svg class="Icon Icon--selected" width="20" height="20" aria-hidden="true">
          <use href="/icons/svg/sprite.svg#check-plain" />
        </svg>
      </div>
    </div>
    <div
      role="option"
      id="picker-listbox-en"
      aria-selected="false"
      tabindex="-1"
      class="Item Item--medium cursor-pointer"
    >
      <div class="Item__content" role="presentation">
        <span class="Label Label--base Label--medium element-stretched">English</span>
      </div>
      <div class="Item__slot" role="presentation">
        <svg class="Icon Icon--selected d-none" width="20" height="20" aria-hidden="true">
          <use href="/icons/svg/sprite.svg#check-plain" />
        </svg>
      </div>
    </div>
  </div>
</div>
```

Keyboard (demo JS): a single tab stop (roving `tabindex`), Up/Down between options (clamped at the ends),
Home/End to first/last, type-ahead by label, and Space/Enter to toggle selection.

ℹ️ This presentation has no React counterpart yet ([DS-2770][jira-listbox-react]), so its demo is excluded
from visual regression tests, which compare the web and web-react previews against a shared screenshot.

## Selected Tags

When options are selected, the selection area's `role` is switched from `group` to `grid` and the
placeholder label is replaced with Tag elements. Each tag is a grid row with a remove button:

Place a hidden `<span>` with a unique `id` anywhere in the `<body>` and reference it via
`aria-describedby` on every tag row. Screen readers will announce the instruction (e.g.
"Press Delete or Backspace to remove") when the tag receives focus.

```html
<div
  role="grid"
  tabindex="-1"
  aria-atomic="false"
  aria-label="Selected languages"
  aria-live="off"
  aria-relevant="additions"
  id="picker-selection"
  class="UNSTABLE_PickerSelection"
>
  <div
    role="row"
    tabindex="0"
    aria-label="Czech"
    aria-describedby="picker-tag-description"
    class="Tag Tag--selected Tag--small color-scheme-on-selected-basic text-hyphens-none text-word-break-long-words"
  >
    <!-- Tag content start -->
    <div role="gridcell" aria-colindex="1" class="d-contents">
      <span>Czech</span>
      <button type="button" class="ControlButton ControlButton--xsmall ControlButton--symmetrical">
        <svg class="Icon" width="16" height="16" aria-hidden="true">
          <use href="/icons/svg/sprite.svg#close" />
        </svg>
        <span class="accessibility-hidden">Remove Czech</span>
      </button>
    </div>
    <!-- Tag content end -->
  </div>
</div>

<!-- AT help text for tags removal -->
<span id="picker-tag-description" hidden>Press Delete or Backspace to remove</span>
```

## Contextual Help

Place [ContextualHelp][contextual-help] next to a visible Label in a horizontal Flex. Use an accessible name that
includes the field label. When the label is visually hidden, leave ContextualHelp out of the markup so it is neither
shown nor available to assistive technology.

```html
<div class="Stack Stack--spacing" style="--stack-spacing: var(--spirit-space-400);">
  <div class="Flex Flex--horizontal Flex--alignmentYCenter" style="--flex-spacing-x: var(--spirit-space-100);">
    <span class="Label Label--base Label--medium">Languages</span>
    <div class="Tooltip" data-spirit-element="tooltip">
      <button
        type="button"
        class="ControlButton ControlButton--small ControlButton--symmetrical text-color-scheme dynamic-color-background-interactive accessibility-tap-target d-flex"
        aria-describedby="picker-contextual-help"
        data-spirit-toggle="tooltip"
        data-spirit-target="#picker-contextual-help"
      >
        <svg class="Icon" width="16" height="16" aria-hidden="true">
          <use href="/icons/svg/sprite.svg#info" />
        </svg>
        <span class="accessibility-hidden">More information about Languages</span>
      </button>
      <div
        id="picker-contextual-help"
        class="TooltipPopover color-scheme-on-neutral-basic is-hidden placement-top placement-controlled"
        data-spirit-placement="top"
        data-spirit-trigger="click, hover, focus"
      >
        Pick every language you can use at work, not only your native one.
        <span class="TooltipPopover__arrow" data-spirit-element="arrow"></span>
      </div>
    </div>
  </div>
  <div class="Dropdown"><!-- … --></div>
</div>
```

## Hidden Label

Use the `accessibility-hidden` helper to visually hide the label while keeping it
accessible to screen readers. Do not wrap that label in the Flex, and do not include ContextualHelp.

```html
<div class="Stack Stack--spacing" style="--stack-spacing: var(--spirit-space-400);">
  <span class="Label Label--base Label--medium accessibility-hidden">Languages</span>
  <div class="Dropdown">
    <div role="group" aria-label="Languages" class="InputContainer InputContainer--fill InputContainer--medium">
      <!-- … -->
    </div>
    <!-- … -->
  </div>
</div>
```

## Required

Mark the Picker as required using the `Label--required` modifier. This displays
a red asterisk after the label text.

⚠️ The required state is only indicative and does not add any technical validation to the component.

```html
<div class="Stack Stack--spacing" style="--stack-spacing: var(--spirit-space-400);">
  <span class="Label Label--base Label--medium Label--required">Languages</span>
  <div class="Dropdown">
    <div role="group" aria-label="Languages" class="InputContainer InputContainer--fill InputContainer--medium">
      <!-- … -->
    </div>
    <!-- … -->
  </div>
</div>
```

## Variants

Picker supports the following variant modifiers on `InputContainer`:

- `InputContainer--fill` (default)
- `InputContainer--outline`

```html
<div class="Stack Stack--spacing" style="--stack-spacing: var(--spirit-space-400);">
  <span class="Label Label--base Label--medium">Fill (default)</span>
  <div class="Dropdown">
    <div role="group" aria-label="Fill (default)" class="InputContainer InputContainer--fill InputContainer--medium">
      <!-- … -->
    </div>
    <!-- … -->
  </div>
</div>

<div class="Stack Stack--spacing" style="--stack-spacing: var(--spirit-space-400);">
  <span class="Label Label--base Label--medium">Outline</span>
  <div class="Dropdown">
    <div role="group" aria-label="Outline" class="InputContainer InputContainer--outline InputContainer--medium">
      <!-- … -->
    </div>
    <!-- … -->
  </div>
</div>
```

## Themes

The picker trigger, its label, and the popover can each use a different [theme][themes-docs] utility class:

- **`theme-light-default`** on the Stack wrapper — selection area and trigger (the field control).
- **`theme-light-on-brand`** on the `Label` — visible label above the field (set this when the label sits on a different surface than the field, for example a brand header).
- **`theme-light-default`** on `.DropdownPopover` — dropdown panel with options.

On a **Light on Brand** surface, keep the label on-brand and use **Light Default** for the field and popover:

```html
<div class="theme-light-on-brand bg-primary rounded-300 p-800">
  <div class="theme-light-default Stack Stack--spacing" style="--stack-spacing: var(--spirit-space-400);">
    <span class="Label Label--base Label--medium theme-light-on-brand">Languages</span>
    <div class="Dropdown">
      <div role="group" aria-label="Languages" class="InputContainer InputContainer--fill InputContainer--medium">
        <!-- … -->
      </div>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Languages"
        class="DropdownPopover placement-bottom-start theme-light-default"
        data-spirit-placement="bottom-start"
        id="picker-popover"
      >
        <!-- … -->
      </div>
    </div>
  </div>
</div>
```

See the [Themes demo][picker-themes-demo].

## Dropdown and DropdownPopover

Customise the inner `Dropdown` and `DropdownPopover` elements directly using CSS utility classes
and data attributes. The picker does not set these itself, so any values you add are applied as-is.

- **`DropdownPopover` element** — add a theme utility class (for example `theme-light-default`) to
  control the panel theme. The picker sets none, so the popover inherits the theme of its surrounding
  surface; the demos add `theme-light-default` explicitly.
- **`placement-*` class** on `.DropdownPopover` — controls where the popover anchors relative to the
  trigger (for example `placement-bottom-start`). Keep the matching `data-spirit-placement` attribute
  for scripting.
- **`data-spirit-fullwidthmode`** on `.DropdownPopover` — stretches the popover to the field width
  (`off` · `mobile-only` · `all`).

The following example positions the popover at `bottom-start` and expands it to full field width:

```html
<div class="Stack Stack--spacing" style="--stack-spacing: var(--spirit-space-400);">
  <span class="Label Label--base Label--medium">Languages</span>
  <div class="Dropdown">
    <div role="group" aria-label="Languages" class="InputContainer InputContainer--fill InputContainer--medium">
      <!-- … -->
    </div>
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Languages"
      class="DropdownPopover placement-bottom-start"
      data-spirit-placement="bottom-start"
      data-spirit-fullwidthmode="all"
      id="picker-example"
    >
      <!-- … -->
    </div>
  </div>
</div>
```

## Tag Customization

Add extra HTML attributes (for example `data-*` or custom `class`) directly to each Tag `div` element
inside the selection area. The picker does not restrict which attributes you place on the Tag element,
so anything you add is applied as-is.

```html
<div
  role="row"
  tabindex="0"
  aria-label="Czech"
  aria-describedby="picker-tag-description"
  data-my-attr="value"
  class="Tag Tag--selected Tag--small color-scheme-on-selected-basic bg-accent-01-subtle text-hyphens-none text-word-break-long-words"
>
  <!-- Tag content -->
</div>
```

## Sizes

Use the `InputContainer--small`, `InputContainer--medium`, or `InputContainer--large` modifier on
the `InputContainer` element to control the size. `InputContainer--medium` is considered the default size.

Each size expects a specific Tag and ControlButton size inside the selection area:

| InputContainer modifier  | `min-height` | Tag class     | ControlButton class     |
| ------------------------ | ------------ | ------------- | ----------------------- |
| `InputContainer--small`  | 32px         | `Tag--xsmall` | `ControlButton--xsmall` |
| `InputContainer--medium` | 40px         | `Tag--small`  | `ControlButton--xsmall` |
| `InputContainer--large`  | 48px         | `Tag--medium` | `ControlButton--xsmall` |

```html
<div class="Stack Stack--spacing" style="--stack-spacing: var(--spirit-space-400);">
  <span class="Label Label--base Label--medium">Languages</span>
  <div class="Dropdown">
    <div role="group" aria-label="Languages" class="InputContainer InputContainer--fill InputContainer--large">
      <div role="grid" aria-label="Selected languages" class="UNSTABLE_PickerSelection">
        <div
          role="row"
          tabindex="0"
          aria-label="Czech"
          class="Tag Tag--selected Tag--medium color-scheme-on-selected-basic text-hyphens-none text-word-break-long-words"
        >
          <div role="gridcell" aria-colindex="1" class="d-contents">
            <span>Czech</span>
            <button type="button" class="ControlButton ControlButton--xsmall ControlButton--symmetrical">
              <svg class="Icon" width="16" height="16" aria-hidden="true">
                <use href="/icons/svg/sprite.svg#close" />
              </svg>
              <span class="accessibility-hidden">Remove Czech</span>
            </button>
          </div>
        </div>
      </div>
      <!-- … -->
    </div>
    <!-- … -->
  </div>
</div>
```

## Helper Text

Add supplementary information below the input using the `HelperText` component.
Give it a unique `id` and reference it via `aria-describedby` on the selection element so screen
readers announce the hint when the selection area receives focus.

```html
<div class="Stack Stack--spacing" style="--stack-spacing: var(--spirit-space-400);">
  <span class="Label Label--base Label--medium">Languages</span>
  <div class="Dropdown">
    <div role="group" aria-label="Languages" class="InputContainer InputContainer--fill InputContainer--medium">
      <div
        role="group"
        aria-label="Selected languages"
        aria-describedby="picker-helper-text"
        class="UNSTABLE_PickerSelection"
      >
        <!-- … -->
      </div>
      <!-- … -->
    </div>
    <!-- … -->
  </div>
  <div id="picker-helper-text" class="HelperText">Select one or more languages</div>
</div>
```

## Validation States

Validation states visually communicate feedback to the user. Apply a validation modifier class on
the `InputContainer` element and use `ValidationText` component for the message. Give it a unique `id`
and reference it via `aria-describedby` on the selection element so screen readers announce the
message when the selection area receives focus.

Available validation states: `danger`, `warning`, `success`.

```html
<div class="Stack Stack--spacing" style="--stack-spacing: var(--spirit-space-400);">
  <span class="Label Label--base Label--medium Label--required">Languages</span>
  <div class="Dropdown">
    <div
      role="group"
      aria-label="Languages"
      class="InputContainer InputContainer--fill InputContainer--medium InputContainer--danger"
    >
      <div
        role="group"
        aria-label="Selected languages"
        aria-describedby="picker-validation-text"
        class="UNSTABLE_PickerSelection"
      >
        <!-- … -->
      </div>
      <!-- … -->
    </div>
    <!-- … -->
  </div>
  <div id="picker-validation-text" class="ValidationText ValidationText--danger">
    Please select at least one language
  </div>
</div>
```

## Disabled

Add `InputContainer--disabled` on the input container, `UNSTABLE_PickerSelection--disabled` on the
selection element, and the `disabled` attribute on the trigger button and all interactive elements
inside the selection area (remove buttons) to disable the Picker. Disable the contextual help trigger as well.

```html
<div class="Stack Stack--spacing" style="--stack-spacing: var(--spirit-space-400);">
  <span class="Label Label--base Label--medium Label--disabled">Languages</span>
  <div class="Dropdown">
    <div
      role="group"
      aria-label="Languages"
      class="InputContainer InputContainer--fill InputContainer--medium InputContainer--disabled"
    >
      <div role="grid" aria-label="Selected languages" class="UNSTABLE_PickerSelection">
        <div
          role="row"
          tabindex="0"
          aria-label="Czech"
          class="Tag Tag--selected Tag--small disabled text-hyphens-none text-word-break-long-words"
        >
          <div role="gridcell" aria-colindex="1" class="d-contents">
            <span>Czech</span>
            <button type="button" class="ControlButton ControlButton--xsmall ControlButton--symmetrical" disabled>
              <svg class="Icon" width="16" height="16" aria-hidden="true">
                <use href="/icons/svg/sprite.svg#close" />
              </svg>
              <span class="accessibility-hidden">Remove Czech</span>
            </button>
          </div>
        </div>
      </div>
      <button
        data-spirit-toggle="dropdown"
        data-spirit-target="#picker-disabled"
        class="UNSTABLE_PickerTrigger"
        aria-haspopup="dialog"
        aria-expanded="false"
        aria-controls="picker-disabled"
        disabled
      >
        <span class="accessibility-hidden">Add</span>
        <svg class="Icon" width="20" height="20" aria-hidden="true">
          <use href="/icons/svg/sprite.svg#chevron-down" />
        </svg>
      </button>
    </div>
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Languages"
      class="DropdownPopover placement-bottom-start"
      data-spirit-placement="bottom-start"
      id="picker-disabled"
    >
      <fieldset class="border-0" disabled>
        <legend class="accessibility-hidden">Language</legend>
        <div class="Flex Flex--vertical Flex--alignmentXLeft" style="--flex-spacing-y: var(--spirit-space-500);">
          <div class="Item Item--medium">
            <div class="Item__slot" role="presentation">
              <input
                type="checkbox"
                id="lang-disabled-cs"
                class="Checkbox Checkbox--item"
                name="language"
                checked
                disabled
              />
            </div>
            <div class="Item__content" role="presentation">
              <label class="Label Label--lighter Label--medium element-stretched cursor-pointer" for="lang-disabled-cs"
                >Czech</label
              >
            </div>
          </div>
          <!-- More checkboxes… -->
        </div>
      </fieldset>
    </div>
  </div>
</div>
```

## JavaScript Interaction

The HTML/CSS prototype includes demo JavaScript that implements the interactive behavior described below.

👏 The interaction patterns are heavily inspired by [React Aria][react-aria]'s TagGroup component.
Big thanks to the React Aria team for their excellent work on accessible component patterns!

### Tag Selection Management

- When a checkbox in the dropdown is checked or unchecked, the selection area re-renders to reflect
  the current state: selected options appear as tags, and when nothing is selected, a placeholder
  label is shown.
- In **aggregated mode**, a single tag is displayed: it shows the option label when one item is selected,
  or `"{Label} ({count})"` when multiple items are selected. Removing the aggregated tag clears all
  selections.

### Roving Tabindex on Tags

The selection area uses roving `tabindex` to manage focus across tags:

- Only the last tag in the selection has `tabindex="0"` (the active tab stop). All other tags have
  `tabindex="-1"`.
- Arrow Left/Up and Arrow Right/Down move the `tabindex="0"` to the previous/next tag and focus it.
  Navigation wraps around at the edges.
- Home and End move focus to the first and last tag, respectively.
- When a tag row receives focus, the remove button inside it becomes focusable (`tabindex="0"`).
  When the row loses focus, the remove button goes back to `tabindex="-1"`.

### Tag Removal and Focus Recovery

When a tag is removed (via the remove button click, or Delete/Backspace key on the focused tag row):

1. The corresponding checkbox is unchecked and the selection re-renders.
2. Focus moves to the tag that now occupies the same index, or the previous tag if the removed tag
   was the last one.
3. If no tags remain, focus moves temporarily to the placeholder label (which gets `tabindex="0"`
   for the duration of focus and reverts on blur).

### Dropdown Trigger Keyboard Support

- **Arrow Down** on the trigger button opens the dropdown popover (if not already open).
- **Escape** on the trigger button closes the dropdown popover (if open).
- **Escape** inside the popover closes it and returns focus to the trigger button.

## Accessibility

### Selection Area: Dynamic Role

The selection area (`UNSTABLE_PickerSelection`) uses a dynamic ARIA role:

- **Empty state** — `role="group"`: a plain grouping container with no keyboard navigation contract.
  Its only child is the `UNSTABLE_PickerSelection__empty` placeholder.
- **Selected state** — `role="grid"`: switched by JavaScript when the first tag is added or when the
  picker renders with pre-selected values, and switched back to `group` when the last tag is removed.

[`role="grid"`][mdn-grid-role] is used because each tag contains a remove button: `listbox` options cannot
hold interactive elements and a plain `list` carries no keyboard navigation contract — see
[decision 014][decision-listbox-grid]. Each tag is structured as a `row` containing a `cell` with the tag
label and a remove button. A single-column grid is valid and follows the same pattern used by
[React Aria][react-aria]'s TagGroup.

### Dropdown Popover: Presentation and Roles

The popover is a `role="dialog"` (the trigger uses `aria-haspopup="dialog"`), so it can hold any content. It
needs an accessible name via `aria-label` or `aria-labelledby`. The role the **options inside it** carry
follows from what a single option contains — see [Basic Usage](#basic-usage) for the three presentations and
[decision 014][decision-listbox-grid] for the reasoning.

### Dropdown Popover: Required JavaScript Features

The [ARIA dialog role spec][mdn-dialog-role] mandates three JavaScript features. Because the popover is a
`<div role="dialog">`, none of these are provided by the browser and must be implemented explicitly:

1. **Initial focus** — when the popover opens, focus must move to the first focusable element inside
   it (the first checkbox, or the option carrying `tabindex="0"` in the listbox presentation). This is
   implemented by listening for the `shown.dropdown` event.
2. **Focus restoration** — when the popover closes by any means (Escape, click outside, Tab-out),
   focus must return to the trigger button. This is implemented by listening for the `hidden.dropdown`
   event, which fires on every close path.
3. **Tab-out-to-close** — for a non-modal anchored dropdown, the natural keyboard behaviour is that
   pressing Tab on the last focusable element closes the popover rather than wrapping focus back to
   the first element (which is the pattern for modal dialogs). This matches the combobox and date
   picker conventions.

`aria-modal="true"` is also set on the popover. Although the element is not in the browser's top
layer, `aria-modal="true"` instructs screen readers to treat content outside the popover as inert
while it is open, preventing virtual cursor navigation to the background.

#### Why `<div role="dialog">` and Not a Native `<dialog>` or the Popover API?

`<dialog>.showModal()` and `popover="auto"` both promote the element to the browser **top layer**.
The top layer severs the element from the CSS positioning context (`position: absolute` relative to
the `.Dropdown` parent) that `data-spirit-placement` relies on, so the popover would no longer
anchor to the trigger button.

`<dialog>.show()` avoids the top layer but provides no automatic focus management — it would require
exactly the same explicit JS as `<div role="dialog">` with no added benefit.

The **Popover API** (`popover="auto"`) would be the preferred future approach: all Spirit target
browsers already support it, and it would provide Escape, light dismiss, focus restoration, and
`aria-expanded` natively, leaving only initial focus to implement manually. The blocker is
positioning: the top layer requires either JS-calculated `position: fixed` coordinates (Floating UI
style) or CSS Anchor Positioning, which is not yet available in iOS Safari 18.x (a Spirit target).
Once the component adopts a JS positioning engine and drops iOS Safari 18.x, migrating to the
Popover API is strongly recommended.

### Keyboard Interaction

| Key                            | Action                                                                  |
| ------------------------------ | ----------------------------------------------------------------------- |
| Space, Enter                   | On trigger button: opens/closes the dropdown popover (native behaviour) |
| Arrow Down                     | On trigger button: opens the dropdown popover (keyboard enhancement)    |
| Escape                         | Closes the dropdown popover, returns focus to trigger                   |
| Arrow Left / Right / Up / Down | Moves focus between tags (roving tabindex)                              |
| Home                           | Moves focus to the first tag                                            |
| End                            | Moves focus to the last tag                                             |
| Delete, Backspace              | Removes the currently focused tag                                       |
| Tab (inside popover)           | On last focusable element: closes popover and returns focus to trigger  |

### ARIA Attributes

| Attribute                   | Element           | Purpose                                                                                               |
| --------------------------- | ----------------- | ----------------------------------------------------------------------------------------------------- |
| `role="group"`              | Input container   | Groups the selection area and trigger together                                                        |
| `role="group"`              | Selection area    | Initial role when no options are selected                                                             |
| `role="grid"`               | Selection area    | Active role when options are selected; enables keyboard navigation with roving focus                  |
| `role="row"`                | Tag               | Represents a single selected option                                                                   |
| `role="gridcell"`           | Tag inner wrapper | Contains the tag label and remove button                                                              |
| `aria-live="off"`           | Selection area    | Live region is currently disabled; no change is announced (see [DS-2759][jira-selection-live-region]) |
| `aria-atomic="false"`       | Selection area    | Would announce only the changed node, not the whole region                                            |
| `aria-relevant="additions"` | Selection area    | Would announce added tags only; removals are left to focus management                                 |
| `role="dialog"`             | Dropdown popover  | Marks the popover as a dialog                                                                         |
| `role="listbox"`            | Option list       | Listbox presentation of the popover options                                                           |
| `aria-multiselectable`      | Option list       | Indicates more than one option can be selected                                                        |
| `role="option"`             | Option            | Represents a single selectable option                                                                 |
| `aria-selected`             | Option            | Indicates whether the option is selected                                                              |
| `aria-modal`                | Dropdown popover  | Tells screen readers background content is inert while the popover is open                            |
| `aria-haspopup`             | Trigger button    | Indicates the button opens a popup                                                                    |
| `aria-expanded`             | Trigger button    | Indicates whether the popup is open                                                                   |
| `aria-controls`             | Trigger button    | Points to the popup element                                                                           |
| `aria-describedby`          | Tag               | Links to the hidden removal instruction                                                               |

[contextual-help]: https://github.com/alma-oss/spirit-design-system/tree/main/packages/web/src/scss/components/ContextualHelp/README.md
[decision-listbox-grid]: https://github.com/alma-oss/spirit-design-system/blob/main/docs/decisions/014-listbox-vs-grid-for-selectable-options.md
[dropdown]: https://github.com/alma-oss/spirit-design-system/tree/main/packages/web/src/scss/components/Dropdown/README.md
[jira-listbox-react]: https://almacareer.atlassian.net/browse/DS-2770
[jira-selection-live-region]: https://almacareer.atlassian.net/browse/DS-2759
[mdn-dialog-role]: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/dialog_role
[mdn-grid-role]: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/grid_role
[picker-themes-demo]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web/src/scss/components/UNSTABLE_Picker/index.html
[react-aria]: https://react-aria.adobe.com/Select
[themes-docs]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/design-tokens/README.md#themes
