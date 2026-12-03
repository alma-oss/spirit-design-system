---
title: UNSTABLE_Table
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

**UNSTABLE\_Table** displays structured, two-dimensional data across rows and columns so users can scan, compare, and analyze values efficiently. It wraps a native HTML &lt;table> element with Spirit styling and optional visual modifiers (isStriped, isBordered, isCompact, isHoverable, and isResponsive).

---

## Developer Notes

UNSTABLE\_Table is an experimental component. Its API, features, and styling may change significantly before stabilization.

---

### **When to Use**

- To present **structured datasets** with consistent attributes across multiple records (e.g., directories, invoices, plan comparisons, logs).

- When users need to **compare values across rows and columns**.

- When semantic &lt;table>, &lt;thead>, &lt;tbody>, and &lt;th> markup improves scannability and assistive technology navigation.

---

### **When Not to Use**

- For **page layout or visual positioning** – use [**Grid**](/design/global-tokens/grid), [**Flex**](/components/flex), or [**Stack**](/components/stack).

- For **rich, heterogeneous content items** with media or complex layouts – use [**Card**](/components/card) or a list of **Item** components.

- For **simple key-value summaries** with only a few items – a description list (&lt;dl>) or **Stack** is often easier to read on mobile.

---

### **Best Practices**

There are general recommendations which doesn’t have to be tightly coupled to our implementation. If you find that some features are missing, please contact the Spirit team.

- Always include a clear **&lt;thead>** with concise column headers so users understand what each column represents.

- Use isStriped or isHoverable on wider tables to help the eye track across rows.

- Enable isResponsive (or wrap the table in a scrollable container like **ScrollView**) when columns might overflow small viewports.

- Use isCompact only for dense data views where vertical space is critical, without sacrificing legibility.

- Align numeric values consistently and keep cell content concise.
