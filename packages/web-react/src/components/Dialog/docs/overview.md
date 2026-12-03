---
title: Dialog
---

### Design Usage

**Dialog** is a React wrapper around the native HTML `<dialog>` element. It opens modally, making the rest of the page inert until it closes. It provides the behavior for [Modal](/components/modal) and [Drawer](/components/drawer) without prescribing how the content is laid out.

### When to Use

- To build a custom modal interaction when **Modal** or **Drawer** does not fit the layout.
- When users need to complete or dismiss a focused task before returning to the page.

### When Not to Use

- For a standard centered confirmation or form, use **Modal**.
- For a panel that slides in from the edge of the screen, use **Drawer**.
- For information that does not require users to stop what they are doing, keep it inline or use a [Toast](/components/toast) for brief feedback.

### Usage

Control visibility with `isOpen` and set it to `false` in `onClose` to handle dismissal. Pass exactly one child element that accepts a ref, such as a `div`, so Dialog can distinguish content clicks from backdrop clicks. Provide a visible close action inside that child.
