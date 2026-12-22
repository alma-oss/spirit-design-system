# Spirit Design Tokens Agent Instructions

## Package Folder

- `src/` is generated from Figma by the tokens exporter (`exporters/tokens`). Never edit it by hand.
  Token values come from the design side: do not change them, and never edit Figma.
  Change the generation only in `exporters/tokens`, and only when asked.

## Rules

- Renaming or removing a token is a breaking change. Follow the `spirit:breaking-change-checklist` skill.
- Before finishing, run `yarn workspace @alma-oss/spirit-design-tokens test` and `yarn workspace @alma-oss/spirit-design-tokens types`.
  Together they run lint and types.
