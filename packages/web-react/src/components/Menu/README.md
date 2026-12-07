# Menu

The `Menu` is a list of actions that opens from a trigger and closes once one is chosen, for example the actions for an
item in a list. It builds on the [`Dropdown`][dropdown], which owns the open state, and adds the [menu button][apg-menu-button]
semantics and keyboard interaction.

Use a menu only for actions. For other content in a popover, such as form fields, text, or links mixed with other
content, use the [`Dropdown`][dropdown] on its own, which is a dialog. For actions that stay visible, use a
[`Toolbar`][toolbar].

⚠️ Do not use a menu for site navigation, not even for a subnavigation. A menu item is not announced as a link, and Tab
skips the whole menu. Keep the links of a [`Navigation`][navigation] as links and show a subnavigation with a button
that has `aria-expanded`, following the [disclosure navigation pattern][apg-disclosure-navigation].

## Usage

```tsx
import { Menu, MenuList, MenuPopover, MenuTrigger } from '@alma-oss/spirit-web-react';
```

The `Menu` is controlled, like the `Dropdown`: you own `isOpen` and `onToggle`.

```tsx
const [isOpen, setIsOpen] = useState(false);

<Menu id="item-actions" isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} placement="bottom-end">
  <MenuTrigger elementType={ControlButton} isSymmetrical>
    <VisuallyHidden>Show actions</VisuallyHidden>
    <Icon name="more" />
  </MenuTrigger>
  <MenuPopover>
    <MenuList aria-label="Actions">
      <Item startSlot={<Icon name="edit" />}>Edit</Item>
      <Item startSlot={<Icon name="download" />}>Download</Item>
      <Item startSlot={<Icon name="link" />} isDisabled>
        Copy link
      </Item>
    </MenuList>
  </MenuPopover>
</Menu>;
```

Name the `MenuList` with `aria-label` or `aria-labelledby`.

The parts are the `Dropdown` parts plus the menu semantics:

| Part          | Builds on         | Adds                                                                                              |
| ------------- | ----------------- | ------------------------------------------------------------------------------------------------- |
| `Menu`        | `Dropdown`        | The focus intent (first or last item), closing with focus return, and the ID of the `MenuList`    |
| `MenuTrigger` | `DropdownTrigger` | `aria-haspopup="menu"`, `aria-controls` pointing at the `MenuList`, Arrow Up and Arrow Down       |
| `MenuPopover` | `DropdownPopover` | `role="presentation"`, so it is not announced as a dialog around the list                         |
| `MenuList`    | —                 | `role="menu"`, `aria-orientation="vertical"`, the roving `tabindex`, typeahead, and focus on open |

The `Dropdown` knows nothing about the menu. Use the `Dropdown` parts directly when the popup is not a menu.

### Uncontrolled Menu

```tsx
import { UncontrolledMenu } from '@alma-oss/spirit-web-react';

<UncontrolledMenu id="uncontrolled-menu-example">
  <MenuTrigger>Actions</MenuTrigger>
  <MenuPopover>
    <MenuList aria-label="Actions">
      <Item>Edit</Item>
      <Item>Download</Item>
    </MenuList>
  </MenuPopover>
</UncontrolledMenu>;
```

## Items

Each `Item` inside the `MenuList` joins the menu. The `MenuList` passes `elementType="button"` and `role="menuitem"`
to them through the `item` [context props][readme-props-context] namespace. A direct `elementType` prop overrides it,
for example `elementType="a"` for an item that navigates.

- An item button gets `type="button"`, so it does not submit a surrounding form.
- Activating an item closes the menu and returns focus to the trigger.
- Disabled items are skipped by the arrow keys and typeahead.

ℹ️ Inside a menu, the `MenuList` overrides the `tabindex` of the items.

### Custom Item

To build your own item, register its focusable element with `useMenuItem`. The `MenuList` then manages its roving
`tabindex`, focus tracking, arrow keys, and typeahead. Outside a menu, the hook does nothing. Unlike a
[`Toolbar`][toolbar] item, which is a wrapper whose first link or button takes focus, a menu item is the focusable
element itself.

```tsx
import { useMenuItem } from '@alma-oss/spirit-web-react';

const MyMenuItem = ({ children }) => {
  const ref = useRef(null);
  useMenuItem(ref);

  return (
    <button type="button" role="menuitem" ref={ref}>
      {children}
    </button>
  );
};
```

## Keyboard Interaction

The menu implements the [menu button keyboard interaction][apg-menu-button]:

- **Enter**, **Space**, or **Arrow Down** on the trigger opens the menu and moves focus to the first item.
  **Arrow Up** opens it and moves focus to the last item.
- **Arrow Down/Up** on the trigger of an open menu moves focus to the first/last item.
- **Arrow Down/Up** move focus between items and wrap around.
- **Home/End** move focus to the first/last item.
- Typing a character moves focus to the next item whose label starts with it. Typing several characters quickly
  matches a longer label.
- **Enter** or **Space** activates the focused item, closes the menu, and returns focus to the trigger.
- **Escape** closes the menu and returns focus to the trigger.
- **Tab** and **Shift+Tab** close the menu and move focus on, out of the menu.
- If an item calls `event.preventDefault()` on a key, the menu leaves that key alone.

## API

### Menu

| Name              | Type                                                  | Default        | Required | Description                                    |
| ----------------- | ----------------------------------------------------- | -------------- | -------- | ---------------------------------------------- |
| `alignmentX`      | [AlignmentXExtended dictionary][dictionary-alignment] | —              | ✕        | Horizontal alignment of the popover            |
| `alignmentY`      | [AlignmentYExtended dictionary][dictionary-alignment] | —              | ✕        | Vertical alignment of the popover              |
| `children`        | `ReactNode`                                           | —              | ✓        | Content of the Menu                            |
| `enableAutoClose` | `bool`                                                | `true`         | ✕        | Whether the menu closes on a click outside     |
| `fullWidthMode`   | [`DropdownFullWidthMode`][dropdown-fullwidth-mode]    | `off`          | ✕        | Whether the popover spans the full width       |
| `id`              | `string`                                              | —              | ✕        | Menu ID, generated if not set                  |
| `isOpen`          | `bool`                                                | —              | ✓        | Whether the menu is open                       |
| `onAutoClose`     | `(event: Event) => void`                              | —              | ✕        | Called when the menu closes on a click outside |
| `onToggle`        | `() => void`                                          | —              | ✓        | Called to open or close the menu               |
| `placement`       | [Placement dictionary][dictionary-placement]          | `bottom-start` | ✕        | Placement of the popover                       |
| `triggerRef`      | `MutableRefObject<HTMLElement>`                       | —              | ✕        | Ref of the trigger, to receive focus on close  |

### MenuTrigger

Accepts the props of the [`DropdownTrigger`][dropdown]. It sets `aria-haspopup="menu"` and `aria-controls`, and these
cannot be overridden.

### MenuPopover

Accepts the props of the [`DropdownPopover`][dropdown], except `role` and `enableAutoFocus`: the popover is presentational
and the `MenuList` takes the focus.

### MenuList

| Name       | Type                           | Default | Required | Description            |
| ---------- | ------------------------------ | ------- | -------- | ---------------------- |
| `children` | `ReactNode`                    | —       | ✓        | Items of the menu      |
| `ref`      | `ForwardedRef<HTMLDivElement>` | —       | ✕        | Menu element reference |

### UncontrolledMenu

Accepts the props of the `Menu`, except `isOpen` and `onToggle`.

On top of the API options, the components accept [additional attributes][readme-additional-attributes].
If you need more control over the styling of a component, you can use [style props][readme-style-props]
and [escape hatches][readme-escape-hatches].

## Hooks

The `Menu` parts are built from three hooks. Reach for them only to build your own menu parts.

### useMenuState

```ts
useMenuState(): MenuState
```

Keeps the registered items and applies the roving `tabindex` to them. The `Menu` provides this state to its parts.

### useMenuAria

```ts
useMenuAria(props: UseMenuAriaProps, state: MenuState, ref: RefObject<HTMLElement>): UseMenuAriaReturn
```

Returns the props of the `role="menu"` element: `aria-orientation`, and the focus, keyboard, and click handlers. It also
keeps the state in sync when an item changes without the menu rendering again.

| Name        | Type                   | Default | Description                                                    |
| ----------- | ---------------------- | ------- | -------------------------------------------------------------- |
| `onAction`  | `() => void`           | —       | Called after an item is activated with a click, Enter or Space |
| `onClick`   | `MouseEventHandler`    | —       | Consumer click handler, composed with the hook                 |
| `onFocus`   | `FocusEventHandler`    | —       | Consumer focus handler, composed with the hook                 |
| `onKeyDown` | `KeyboardEventHandler` | —       | Consumer keydown handler, composed with the hook               |
| `onTabOut`  | `() => void`           | —       | Called when Tab or Shift+Tab moves focus out of the menu       |

### useMenuItem

```ts
useMenuItem(ref: RefObject<HTMLElement>): { isInMenu: boolean }
```

Registers an item element with the nearest menu. The `Item` uses it.

[apg-disclosure-navigation]: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/
[apg-menu-button]: https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/
[dictionary-alignment]: https://github.com/alma-oss/spirit-design-system/tree/main/docs/DICTIONARIES.md#alignment
[dictionary-placement]: https://github.com/alma-oss/spirit-design-system/tree/main/docs/DICTIONARIES.md#placement
[dropdown-fullwidth-mode]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/types/dropdown.ts#L19
[dropdown]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Dropdown/README.md
[navigation]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Navigation/README.md
[readme-additional-attributes]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#additional-attributes
[readme-escape-hatches]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#escape-hatches
[readme-props-context]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#shared-and-inherited-props
[readme-style-props]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#style-props
[toolbar]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Toolbar/README.md
