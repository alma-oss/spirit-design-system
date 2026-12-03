---
title: Visually Hidden
---

## Accessibility

The majority of accessibility issues are already guaranteed by implementation. In the case of modifications or composition in HTML, please follow the recommendations below.

### Semantics

- VisuallyHidden applies the .accessibility-hidden helper class, which visually clips the element (1px × 1px, position: absolute, overflow: hidden) instead of using display: none or visibility: hidden, keeping the content in the accessibility tree.

- Use a valid elementType for the surrounding markup — keep the default &lt;span> inside inline or interactive elements (&lt;button>, &lt;a>), and use block or heading elements (&lt;div>, &lt;h2>) only where block content is valid.

### Labels and Context

- Ensure the hidden text makes sense when read together with surrounding visible text (e.g., Read more &lt;VisuallyHidden>about Spirit Design System&lt;/VisuallyHidden>).

- Do not combine VisuallyHidden with aria-label on the same control unless intentional — aria-label overrides inner text, which would silence the hidden content or create conflicting labels.

- When pairing responsive visible text with VisuallyHidden, mark the visible-only text with aria-hidden="true" so screen readers do not announce the label twice.

### Focus and Interactivity

- Never place focusable elements (links, buttons, form controls) inside VisuallyHidden unless the element becomes visibly revealed on focus (as in Skip Link).

- Hidden text should describe an action or region, not act as an invisible interactive target.

### Screen Readers

- Avoid placing aria-hidden="true" on VisuallyHidden or any of its ancestors — doing so removes the content from assistive technologies completely.

- Test complex combinations (such as icon-only buttons or responsive labels) with a screen reader to verify that announcements are concise and free of duplication.
