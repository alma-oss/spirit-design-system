import { ReadmeError } from './errors.js';
import { mergeDefinitions, referencedLabels, splitDefinitions } from './links.js';
import { type ApiPartOptions, type ReadmeTarget } from './types.js';

export interface ReadmeSources {
  /** Markdown of `docs/components/<id>/sections/<id>.md`, `undefined` when the file does not exist. */
  readSection: (component: string, id: string) => string | undefined;
  /** Markdown of `docs/sections/<id>.md`, `undefined` when the file does not exist. */
  readGlobal: (id: string) => string | undefined;
  /** The props table for an `api` part, with the definitions of the links in it. */
  renderApi: (options: ApiPartOptions) => Promise<{ table: string; definitions: Map<string, string> }>;
}

/** The global section that describes what every component accepts on top of its API table. */
export const API_FOOTER_SECTION = 'api-footer';

const label = ({ component, readme }: ReadmeTarget): string => `component "${component}", README "${readme}"`;

/**
 * Builds the Markdown of one README: the name and the description of the spec, the parts in the order of the
 * spec with the `api-footer` section after the last `api` part, then the link definitions of all sections,
 * merged and sorted. The result is not formatted yet.
 */
export const renderReadme = async (target: ReadmeTarget, sources: ReadmeSources): Promise<string> => {
  const bodies: string[] = [];
  const definitions: Parameters<typeof mergeDefinitions>[0] = [];

  const addMarkdown = (origin: string, markdown: string | undefined, missing: string) => {
    if (markdown === undefined) {
      throw new ReadmeError(`${label(target)}: ${missing}`);
    }

    const section = splitDefinitions(markdown);

    bodies.push(section.body.trim());
    definitions.push({ origin, definitions: section.definitions });
  };

  const addGlobal = (id: string) =>
    addMarkdown(
      `global section ${id}`,
      sources.readGlobal(id),
      `global section "${id}" does not exist in docs/sections.`,
    );

  bodies.push(`# ${target.name}${target.description ? `\n\n${target.description}` : ''}`);

  const lastApi = target.parts.findLastIndex(({ kind }) => kind === 'api');

  for (const [index, part] of target.parts.entries()) {
    switch (part.kind) {
      case 'section':
        addMarkdown(
          `section ${part.id}`,
          sources.readSection(target.component, part.id),
          `section "${part.id}" does not exist in docs/components/${target.component}/sections.`,
        );
        break;
      case 'global':
        addGlobal(part.id);
        break;
      case 'api':
        {
          // eslint-disable-next-line no-await-in-loop
          const api = await sources.renderApi(part.options);

          const { title = 'API', level = 2 } = part.options;

          bodies.push(`${'#'.repeat(level)} ${title}\n\n${api.table.trim()}`);
          definitions.push({ origin: 'the API table', definitions: api.definitions });

          if (index === lastApi) {
            addGlobal(API_FOOTER_SECTION);
          }
        }
        break;
      default:
        break;
    }
  }

  const merged = mergeDefinitions(definitions);
  const body = bodies.join('\n\n');
  const missing = referencedLabels(body).filter((name) => !merged.has(name));

  if (missing.length > 0) {
    throw new ReadmeError(
      `${label(target)}: no link definition for ${missing.map((name) => `[${name}]`).join(', ')}. ` +
        'Add it to a section that uses it.',
    );
  }

  const links = [...merged.entries()].map(([name, url]) => `[${name}]: ${url}`).join('\n');

  return `${body}\n${links ? `\n${links}\n` : ''}`;
};
