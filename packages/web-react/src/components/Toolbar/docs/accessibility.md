---
title: Toolbar
---

## Accessibility

The majority of accessibility issues are already guaranteed by implementation. In the case of modifications or composition in HTML, please follow the recommendations below.

### Semantics

- Use role="toolbar" on a &lt;div> container, never on a &lt;nav> landmark — a toolbar groups contextual actions rather than site navigation.

- Set aria-orientation (horizontal or vertical) to match the visual layout of the actions.

- Inside a toolbar, give the layout list (&lt;ul>) and its items (&lt;li>) role="presentation" so assistive technologies do not announce the toolbar as both a list and a toolbar.

### Labels

- Name the toolbar with aria-label or aria-labelledby (e.g., aria-label="Document actions"). A descriptive label is required whenever more than one toolbar is present on the same page.

- Ensure every interactive control inside the toolbar has a clear accessible name — icon-only controls must provide aria-label.

### Keyboard Support

- Tab moves focus into and out of the toolbar as a single Tab stop and returns to the last focused action.

- **Arrow Left / Right** (horizontal) or **Arrow Up / Down** (vertical) move focus between actions and wrap around. Left and Right are swapped in right-to-left (RTL) layouts.

- **Home / End** move focus to the first and last enabled action.

- **Enter** activates links and buttons; **Space** activates buttons.

- If an item handles a key itself (event.preventDefault()), the toolbar leaves that key alone.

### Focus Management

- Toolbar uses a **roving tabindex**: the active action has tabindex="0" and the remaining toolbar actions have tabindex="-1".

- Disabled and hidden actions are automatically skipped during keyboard navigation.

- Overlays and secondary content inside an item (such as an open **DropdownPopover**, **Collapse**, or **Modal**) keep their own Tab order and keyboard navigation.

- Independent form controls (such as text fields, text areas, or selects) placed outside a NavigationItem stay their own Tab stops and keep their own arrow keys.

- Maintain clear, visible focus indicators for all interactive items.

### Contrast and Targets

- Ensure text, icons, borders, and focus indicators meet **WCAG AA** contrast requirements.

- Make interactive toolbar controls large enough for comfortable pointer and touch interaction.
