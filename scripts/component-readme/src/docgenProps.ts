import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { withCustomConfig } from 'react-docgen-typescript';
import { ReadmeError } from './errors.js';
import { type ApiProp } from './types.js';
import { type TypeLink } from './typeLinks.js';
import { readCompilerOptions, resolvePropTypes } from './typeResolver.js';

export const WEB_REACT_TSCONFIG = 'packages/web-react/tsconfig.json';
export const WEB_REACT_TYPES = 'packages/web-react/src/types';

const GLOBAL_TYPES = new Set(['Omit', 'Pick', 'Partial', 'Required', 'Record', 'Exclude', 'Extract', 'NonNullable']);

/** The capitalized names of a type expression, which are imported from the web-react types. */
export const importedTypeNames = (type: string): string[] => [
  ...new Set((type.match(/\b[A-Z][A-Za-z0-9_]*\b/g) ?? []).filter((name) => !GLOBAL_TYPES.has(name))),
];

/**
 * Props of a type, with their JSDoc.
 *
 * Spirit components are polymorphic and cast to `PolymorphicComponent`, which react-docgen-typescript does not read.
 * So the props are read from a tiny stand-in component that takes the type as its props.
 *
 * @param repoRoot Absolute path of the repository
 * @param type Props type, for example `SpiritButtonProps<'button', void, void>`
 * @param typeLinks Links by the name of the type they document
 */
export const readApiProps = (repoRoot: string, type: string, typeLinks: Map<string, TypeLink>): ApiProp[] => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'component-readme-'));

  try {
    const file = path.join(directory, 'ApiProps.tsx');
    const imports = importedTypeNames(type).join(', ');

    writeFileSync(
      file,
      `import type { ${imports} } from '${path.join(repoRoot, WEB_REACT_TYPES)}';\n\n` +
        `const ApiProps = (props: ${type}) => null;\n\nexport default ApiProps;\n`,
    );

    const tsconfig = path.join(repoRoot, WEB_REACT_TSCONFIG);
    const resolved = resolvePropTypes(file, readCompilerOptions(tsconfig), typeLinks);
    const parser = withCustomConfig(tsconfig, {
      savePropValueAsString: true,
      shouldRemoveUndefinedFromOptional: true,
      shouldIncludePropTagMap: true,
    });
    const [component] = parser.parse(file);

    if (!component) {
      throw new ReadmeError(`no props found for the type "${type}".`);
    }

    return Object.values(component.props).map((prop): ApiProp => ({
      name: prop.name,
      type: prop.type.name,
      required: prop.required,
      description: prop.description,
      defaultValue: (prop.tags as Record<string, string | undefined> | undefined)?.default,
      declaredIn: prop.parent?.fileName,
      resolvedType: resolved.get(prop.name),
    }));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
};
