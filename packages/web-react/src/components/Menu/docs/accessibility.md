---
title: Menu
---

## Accessibility

The majority of accessibility issues are already guaranteed by implementation. In the case of modifications or composition in HTML, please follow the recommendations below.

### Semantics

- The trigger is a **button** with aria-haspopup="menu", aria-expanded="true/false", and aria-controls pointing at the menu.

- The menu is an element with role="menu" and aria-orientation="vertical". The popover around it is presentational (role="presentation"), so it is not announced as a dialog around the menu.

- Each action has role="menuitem", and it is a &lt;button> by default. Use menuitemradio or menuitemcheckbox for actions that are selected.

- Do not use a menu for site navigation. A menu item is not announced as a link, and Tab skips the whole menu.

### Labels

- Name the menu with aria-label or aria-labelledby (e.g., aria-label="Actions").

- Give an icon-only trigger an accessible name (e.g., visually hidden text “Show actions”).

### Keyboard Support

- **Enter**, **Space**, or **Arrow Down** on the trigger opens the menu and moves focus to the first action. **Arrow Up** opens it and moves focus to the last action.

- **Arrow Down / Up** move focus between actions and wrap around. Disabled actions are skipped.

- **Home / End** move focus to the first and last action.

- Typing a character moves focus to the next action whose label starts with it.

- **Enter** or **Space** activates the action, closes the menu, and returns focus to the trigger.

- **Esc** closes the menu and returns focus to the trigger.

- **Tab** and **Shift + Tab** close the menu and move focus on.

### Focus Management

- When the menu opens, focus moves to the first action (or the last one after **Arrow Up**).

- The menu uses a **roving tabindex**: the focused action has tabindex="0" and the others have tabindex="-1".

- When the menu closes by an action or **Esc**, focus returns to the trigger.

### Contrast and Targets

- Ensure text, icons, and focus indicators meet **WCAG AA** contrast requirements.

- Make actions large enough for comfortable pointer and touch interaction (~44 × 44 px).
