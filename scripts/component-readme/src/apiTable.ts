import { type ApiPartOptions, type ApiProp } from './types.js';
import { type TypeLink } from './typeLinks.js';

/** Style props (`StyleProps`) and context props (`ContextProps`): the shared README footer describes them. */
const SHARED_PROPS = new Set(['UNSAFE_className', 'UNSAFE_style', 'theme', 'hideOn', 'hideFrom', 'propsContext']);
const MARGIN_PROPS = /^margin(Top|Right|Bottom|Left|X|Y)?$/;

const isSharedProp = (name: string): boolean => SHARED_PROPS.has(name) || MARGIN_PROPS.test(name);

const escapeCell = (text: string): string => text.replace(/\|/g, '\\|');

/** Props that belong in the table: no HTML attributes from `@types/react`, no style or context props. */
export const filterApiProps = (props: ApiProp[], exclude: string[] = []): ApiProp[] =>
  props.filter(
    ({ name, declaredIn }) => !declaredIn?.includes('/node_modules/') && !isSharedProp(name) && !exclude.includes(name),
  );

const unquote = (value: string): string => value.replace(/^(['"`])(.*)\1$/, '$2');

/** A single string literal type, for example `"button"`, without the quotes. */
const singleLiteral = (type: string): string | null => {
  const match = /^"([^"]+)"$/.exec(type.trim());

  return match?.[1] ?? null;
};

const renderDefault = ({ name, type, defaultValue }: ApiProp): string => {
  // The polymorphic `elementType` is typed with the default element of the component.
  const value = defaultValue === undefined && name === 'elementType' ? singleLiteral(type) : defaultValue;

  return value === undefined || value === null ? '—' : `\`${unquote(value.trim())}\``;
};

/** Removes the parentheses that wrap the whole type, for example around a function type in a union. */
const stripOuterParentheses = (type: string): string => {
  if (!type.startsWith('(') || !type.endsWith(')')) {
    return type;
  }

  let depth = 0;

  for (let index = 0; index < type.length - 1; index += 1) {
    depth += type[index] === '(' ? 1 : type[index] === ')' ? -1 : 0;

    if (depth === 0) {
      return type;
    }
  }

  return type.slice(1, -1);
};

/** A code span for a type. A type with backticks, such as a template literal type, needs a longer fence. */
const codeSpan = (text: string): string => (text.includes('`') ? `\`\` ${text} \`\`` : `\`${text}\``);

/** The `elementType` of a polymorphic component is written as the type, not as the default element it is bound to. */
const ELEMENT_TYPE_PROP = 'elementType';

const renderType = (prop: ApiProp, typeLinks: Record<string, string>): string =>
  typeLinks[prop.name] ??
  typeLinks[prop.type] ??
  (prop.name === ELEMENT_TYPE_PROP ? codeSpan('ElementType') : undefined) ??
  prop.resolvedType?.markdown ??
  codeSpan(escapeCell(stripOuterParentheses(prop.type)));

/** Links of the types that the table shows, whose definitions the README needs. */
const usedLinks = (props: ApiProp[], typeLinks: Record<string, string>): TypeLink[] => {
  const links = props
    .filter(({ name, type }) => typeLinks[name] === undefined && typeLinks[type] === undefined)
    .flatMap(({ resolvedType }) => resolvedType?.links ?? []);

  return [...new Map(links.map((link) => [link.label + link.text, link])).values()];
};

export interface ApiTable {
  table: string;
  /** Links used in the type cells. */
  links: TypeLink[];
}

/** The props table: one row per prop, sorted by name. */
export const renderApiTable = (
  props: ApiProp[],
  { typeLinks = {}, exclude }: Omit<ApiPartOptions, 'type'>,
): ApiTable => {
  const shown = filterApiProps(props, exclude).sort((a, b) => a.name.localeCompare(b.name, 'en'));
  const rows = shown.map((prop) => {
    const cells = [
      `\`${prop.name}\``,
      renderType(prop, typeLinks),
      renderDefault(prop),
      prop.required ? '✓' : '✕',
      escapeCell(prop.description.replace(/\s+/g, ' ').trim()) || '—',
    ];

    return `| ${cells.join(' | ')} |`;
  });

  return {
    table: ['| Name | Type | Default | Required | Description |', '| --- | --- | --- | --- | --- |', ...rows].join(
      '\n',
    ),
    links: usedLinks(shown, typeLinks),
  };
};
