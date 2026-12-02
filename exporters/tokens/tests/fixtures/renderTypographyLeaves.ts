import { isTypographyStyleLeaf } from '../../src/core/types';
import type { FormatGenerator } from '../../src/formats';
import { scssFormat } from '../../src/formats/scss';

/**
 * Replaces the typography style leaves of a styles object with their SCSS map / JS object output, so that tests of
 * the object processors can assert the final value without caring that rendering belongs to the writer.
 *
 * @param value
 * @param format - The format to render the typography styles in
 */
export const renderTypographyLeaves = (value: unknown, format: FormatGenerator = scssFormat): unknown => {
  if (isTypographyStyleLeaf(value)) {
    return format.typographyStyle(value.style);
  }

  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([key, nested]) => [key, renderTypographyLeaves(nested, format)]),
    );
  }

  return value;
};
