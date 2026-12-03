---
title: UNSTABLE_DisplayHeading
---

#### Component Status

Figma

\-

Status

Unstable

HTML

\-

React

Up to date

### **Design Usage**

**UNSTABLE\_DisplayHeading** renders display-scale headings for high-impact areas such as hero sections, landing page headlines, or prominent feature introductions. Unlike **Heading**, which covers standard content hierarchy across pages and sections, DisplayHeading is reserved for large visual statements.

It requires an explicit \`elementType\` so visual prominence stays decoupled from semantic document structure (\`h1\`–\`h6\` for semantic headings, \`p\` or \`div\` for decorative display text).

---

## Developer Notes

**UNSTABLE\_DisplayHeading** is an experimental component. Its API and visual tokens may change before stabilization.

---

### **When to Use**

- For **hero headlines** and top-level marketing or campaign titles.

- For **prominent section introductions** that need a larger scale than standard **Heading** sizes.

- When you need display-scale typography with built-in support for responsive alignment, color, italic style, and balanced line wrapping (\`isTextBalanced\`).

---

### **When Not to Use**

- For **standard page, card, modal, or form headings** – use [**Heading**](/components/heading).

- For **short labels above headings** – use **UNSTABLE\_EyebrowText** (or CardEyebrow inside a **Card**)

- For \*\***body copy, descriptions, or captions**\*\* – use [**Text**](/components/text) or [**Caption Text**](/components/caption-text).

- To emphasize inline text inside a paragraph – use standard semantic HTML (\`&lt;strong>\`, \`&lt;em>\`).

---

### **Best Practices**

There are general recommendations which doesn’t have to be tightly coupled to our implementation. If you find that some features are missing, please contact the Spirit team.

- Use **DisplayHeading sparingly** – typically once per hero or key landing section so visual hierarchy remains clear.

- Always choose \`**elementType**\` **based on document semantics**, not visual size (\`h1\` for the main page title, \`h2\`–\`h6\` for section headings, \`p\` or \`div\` for purely decorative display text).

- Keep display headlines **short and scannable** – long multi-line sentences lose impact at display scale.

- Enable \`isTextBalanced\` for multi-line display titles to avoid awkward single-word last lines

- Combine \`textWordBreak="long-words"\` with \`textHyphens="auto"\` when long words might overflow narrow mobile viewports.
