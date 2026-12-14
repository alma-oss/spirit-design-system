import { passObjectKeyValueToCallback } from '../helpers/objectHelper';
import type { KeyValueTemplateCallback } from '../helpers/types';
import type { TypographyStyle } from '../core/types';
import { removePairQuotes, toKebabCase } from '../helpers/stringHelper';

export const jsObjectTemplate = (strings: string[]) => `{
${strings.join(',\n')},
}`;

export const scssObjectTemplate = (strings: string[]) => `(
${strings.join(',\n')},
)`;

const isNumericLiteral = (value: string): boolean => /^-?\d+(\.\d+)?$/.test(value);
// Only a value wrapped in a single pair of quotes is already a valid JS string. `'Neue Kabel', 'Arial'` starts and ends
// with a quote but holds a font stack, so it must still be wrapped, hence `[^']*` / `[^"]*`.
const isQuotedString = (value: string): boolean => /^'[^']*'$/.test(value) || /^"[^"]*"$/.test(value);

export const jsKeyValueTemplate: KeyValueTemplateCallback = (key, value) => {
  if (typeof value === 'number' || isNumericLiteral(value) || isQuotedString(value)) {
    return `${key}: ${value}`;
  }

  return `${key}: ${JSON.stringify(value)}`;
};

export const scssKeyValueTemplate: KeyValueTemplateCallback = (key, value) => {
  const formattedKey = toKebabCase(key);
  let formattedValue;

  if (typeof value === 'string' && value.includes(', ')) {
    formattedValue = `"${value}"`;
  } else if (typeof value === 'number') {
    formattedValue = value;
  } else {
    formattedValue = removePairQuotes(value as string);
  }

  return `${formattedKey}: ${formattedValue}`;
};

/**
 * Renders a typography style as an SCSS map or a JS object.
 *
 * @param style
 * @param hasJsOutput - JS object instead of SCSS map
 */
export const formatTypographyStyle = (style: TypographyStyle, hasJsOutput: boolean): string =>
  hasJsOutput
    ? jsObjectTemplate(passObjectKeyValueToCallback<TypographyStyle>(style, jsKeyValueTemplate))
    : scssObjectTemplate(passObjectKeyValueToCallback<TypographyStyle>(style, scssKeyValueTemplate));
