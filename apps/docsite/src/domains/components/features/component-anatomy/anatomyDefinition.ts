import { type ReactNode } from 'react';

export type AnatomySide = 'top' | 'right' | 'bottom' | 'left' | 'auto';

export type AnatomyCardinality = 'one' | 'zero-or-one' | 'one-or-more' | 'zero-or-more';

export interface AnatomyTarget {
  /** CSS selector resolved only within the anatomy preview root. */
  selector: string;
  /** Which matching element is targeted when the selector resolves several nodes. Defaults to 0. */
  index?: number;
  /** Expected number of matching nodes. Defaults to `one`. */
  cardinality?: AnatomyCardinality;
}

export interface AnatomyPart {
  /** Stable identifier. Must not depend on the part's position in the array. */
  id: string;
  /** Term shared with Spirit documentation. */
  label: string;
  /** Short explanation shown in the legend. */
  description?: string;
  target: AnatomyTarget;
  /** Preferred annotation side. Defaults to `auto`. */
  side?: AnatomySide;
  /** Documentation semantics only: consumers may omit this part. */
  optional?: boolean;
  /** Semantic parent, used for legend grouping only. */
  parentId?: string;
}

export interface AnatomyDefinition {
  id: string;
  component: string;
  parts: readonly AnatomyPart[];
}

/** A definition bundled with the canonical example it describes, so both can be maintained together. */
export interface AnatomyEntry {
  label: string;
  definition: AnatomyDefinition;
  example: ReactNode;
}

/**
 * Checks the definition for structural mistakes. Returns human-readable messages; an empty list means valid.
 * Selector cardinality is checked at runtime against the rendered DOM, not here.
 *
 * @param definition
 */
export const validateAnatomy = (definition: AnatomyDefinition): string[] => {
  const errors: string[] = [];

  if (!definition.id.trim()) {
    errors.push('Anatomy definition is missing an id.');
  }

  const ids = new Set<string>();

  definition.parts.forEach((part) => {
    if (ids.has(part.id)) {
      errors.push(`Duplicate part id "${part.id}".`);
    }

    ids.add(part.id);

    if (!part.label.trim()) {
      errors.push(`Part "${part.id}" has an empty label.`);
    }

    if (!part.target.selector.trim()) {
      errors.push(`Part "${part.id}" has an empty selector.`);
    }

    if (part.target.index !== undefined && (!Number.isInteger(part.target.index) || part.target.index < 0)) {
      errors.push(`Part "${part.id}" has an invalid target index.`);
    }
  });

  const parentById = new Map(definition.parts.map((part) => [part.id, part.parentId]));

  definition.parts.forEach((part) => {
    if (part.parentId === undefined) {
      return;
    }

    if (!parentById.has(part.parentId)) {
      errors.push(`Part "${part.id}" references missing parent "${part.parentId}".`);

      return;
    }

    const visited = new Set<string>([part.id]);
    let cursor: string | undefined = part.parentId;

    while (cursor !== undefined) {
      if (visited.has(cursor)) {
        errors.push(`Part "${part.id}" is part of a parent cycle.`);
        break;
      }

      visited.add(cursor);
      cursor = parentById.get(cursor);
    }
  });

  return errors;
};

const { error: logError } = console;

const SIDES: readonly string[] = ['top', 'right', 'bottom', 'left', 'auto'];

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

const isPart = (value: unknown): value is AnatomyPart =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.label === 'string' &&
  isRecord(value.target) &&
  typeof value.target.selector === 'string' &&
  (value.side === undefined || (typeof value.side === 'string' && SIDES.includes(value.side)));

const isDefinition = (value: unknown): value is AnatomyDefinition =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.component === 'string' &&
  Array.isArray(value.parts) &&
  value.parts.every(isPart);

/**
 * Narrows the default export of a component's `docs/anatomy` file to an anatomy entry and validates its definition.
 * The file is plain data owned by the component package, so it cannot be trusted at compile time.
 * An invalid file throws in development and is logged in production, where it renders no anatomy instead of breaking the page.
 *
 * @param value
 */
export const parseAnatomyEntry = (value: unknown): AnatomyEntry | null => {
  const errors: string[] = [];
  let entry: AnatomyEntry | null = null;

  if (!isRecord(value) || typeof value.label !== 'string' || !('example' in value) || !isDefinition(value.definition)) {
    errors.push('The default export must be { label, definition, example } with a well-formed definition.');
  } else {
    errors.push(...validateAnatomy(value.definition));
    entry = { label: value.label, definition: value.definition, example: value.example as ReactNode };
  }

  if (errors.length === 0) {
    return entry;
  }

  const message = `Invalid anatomy file: ${errors.join(' ')}`;

  if (process.env.NODE_ENV !== 'production') {
    throw new Error(message);
  }

  logError(message);

  return null;
};
