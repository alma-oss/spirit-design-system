import { type AnatomyCardinality, type AnatomyDefinition, type AnatomyPart } from './anatomyDefinition';

export type ResolveStatus = 'resolved' | 'missing' | 'ambiguous' | 'out-of-range';

export interface ResolvedPart {
  part: AnatomyPart;
  element: Element | null;
  status: ResolveStatus;
}

const isCountValid = (count: number, cardinality: AnatomyCardinality): boolean => {
  switch (cardinality) {
    case 'one':
      return count === 1;
    case 'zero-or-one':
      return count <= 1;
    case 'one-or-more':
      return count >= 1;
    default:
      return true;
  }
};

/**
 * Picks the element for one part from the nodes its selector matched. Pure, so the rules can be tested without a DOM.
 *
 * @param matches Nodes returned by the selector, in document order.
 * @param part The part being resolved.
 */
export const selectTarget = (matches: readonly Element[], part: AnatomyPart): ResolvedPart => {
  const cardinality = part.target.cardinality ?? 'one';
  const index = part.target.index ?? 0;

  if (matches.length === 0) {
    return { part, element: null, status: 'missing' };
  }

  const element = matches[index] ?? null;

  if (!element) {
    return { part, element: null, status: 'out-of-range' };
  }

  if (!isCountValid(matches.length, cardinality)) {
    // Still annotated, so the preview stays usable, but the caller can warn.
    return { part, element, status: 'ambiguous' };
  }

  return { part, element, status: 'resolved' };
};

/**
 * Resolves every part of a definition inside `previewRoot` only. Selectors never reach outside the preview, so the
 * same class name elsewhere on the page is ignored. An invalid selector resolves as missing instead of throwing.
 *
 * @param previewRoot The element that wraps the rendered component preview.
 * @param definition The anatomy to resolve.
 */
export const resolveAnatomyTargets = (previewRoot: ParentNode, definition: AnatomyDefinition): ResolvedPart[] =>
  definition.parts.map((part) => {
    let matches: Element[];

    try {
      matches = Array.from(previewRoot.querySelectorAll(part.target.selector));
    } catch {
      return { part, element: null, status: 'missing' };
    }

    return selectTarget(matches, part);
  });
