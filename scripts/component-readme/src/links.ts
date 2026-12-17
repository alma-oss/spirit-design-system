import { ReadmeError } from './errors.js';

const DEFINITION = /^\[([^\]]+)\]:\s+(\S.*)$/;
const FENCE = /^(`{3,}|~{3,})/;

export interface SplitSection {
  /** Markdown without the link definitions at the end. */
  body: string;
  /** Link definitions by label, as written (`[label]: url`). */
  definitions: Map<string, string>;
}

/** Splits the reference-style link definitions off the end of a section. */
export const splitDefinitions = (markdown: string): SplitSection => {
  const lines = markdown.replace(/\s+$/, '').split('\n');
  const definitions = new Map<string, string>();
  let end = lines.length;

  while (end > 0 && (DEFINITION.test(lines[end - 1] ?? '') || (lines[end - 1] ?? '').trim() === '')) {
    end -= 1;
  }

  lines.slice(end).forEach((line) => {
    const match = DEFINITION.exec(line);

    if (match?.[1] && match[2]) {
      definitions.set(match[1], match[2].trim());
    }
  });

  return { body: lines.slice(0, end).join('\n'), definitions };
};

/**
 * Merges link definitions of all sections, sorted by label. Two different URLs for one label are an error,
 * because one README can only define a label once.
 */
export const mergeDefinitions = (
  sources: { origin: string; definitions: Map<string, string> }[],
): Map<string, string> => {
  const merged = new Map<string, { url: string; origin: string }>();

  sources.forEach(({ origin, definitions }) => {
    definitions.forEach((url, label) => {
      const existing = merged.get(label);

      if (existing && existing.url !== url) {
        throw new ReadmeError(
          `link label "${label}" has two URLs: "${existing.url}" in ${existing.origin} and "${url}" in ${origin}.`,
        );
      }

      merged.set(label, existing ?? { url, origin });
    });
  });

  return new Map(
    [...merged.entries()]
      .sort(([a], [b]) => a.localeCompare(b, 'en', { sensitivity: 'base' }))
      .map(([label, { url }]) => [label, url]),
  );
};

/** Labels used as `[text][label]`, outside fenced and inline code. */
export const referencedLabels = (markdown: string): string[] => {
  const labels = new Set<string>();
  let fence: string | null = null;

  markdown.split('\n').forEach((line) => {
    const marker = FENCE.exec(line.trimStart())?.[1];

    if (marker) {
      fence = fence === null ? marker : fence.startsWith(marker[0] ?? '') ? null : fence;

      return;
    }

    if (fence !== null) {
      return;
    }

    for (const match of line.replace(/`[^`]*`/g, '').matchAll(/\]\[([^\]]+)\]/g)) {
      if (match[1]) {
        labels.add(match[1]);
      }
    }
  });

  return [...labels];
};
