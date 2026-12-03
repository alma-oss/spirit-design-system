---
title: Visually Hidden
---

#### Component Status

Figma

\-

Status

Stable

HTML

\-

React

Up to date

Used in: [CharacterCounter](/components/character-counter), [CloseButton](/components/close-button), ContextualHelp, [FieldGroup](/components/field-group), [File](/components/file), [Pagination](/components/pagination), [SegmentedControl](/components/segmented-control), [SplitButton](/components/split-button), [UNSTABLE\_Combobox](/components/unstable-combobox), [UNSTABLE\_Picker](/components/unstable-picker)

### **Design Usage**

**VisuallyHidden** renders content that is hidden from sighted users on screen, yet remains available in the accessibility tree for **screen readers** and other assistive technologies. It is a utility component used to provide accessible labels, supplemental context, or structural headings without altering the visual layout.

---

### **When to Use**

Use VisuallyHidden when:

- To provide an **accessible label for icon-only controls** (e.g., a symmetrical **Button** or **ButtonLink** with only an icon).

- To add **extra context to generic link or button text** (e.g., “Read more” followed by hidden context about the target item).

- To include **semantic headings or section titles** needed for screen reader navigation when the visual design omits them.

- Together with responsive hiding (e.g., **Hidden** with aria-hidden="true") when visible text disappears at smaller breakpoints, so the accessible name remains available.

---

### **When Not to Use**

Do not use VisuallyHidden:

- To hide content from **everyone**, including screen readers – use **Hidden** or standard conditional rendering instead.

- To wrap **interactive elements** (links, buttons, inputs) that stay invisible when focused – for keyboard skip navigation, use [Skip Link](/components/skip-link), which becomes visible on focus.

- To hide **essential information** that sighted users also need to understand or complete a task.

- When a simple aria-label or visible label is clearer and does not require nested markup.

---

### **Best Practices**

There are general recommendations which doesn’t have to be tightly coupled to our implementation. If you find that some features are missing, please contact the Spirit team.

- Keep hidden text **concise, natural, and localized** – screen reader users hear it just like visible copy.

- Choose the appropriate elementType (defaults to span) so the rendered HTML remains valid (e.g., span inside buttons or links, div or a heading tag for block-level landmarks).

- Do not hide **focusable controls** inside VisuallyHidden — keyboard users would tab onto an element they cannot see.

- Avoid duplicating text that is already announced by an aria-label or visible label, so screen readers do not repeat the same phrase twice.
