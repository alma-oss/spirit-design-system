import { type ResolvedType } from './typeResolver.js';

export interface ApiPartOptions {
  /**
   * TypeScript type of the props to document, written like the props of a component, for example
   * `SpiritButtonProps<'button', void, void>`. Every capitalized name in it is imported from the web-react types.
   */
  type: string;
  /**
   * Replaces the type cell of a row, for a prop that the types do not describe well enough. A key is a prop name or
   * the exact type text, a value is Markdown. The link definitions it uses must be in a section of the README.
   */
  typeLinks?: Record<string, string>;
  /** Text of the heading above the table. Defaults to `API`. */
  title?: string;
  /**
   * Level of the heading, 2 for `##`. Use 3 or more when the table belongs to the section of a subcomponent.
   * Defaults to 2.
   */
  level?: number;
  /** Props that are left out on top of the style and context props, which the shared footer describes. */
  exclude?: string[];
}

/**
 * A part of a README. The `# Name` heading with the description of the spec always comes first, and the shared
 * `api-footer` section follows the last `api` part, so a spec lists neither of them.
 */
export type ReadmePart =
  /** A Markdown file under `docs/components/<id>/sections/`, for example `web/basic-usage`. */
  | { kind: 'section'; id: string }
  /** A Markdown file under `docs/sections/`, shared by all components. */
  | { kind: 'global'; id: string }
  /** The props table of a React component, generated from its TypeScript types. */
  | { kind: 'api'; options: ApiPartOptions };

export interface ReadmeTarget {
  /** Component id (URL slug), for example `button`. */
  component: string;
  /** README name in the spec, for example `web` or `web-react`. */
  readme: string;
  name: string;
  description: string;
  /** Absolute path of the README file that is built. */
  output: string;
  parts: ReadmePart[];
}

export interface ApiProp {
  name: string;
  type: string;
  required: boolean;
  description: string;
  /** Default value as written in the `@default` JSDoc tag. */
  defaultValue?: string;
  /** Absolute path of the file that declares the prop. */
  declaredIn?: string;
  /** The type written with links and literal values, when the types of the prop allow it. */
  resolvedType?: ResolvedType;
}
