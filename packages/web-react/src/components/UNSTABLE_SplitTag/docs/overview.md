---
title: UNSTABLE_SplitTag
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

**UNSTABLE_SplitTag** visually joins multiple related **Tag** segments into one compact control — for example, a location filter paired with a selectable distance radius dropdown and a remove action ("Prague" | "+5 km ▾" | "×").

Wrapper-level color, size, isSubtle, and isDisabled props are passed down as context defaults to nested **Tag** elements. Nested **Item** and **ControlButton** elements inherit size and isDisabled defaults, with ControlButton sizes mapped to the SplitTag size.

---

## Developer Notes

UNSTABLE\_SplitTag is an experimental component. Its API and composition patterns may evolve before stabilization.

---

### **When to Use**

- To represent a **multi-part filter or token** where segments belong to one logical value (e.g., location + radius + remove button).

- When one segment of a tag needs an inline **Dropdown** selector or a dedicated **remove action** without detaching visually from the main label.

- Inside search or filter bars (such as **UNSTABLE\_Combobox**) where compact, scannable multi-segment chips save space.

---

### **When Not to Use**

- For a **single static or removable label** – use [**Tag**](/components/tag).

- For **primary or secondary action buttons with a menu** – use [**Split Button**](/components/split-button).

- For **mutually exclusive view switchers** – use [**Segmented Control**](/components/segmented-control).

- For **counts or non-interactive status indicators** – use [**Pill**](/components/pill).

---

### **Best Practices**

There are general recommendations which doesn’t have to be tightly coupled to our implementation. If you find that some features are missing, please contact the Spirit team.

- Keep all nested **Tags** at the **uniform wrapper size** – do not mix different Tag sizes inside one SplitTag.

- Match nested visual **ControlButton** sizes to the SplitTag size (xsmall for xsmall/small/medium tags, small for large/xlarge tags).

- When combining with a **Dropdown**, use DropdownTrigger with elementType=\{Tag\} and keep the inner ControlButton presentational (elementType="span" and aria-hidden="true") so interactive controls are never nested.

- Add role="group" and a clear aria-label when the segments form a single logical filter or control.

- Limit a SplitTag to **2–3 segments** so it stays compact and easy to scan.
