---
title: UNSTABLE_DisplayHeading
---

## Accessibility

The majority of accessibility issues are already guaranteed by implementation. In the case of modifications or composition in HTML, please follow the recommendations below.

### Semantics

- Always set **elementType** according to the document outline: use \`h1\`–\`h6\` when the text introduces a page or section, and \`p\` or \`div\` when it is purely decorative display text.

- **isItalic** changes visual presentation only and does not add semantic emphasis (**&lt;em>**).

### **Hierarchy**

- Keep **one &lt;h1> per page**\*\* and follow a logical heading sequence without skipping levels arbitrarily.

- Never pick a heading tag just to achieve a visual size — use the \`**size**\` prop (\`**small**\`, \`**medium**\`, \`**large**\`) instead.

### **Contrast and Readability**

- Ensure display text meets **WCAG AA** contrast against its background, especially when using custom **textColor** values or placing text over gradients and images.

- Verify that large display headlines wrap cleanly on small viewports without overflowing or clipping (use **textHyphens** and **textWordBreak** where needed).
