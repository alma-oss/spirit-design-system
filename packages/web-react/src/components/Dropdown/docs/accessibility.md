---
title: Dropdown
---

## Accessibility

The majority of accessibility issues are already guaranteed by implementation. In the case of modifications or composition in HTML, please follow the recommendations below.

### **Trigger**

- Use a **button** as the trigger with aria-haspopup="dialog" and aria-expanded="true/false".

- The trigger should clearly describe the purpose (e.g., “More options”).

### **Container**

- The popover is a non-modal dialog (`role="dialog"`) and needs an accessible name via `aria-label` or `aria-labelledby`.

- Do not set `role="menu"` on the popover. The Dropdown does not implement the menu keyboard contract (roving focus, Home/End, typeahead). For a list of actions, use the [Menu](/components/menu) component instead.

- If the Dropdown contains non-menu content (like filters or inputs), use semantic roles for those elements instead.

### **Keyboard Support**

- **Tab** moves focus to the trigger.

- **Enter/Space** opens the Dropdown.

- **Esc** closes the Dropdown and returns focus to the trigger.

### **Focus Management**

- When opened, focus should move into the Dropdown (to the first item).

- When closed, focus should return to the trigger.

### **Dismissal**

- Dropdown must close when the user clicks outside, presses Esc, or selects an item.

### **Contrast and Touch**

- Ensure items meet **WCAG AA** contrast.

- Maintain comfortable tap areas (~44 × 44 px).
