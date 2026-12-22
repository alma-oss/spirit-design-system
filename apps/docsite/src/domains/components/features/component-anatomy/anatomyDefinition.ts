import { type ReactNode } from 'react';
import { z } from 'zod';

const { error: logError } = console;

const requiredText = z.string().trim().min(1, 'must not be empty');

const anatomyTargetSchema = z.object({
  /** Resolved only inside the preview, never against the whole page. */
  selector: requiredText,
  /** Which matching element is targeted when the selector resolves several nodes. Defaults to 0. */
  index: z.number().int().nonnegative().optional(),
  /** Expected number of matching nodes. Defaults to `one`. */
  cardinality: z.enum(['one', 'zero-or-one', 'one-or-more', 'zero-or-more']).optional(),
});

const anatomyPartSchema = z.object({
  /** Stable identifier. Must not depend on the part's position in the array. */
  id: requiredText,
  /** Term shared with Spirit documentation. */
  label: requiredText,
  /** Short explanation shown in the legend. */
  description: z.string().optional(),
  target: anatomyTargetSchema,
  /** Preferred annotation side. Defaults to `auto`. */
  side: z.enum(['top', 'right', 'bottom', 'left', 'auto']).optional(),
  /** Documentation semantics only: consumers may omit this part. */
  optional: z.boolean().optional(),
  /** Semantic parent, used for legend grouping only. */
  parentId: z.string().optional(),
});

export type AnatomyTarget = z.infer<typeof anatomyTargetSchema>;
export type AnatomyCardinality = NonNullable<AnatomyTarget['cardinality']>;
export type AnatomyPart = z.infer<typeof anatomyPartSchema>;
export type AnatomySide = NonNullable<AnatomyPart['side']>;

const hasParentCycle = (part: AnatomyPart, parentById: ReadonlyMap<string, string | undefined>): boolean => {
  const visited = new Set<string>([part.id]);
  let cursor = part.parentId;

  while (cursor !== undefined) {
    if (visited.has(cursor)) {
      return true;
    }

    visited.add(cursor);
    cursor = parentById.get(cursor);
  }

  return false;
};

// Selector cardinality is checked at runtime against the rendered DOM, not here.
const anatomyPartsSchema = z.array(anatomyPartSchema).superRefine((parts, context) => {
  const parentById = new Map(parts.map((part) => [part.id, part.parentId]));
  const seenIds = new Set<string>();

  parts.forEach((part, index) => {
    if (seenIds.has(part.id)) {
      context.addIssue({ code: 'custom', path: [index, 'id'], message: `duplicate part id "${part.id}"` });
    }

    seenIds.add(part.id);

    if (part.parentId !== undefined && !parentById.has(part.parentId)) {
      context.addIssue({ code: 'custom', path: [index, 'parentId'], message: `missing parent "${part.parentId}"` });
    } else if (hasParentCycle(part, parentById)) {
      context.addIssue({ code: 'custom', path: [index, 'parentId'], message: 'parent cycle' });
    }
  });
});

const anatomyDefinitionSchema = z.object({
  id: requiredText,
  component: requiredText,
  parts: anatomyPartsSchema,
});

/** A definition bundled with the canonical example it describes, so both can be maintained together. */
const anatomyEntrySchema = z.object({
  /** Accessible name of the anatomy section. */
  label: requiredText,
  definition: anatomyDefinitionSchema,
  example: z.custom<NonNullable<ReactNode>>((value) => value !== undefined && value !== null, 'is required'),
});

export type AnatomyDefinition = z.infer<typeof anatomyDefinitionSchema>;
export type AnatomyEntry = z.infer<typeof anatomyEntrySchema>;

/**
 * Validates the default export of a component's `docs/anatomy` file.
 * The file is plain data owned by the component package, so it cannot be trusted at compile time.
 * An invalid file throws in development and is logged in production, where it renders no anatomy instead of breaking the page.
 *
 * @param value
 */
export const parseAnatomyEntry = (value: unknown): AnatomyEntry | null => {
  const result = anatomyEntrySchema.safeParse(value);

  if (result.success) {
    return result.data;
  }

  const message = `Invalid anatomy file:\n${z.prettifyError(result.error)}`;

  if (process.env.NODE_ENV !== 'production') {
    throw new Error(message);
  }

  logError(message);

  return null;
};
