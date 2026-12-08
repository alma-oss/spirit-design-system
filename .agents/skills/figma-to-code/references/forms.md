# Forms

Conversion heuristics for screens that contain fields and submit/cancel actions. Confirm field APIs
from the installed types. For accessibility rules, use `/spirit:accessibility` when installed;
otherwise look up these topics in its canonical files on GitHub `main`:
[Form Labels][a11y-patterns-form-labels] (including personal-data `autoComplete`),
[Conditional `aria-controls`][a11y-patterns-aria-controls] for checkbox-revealed fields, and
[Forms][a11y-checklist-forms] (including password `autocomplete`).

## Native Form Wrapper

Use a native `<form>` as the outermost wrapper, covering **both** the field area and the action
buttons. Name it with `aria-labelledby` pointing at the nearest heading — a named `<form>` becomes a
`form` landmark.

Do not put `type="submit"` outside the form. `Box elementType="form"` around fields only is wrong:
Enter will not activate the submit button.

```tsx
<Heading id="form-heading" elementType="h1">
  Personal details
</Heading>
<form aria-labelledby="form-heading" method="post">
  <Box>{/* fields */}</Box>
  <ActionGroup>
    <Button type="submit">Save</Button>
    <Button color="secondary">Cancel</Button>
  </ActionGroup>
</form>
```

## `ActionGroup` — DOM-First Submit

Use `ActionGroup` (not `Flex`) for submit/cancel pairs. Put the **submit button first in DOM**.
`horizontal-reversed` places it visually right while it receives keyboard/Enter priority. Align the
reversed cluster to the right on tablet+ (ActionGroup README).

```tsx
<ActionGroup
  direction={{ mobile: 'vertical', tablet: 'horizontal-reversed' }}
  alignmentX={{ mobile: 'stretch', tablet: 'right' }}
>
  <Button type="submit">Save</Button>
  <Button color="secondary">Cancel</Button>
</ActionGroup>
```

[a11y-checklist-forms]: https://github.com/alma-oss/spirit-design-system/blob/main/.agents/skills/accessibility/references/accessibility-checklist.md#forms
[a11y-patterns-aria-controls]: https://github.com/alma-oss/spirit-design-system/blob/main/.agents/skills/accessibility/references/accessibility-patterns.md#conditional-aria-controls--disclosure-pattern-412
[a11y-patterns-form-labels]: https://github.com/alma-oss/spirit-design-system/blob/main/.agents/skills/accessibility/references/accessibility-patterns.md#form-labels-332
