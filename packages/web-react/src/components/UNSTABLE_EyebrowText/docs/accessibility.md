---
title: UNSTABLE_EyebrowText
---

## Accessibility

The majority of accessibility issues are already guaranteed by implementation. In the case of modifications or composition in HTML, please follow the recommendations below

### **Semantics**

- Keep the default &lt;p> element for standalone eyebrow labels so screen readers do not treat them as extra heading levels in the document outline.

- Use elementType="span" when placing the eyebrow inside phrasing content (such as a link or inline container).

- Only render a heading tag (h2–h6) if the eyebrow itself is structurally a heading in the page outline.

### **Reading Order**

- Place UNSTABLE\_EyebrowText directly above its related heading in DOM order so screen reader users hear the category or context immediately before the title.

### **Contrast and Readability**

- Ensure eyebrow text meets \*\***WCAG AA**\*\* contrast requirements against its background, particularly when using muted or secondary textColor tokens.

- Keep labels brief and avoid long uppercase or tracked strings that reduce readability.
