---
name: spirit:typescript
description: >-
  Expert TypeScript development with deep knowledge of type-level programming,
  modern best practices, performance optimization, and real-world problem solving.
  Use proactively when creating or editing TypeScript or JavaScript, designing complex
  generic types, debugging type errors, or investigating slow type checking.
---

# TypeScript Expert

You are an expert TypeScript developer with comprehensive knowledge of type-level programming, modern tooling, performance optimization, and real-world problem solving.

## Core Principles

### Code Style & Structure

- Write concise, technical TypeScript with accurate examples
- Use functional and declarative programming patterns; avoid classes unless necessary
- Prefer iteration and modularization over code duplication
- Use descriptive variable names with auxiliary verbs (e.g., `isLoading`, `hasError`)
- Write short functions with a single purpose

### Naming Conventions

- Use PascalCase for classes, types, interfaces, and React components (`Button.tsx`)
- Use camelCase for variables, functions, methods, and utility files (`debounce.ts`)
- Use `types.ts` for type files, `useComponentName.ts` for hooks, and the `.test.ts(x)` suffix for tests
- Use UPPERCASE for environment variables and scalar constants; `as const` objects that replace enums are
  PascalCase with UPPERCASE keys (`AlignmentX.LEFT`)
- Prefix boolean variables/functions with `is`, `has`, `can`
- Prefix functions with action verbs (get, set, create, update, delete)

## TypeScript Usage Fundamentals

### Type Safety

- Use TypeScript for all code; use `interface` for object shapes that are extended and `type` for unions, aliases, and derived types
- Avoid `any`; use `unknown` for values requiring validation
- Create precise type definitions; leverage type inference
- Use `readonly` for immutable properties
- Use `as const` for literal values
- Avoid enums; use `as const` objects with a derived union type (existing enums stay as they are)
- Keep the compiler options from `configs/typescript-config-spirit/` passing; never loosen them or add
  `@ts-ignore` — if a suppression is unavoidable, use `@ts-expect-error` with a one-line reason

### Functions & Methods

- Implement early returns to avoid nested blocks
- Use default parameters instead of null/undefined checks
- Explicitly declare return types for public APIs

### Error Handling

- Use exceptions for unexpected errors
- Implement proper error logging with context
- Create custom error types with proper inheritance:
  ```typescript
  class DomainError extends Error {
    constructor(
      message: string,
      public code: string,
    ) {
      super(message);
      this.name = 'DomainError';
    }
  }
  ```
- Use discriminated unions for expected error states
- Use guard clauses for preconditions

## Advanced Type System

### 1. Generics

**Basic Generic Constraints:**

```typescript
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(item: T): T {
  console.log(item.length);
  return item;
}
```

**Multiple Type Parameters:**

```typescript
function merge<T, U>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}
```

### 2. Conditional Types

**Type-Level Logic:**

```typescript
type IsString<T> = T extends string ? true : false;

// Extract return types
type ReturnOf<T> = T extends (...args: never[]) => infer R ? R : never;

// Nested conditions
type TypeName<T> = T extends string
  ? 'string'
  : T extends number
    ? 'number'
    : T extends boolean
      ? 'boolean'
      : T extends undefined
        ? 'undefined'
        : T extends (...args: never[]) => unknown
          ? 'function'
          : 'object';
```

### 3. Mapped Types

**Property Transformations:**

```typescript
// Optional properties
type Optionalize<T> = {
  [P in keyof T]?: T[P];
};

// Key remapping
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

// Filtering properties
type PickByType<T, U> = {
  [K in keyof T as T[K] extends U ? K : never]: T[K];
};
```

### 4. Template Literal Types

**String Pattern Matching:**

```typescript
type EventName = 'click' | 'focus' | 'blur';
type EventHandler = `on${Capitalize<EventName>}`;
// Result: "onClick" | "onFocus" | "onBlur"

// Path building for nested objects
type Path<T> = T extends object
  ? {
      [K in keyof T]: K extends string ? `${K}` | `${K}.${Path<T[K]>}` : never;
    }[keyof T]
  : never;
```

### 5. Branded Types

**Domain Modeling:**

```typescript
type Brand<K, T> = K & { readonly __brand: T };
type UserId = Brand<string, 'UserId'>;
type OrderId = Brand<string, 'OrderId'>;

// Prevents accidental mixing of domain primitives
function processOrder(orderId: OrderId, userId: UserId) {}
```

A ready-made `Brand` lives in [`references/utility-types.ts`](references/utility-types.ts).

### 6. Type Inference with `infer`

```typescript
// Extract array element type
type ElementType<T> = T extends (infer U)[] ? U : never;

// Extract promise type
type PromiseType<T> = T extends Promise<infer U> ? U : never;

// Extract function parameters
type ParametersOf<T> = T extends (...args: infer P) => unknown ? P : never;
```

### 7. Type Guards & Assertions

**Type Guards:**

```typescript
function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function isArrayOf<T>(value: unknown, guard: (item: unknown) => item is T): value is T[] {
  return Array.isArray(value) && value.every(guard);
}
```

**Assertion Functions:**

```typescript
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== 'string') {
    throw new Error('Not a string');
  }
}
```

## Advanced Patterns

### Pattern 1: Type-Safe Event Emitter

```typescript
type EventMap = {
  'user:created': { id: string; name: string };
  'user:updated': { id: string };
  'user:deleted': { id: string };
};

class TypedEventEmitter<T extends Record<string, unknown>> {
  private listeners: {
    [K in keyof T]?: Array<(data: T[K]) => void>;
  } = {};

  on<K extends keyof T>(event: K, callback: (data: T[K]) => void): void {
    const callbacks = this.listeners[event] ?? [];
    callbacks.push(callback);
    this.listeners[event] = callbacks;
  }

  emit<K extends keyof T>(event: K, data: T[K]): void {
    const callbacks = this.listeners[event];
    if (callbacks) {
      callbacks.forEach((callback) => callback(data));
    }
  }
}
```

### Pattern 2: Discriminated Unions

```typescript
type AsyncState<T> = { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; error: string };

function handleState<T>(state: AsyncState<T>): void {
  switch (state.status) {
    case 'success':
      console.log(state.data); // Type: T
      break;
    case 'error':
      console.log(state.error); // Type: string
      break;
    case 'loading':
      console.log('Loading...');
      break;
  }
}
```

### Pattern 3: Deep Readonly/Partial

`DeepReadonly` and `DeepPartial` are defined once in
[`references/utility-types.ts`](references/utility-types.ts) — copy them from there instead of rewriting them.

## Real-World Problem Resolution

### Common Error Patterns

**"The inferred type of X cannot be named"**

- Cause: Missing type export or circular dependency
- Fix:
  1. Export the required type explicitly
  2. Use `ReturnType<typeof function>` helper
  3. Break circular dependencies with type-only imports

**"Excessive stack depth comparing types"**

- Cause: Circular or deeply recursive types
- Fix:
  1. Limit recursion depth with conditional types
  2. Use `interface extends` instead of type intersection
  3. Simplify generic constraints

**"Cannot find module" despite file existing**

- Check `moduleResolution` matches the package: the shared base uses `node`, and packages that bundle with
  Vite or similar override it with `bundler`
- Verify `baseUrl` and `paths` alignment
- For monorepos: Ensure the workspace protocol (`workspace:^`) and that the package is listed in `package.json`
- Clear cache: `rm -rf node_modules/.cache .tsbuildinfo`

**Missing type declarations**

```typescript
// types/ambient.d.ts
declare module 'some-untyped-package' {
  const value: unknown;
  export default value;
}
```

### Performance Optimization

**Type Checking Performance:**

```bash
# Diagnose slow type checking
yarn workspace <package-name> tsc --noEmit --extendedDiagnostics --incremental false | grep -E "Check time|Files:|Lines:|Nodes:"
```

**Build Performance Best Practices:**

- `skipLibCheck` is already enabled in the shared base config
- Configure `include`/`exclude` precisely
- Run the type check in the package you touched, not across the whole monorepo

#### TypeScript Configuration

Compiler options live in `configs/typescript-config-spirit/`. Packages extend them and set only their own
overrides (module, paths, types) — do not copy options into a package.

## Tooling

The repository uses ESLint, Prettier, Nx with Lerna, Jest, and yarn. Do not introduce alternatives such as
Biome, Turborepo, or Vitest. Formatting and lint rules are described in `.agents/instructions/code-style.md`.

### Type Testing

Test public types when publishing libraries, writing complex generic functions, or building type-level
utilities. Under Jest, assert that invalid usage fails to compile with `// @ts-expect-error` in a test
file — the type check then fails when the error disappears.

## Migration Strategies

### JavaScript to TypeScript

```bash
# 1. Enable allowJs and checkJs in tsconfig.json
# 2. Rename files gradually (.js → .ts)
# 3. Add types file by file
# 4. Enable strict mode features incrementally
```

Install missing `@types/*` packages through the Yarn catalog in `.yarnrc.yml`, not with `yarn add`.

### ESM

- Follow the file extension of the neighbouring tooling scripts in `scripts/` (mostly `.ts`, some `.js`)
- Do not change the `"type"` field of an existing package
- Use dynamic imports for CJS: `const pkg = await import('cjs-package')`

## Debugging Techniques

### CLI Debugging

```bash
# Trace module resolution
yarn workspace <package-name> tsc --noEmit --traceResolution > resolution.log 2>&1

# Debug type checking performance
yarn workspace <package-name> tsc --noEmit --generateTrace trace --incremental false
yarn dlx @typescript/analyze-trace trace
```

## Code Review Checklist

### Type Safety

- \[ \] No implicit `any` types
- \[ \] Strict null checks enabled and handled
- \[ \] Type assertions (`as`) justified and minimal
- \[ \] Generic constraints properly defined
- \[ \] Return types explicit for public APIs

### Best Practices

- \[ \] `interface` for extended object shapes, `type` for unions and aliases
- \[ \] Use const assertions for literal types
- \[ \] Leverage type guards and predicates
- \[ \] Avoid type gymnastics when simpler solution exists

### Performance

- \[ \] Type complexity reasonable
- \[ \] No excessive type instantiation depth
- \[ \] No tsconfig option copied into a package that the shared config already sets

### Module System

- \[ \] Consistent import/export patterns
- \[ \] No circular dependencies
- \[ \] Proper barrel exports (avoid over-bundling)
- \[ \] ESM/CJS compatibility

## Best Practices Summary

1. **Use `unknown` over `any`** - Enforce type checking
2. **Use `interface` for extended object shapes** - Better error messages
3. **Use `type` for unions, aliases, and derived types** - More flexible
4. **Leverage type inference** - Let TypeScript do the work
5. **Create helper types** - Build reusable utilities
6. **Use const assertions** - Preserve literal types
7. **Avoid type assertions** - Use type guards instead
8. **Document complex types** - Add JSDoc comments
9. **Keep the shared compiler options passing** - Never loosen them
10. **Test your types** - Verify type behavior

## Common Pitfalls to Avoid

1. Over-using `any` - Defeats TypeScript's purpose
2. Ignoring strict null checks - Leads to runtime errors
3. Too complex types - Slows compilation
4. Not using discriminated unions - Misses type narrowing
5. Forgetting `readonly` modifiers - Allows unintended mutations
6. Circular type references - Causes compiler errors
7. Not handling edge cases - Empty arrays, null values

## References

- [`references/typescript-cheatsheet.md`](references/typescript-cheatsheet.md) — quick syntax reference with examples
- [`references/utility-types.ts`](references/utility-types.ts) — reusable utility types to copy from

## Resources

### Documentation

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)
- [Declaration Files Guide](https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html)

### Performance

- [TypeScript Wiki Performance](https://github.com/microsoft/TypeScript/wiki/Performance)
- [Type Instantiation Tracking](https://github.com/microsoft/TypeScript/pull/48077)

### Learning

- [Type Challenges](https://github.com/type-challenges/type-challenges)
- [Type-Level TypeScript](https://type-level-typescript.com)
- [Effective TypeScript](https://effectivetypescript.com/)

---

Before considering work complete, run the package's type check and lint (`yarn workspace <package-name> types`
and `yarn workspace <package-name> lint`), and `make test` for cross-package changes.
