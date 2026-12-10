import { isMissingModuleError } from '../../utils/isMissingModuleError';
import { type AnatomyEntry, parseAnatomyEntry } from './anatomyDefinition';

/**
 * Loads the anatomy a component documents in `docs/anatomy.tsx` of its package, or `null` when it has none.
 * The path is resolved the same way as the React preview, through the `@alma-oss/spirit-web-react` source mapping.
 *
 * @param componentName Component name as used in the package, for example `TextField`.
 */
export const loadAnatomy = async (componentName: string): Promise<AnatomyEntry | null> => {
  try {
    const { default: anatomy } = await import(`@alma-oss/spirit-web-react/components/${componentName}/docs/anatomy`);

    return parseAnatomyEntry(anatomy);
  } catch (error) {
    if (isMissingModuleError(error)) {
      return null;
    }

    throw error;
  }
};
