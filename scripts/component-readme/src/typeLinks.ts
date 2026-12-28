import { readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { ReadmeError } from './errors.js';

export const TYPE_LINKS_FILE = 'docs/components/type-links.yaml';

/** A link to the documentation of a type, in the reference style of the READMEs: `[text][label]`. */
export interface TypeLink {
  text: string;
  label: string;
  url: string;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';

export const renderTypeLink = ({ text, label }: TypeLink): string => `[${text}][${label}]`;

/**
 * Reads the map from TypeScript type names to links.
 *
 * @param yamlText Content of `docs/components/type-links.yaml`
 * @returns The link by the name of each type it documents
 */
export const parseTypeLinks = (yamlText: string): Map<string, TypeLink> => {
  const entries: unknown = parse(yamlText) ?? [];
  const links = new Map<string, TypeLink>();

  if (!Array.isArray(entries)) {
    throw new ReadmeError(`${TYPE_LINKS_FILE}: expected a list of links.`);
  }

  entries.forEach((entry, index) => {
    const where = `${TYPE_LINKS_FILE}, entry ${index + 1}`;

    if (
      !isRecord(entry) ||
      !Array.isArray(entry.types) ||
      entry.types.length === 0 ||
      !entry.types.every(isText) ||
      !isText(entry.text) ||
      !isText(entry.label) ||
      !isText(entry.url)
    ) {
      throw new ReadmeError(`${where}: needs "types" (a list of type names), "text", "label", and "url".`);
    }

    const link: TypeLink = { text: entry.text, label: entry.label, url: entry.url };

    (entry.types as string[]).forEach((type) => {
      if (links.has(type)) {
        throw new ReadmeError(`${where}: the type "${type}" is listed more than once.`);
      }

      links.set(type, link);
    });
  });

  return links;
};

export const loadTypeLinks = (repoRoot: string): Map<string, TypeLink> =>
  parseTypeLinks(readFileSync(path.join(repoRoot, TYPE_LINKS_FILE), 'utf8'));
