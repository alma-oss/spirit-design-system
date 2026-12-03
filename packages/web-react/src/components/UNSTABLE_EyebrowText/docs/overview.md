---
title: UNSTABLE_EyebrowText
---

#### Component Status

Figma

\-

Status

Unstable

HTML

Up to date

React

Up to date

### **Design Usage**

**UNSTABLE\_EyebrowText** renders a short, distinct label placed above a heading to introduce a category, section topic, or contextual cue. Use it when the eyebrow label stands on its own outside a **Card** (inside a Card, use **CardEyebrow** instead).

By default, it renders as a &lt;p> element so it does not distort the document heading outline, and can be switched via elementType when needed.

---

## Developer Notes

UNSTABLE\_EyebrowText is an experimental component. Its API and styling may change before stabilization.

---

### **When to Use**

- To display a **short category, topic, or section label** directly above a **Heading** or **UNSTABLE\_DisplayHeading**.

- To give users quick visual context for a hero section, feature block, or content group without adding another heading level.

- When you need a standalone eyebrow outside of a **Card**.

---

### **When Not to Use**

- Inside a **Card** header – use **CardEyebrow** within [**Card**](/components/card)

- For **status indicators, counts, or interactive filters** – use [**Tag**](/components/tag) or [**Pill**](/components/pill).

- For **main titles or section headings** – use [**Heading**](/components/heading) or [**UNSTABLE\_DisplayHeading**](/components/unstable-display-heading).

---

### **Best Practices**

There are general recommendations which doesn’t have to be tightly coupled to our implementation. If you find that some features are missing, please contact the Spirit team.

- Keep eyebrow text **short and concise** (typically 1–3 words) so it supports the heading rather than competing with it.

- Keep the default \*\***elementType="p"**\*\* in most layouts; use span in phrasing contexts (e.g., inside links) and a heading element only when it genuinely belongs in the document outline.

- Pair eyebrow text with a clear \*\***Heading**\*\* directly beneath it to establish visual and semantic hierarchy.

- Use isTextBalanced if an eyebrow label can wrap onto two lines on narrow screens.
