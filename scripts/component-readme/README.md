# Component README

Builds the `README.md` files of components from Markdown sections. A component spec lists the parts of each README, see [Component README][docs-components] for the spec format, the sections, and the rules.

## Usage (from Repository Root)

```sh
# Write the READMEs of all components that have a `spirit.readme` extension
yarn readme:build

# Write the READMEs of one component
yarn readme:build button

# Fail when a README differs from the build (part of `yarn workspace @alma-oss/spirit-component-readme test`, and run in CI)
yarn readme:check
```

The command prints `written` for a README that changed and `unchanged` for one that is up to date.

## How It Works

1. `readmeSpec.ts` reads `$extensions.spirit.readme` of every `docs/components/<id>/component.dsds.yaml` and checks the parts.
2. `renderReadme.ts` joins the parts in the order of the spec and merges the link definitions of all sections.
3. `docgenProps.ts` reads the props of a React component with react-docgen-typescript. `typeResolver.ts` follows the TypeScript types of the props and links the types listed in `docs/components/type-links.yaml` (`typeLinks.ts`). `apiTable.ts` renders the props as a table.
4. `formatMarkdown.ts` formats the result with the Prettier config of the repository, so the file is the same as after `make format-fix`.
5. `build.ts` compares the result with the file on disk. `build` writes it, `check` fails when it is different.

## Implementation Notes

- Spirit components are polymorphic and cast to `PolymorphicComponent`, which react-docgen-typescript does not read. So the props are read from a small stand-in component, written to a temporary directory, that takes the type of the `api` part as its props.
- A type cell is the `typeLinks` override of the spec, else the resolved type (links and string literals), else the type as docgen prints it. The resolver reads the type that is written in the props interface, so aliases such as `ButtonSize<S>` are followed and a type parameter is ignored.
- react-docgen-typescript reads the JSDoc, the `@default` tags, and the optional markers of the props. It was picked for the POC over a reader written on the TypeScript compiler API. The cost is a second TypeScript program per `api` part, next to the one in `typeResolver.ts`: about a second per table, so a README with seven tables, such as Card, takes several seconds. If the build gets slow, both can move to one `ts.createProgram` that reads the JSDoc with `checker.getDocumentationComment`, and the dependency can go.
- Props that come from `@types/react` are dropped from the table. A prop without `@default` has no default, except `elementType`, which gets the one element it is typed with.
- Prettier does not load in Jest, so unit tests replace `formatMarkdown`. `yarn readme:check` runs the real formatter on the repository.

[docs-components]: ../../docs/components/README.md#component-readme
