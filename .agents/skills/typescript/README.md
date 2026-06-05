# TypeScript Skill

Expert TypeScript guidance for the Spirit monorepo — repository conventions, type-system patterns, error
resolution, performance tips, and migration strategies.

## Usage

Invoked automatically when creating or editing TypeScript or JavaScript, working with complex types, or
debugging type errors and build performance.

Or explicitly:

```text
/spirit:typescript
```

## What It Does

1. Loads the core principles: code style, type safety, functions, and error handling.
2. Provides advanced type-system patterns (generics, conditional, mapped and template literal types,
   branded types, type guards) and real-world problem resolution.
3. Offers a code review checklist, debugging commands, and a migration guide.
4. Points to the [cheatsheet](references/typescript-cheatsheet.md) for quick syntax lookups and to the
   [utility types](references/utility-types.ts) for ready-made helpers such as `Brand`, `DeepPartial`, and
   `assertNever`. Both are read on demand, not loaded up front.

## What It Does Not Do

- **Does not run the type checker or linters** — use `yarn types` and `yarn lint` in the touched package.
- **Does not change configuration** — the shared TypeScript config lives in
  `configs/typescript-config-spirit/`.

## Reference Files

| File                                                            | Contents                                                |
| --------------------------------------------------------------- | ------------------------------------------------------- |
| [typescript-cheatsheet.md](references/typescript-cheatsheet.md) | Quick reference: generics, guards, mapped types, unions |
| [utility-types.ts](references/utility-types.ts)                 | Reusable utility types to copy from (not a package)     |
