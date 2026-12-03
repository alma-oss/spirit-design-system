---
title: UNSTABLE_Tile
---

## Accessibility

The majority of accessibility issues are already guaranteed by implementation. In the case of modifications or composition in HTML, please follow the recommendations below.

### **Semantics**

- UNSTABLE\_Tile renders a neutral &lt;div> by default because a visual surface is not sectioning content on its own.

- Use elementType="section" only when the tile represents a meaningful region with its own heading that users might jump to (for example, one step of a multi-step form).

### **Labels and Landmarks**

- A &lt;section> only exposes the region landmark role when it has an accessible name. Always pair elementType="section" with aria-labelledby (pointing to the tile's heading) or aria-label.

- Avoid turning every decorative tile into a named landmark — too many regions make landmark navigation noisy for screen reader users.

### **Contrast and Focus**

- Ensure borders, shadows, and nested content meet **WCAG AA** contrast requirements, including when backgroundColor is set to secondary or tertiary.

- Keep the tile itself non-focusable unless it is explicitly interactive; focus rings on nested controls must remain clearly visible and unclipped./

### **Responsiveness**

- Use responsive padding tokens where appropriate and allow tiles to grow naturally with their content so text or form controls are never clipped at higher zoom levels.
