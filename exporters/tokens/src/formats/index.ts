import type { FormatGenerator } from './Format';
import { scssFormat } from './scss';
import { tsFormat } from './ts';

export type { FormatGenerator, GenerationContext, Section } from './Format';

/** The registry of the output formats, by the name a caller asks for them. */
export const formats = {
  scss: scssFormat,
  ts: tsFormat,
} satisfies Record<string, FormatGenerator>;

export type Format = keyof typeof formats;

export const isFormat = (name: string): name is Format => Object.prototype.hasOwnProperty.call(formats, name);

/**
 * @param name - A key of `formats`
 * @throws {Error} For an unknown format
 */
export const resolveFormat = (name: string): FormatGenerator => {
  if (!isFormat(name)) {
    throw new Error(`Unknown output format "${name}", expected one of: ${Object.keys(formats).join(', ')}.`);
  }

  return formats[name];
};
