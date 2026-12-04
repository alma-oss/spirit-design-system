/** Factory for the parsed `FigmaVariable` shape used by unit tests (not the REST-shaped `variable` in `figma.ts`). */

import type { FigmaVariable } from '../types';

export const figmaVariable = (overrides: Partial<FigmaVariable> & Pick<FigmaVariable, 'name'>): FigmaVariable => {
  const id = overrides.id ?? 'v1';

  return {
    id,
    key: `key-${id}`,
    resolvedType: 'FLOAT',
    collectionId: 'c-global',
    defaultModeId: 'g1',
    valuesByMode: {},
    scopes: [],
    remote: false,
    deletedButReferenced: false,
    ...overrides,
  } as FigmaVariable;
};
