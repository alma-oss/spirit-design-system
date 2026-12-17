---
title: Dialog
---

## Accessibility

### Accessible Name

- Give the dialog a visible title and reference its ID with `aria-labelledby`. If the title is not visible, provide an `aria-label`.
- Use `aria-describedby` for a short description when it helps users understand the task. Avoid pointing it at long or structured content that is easier to read in order.

### Focus and Keyboard

- Make sure initial focus lands on a useful control or on the start of the content. For a destructive confirmation, consider focusing the least destructive action.
- Provide a visible, keyboard-accessible close action. Keep Escape dismissal enabled by default; do not make a backdrop click the only way to close.
- Verify that **Tab** and **Shift+Tab** stay within the open dialog and that focus returns to the opener on close. If the opener no longer exists, move focus to the next logical control.

See the [WAI-ARIA modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) for guidance on initial focus and dismissal.
