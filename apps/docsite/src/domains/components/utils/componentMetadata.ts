import { isRecord } from './isRecord';

export interface ComponentMetadata {
  /** Link to the component's Storybook. */
  storybookUrl?: string;
}

const isOptionalString = (value: unknown) => value === undefined || typeof value === 'string';

/**
 * Returns `{ [key]: value }` when the value under the key is a string, otherwise an empty object,
 * so optional fields can be spread without writing `undefined`.
 *
 * @param record
 * @param key
 */
export const pickString = <Key extends string>(
  record: Record<string, unknown>,
  key: Key,
): Partial<Record<Key, string>> => {
  const value = record[key];

  return typeof value === 'string' ? ({ [key]: value } as Partial<Record<Key, string>>) : {};
};

/**
 * Returns the links of a component, or null when the source is malformed.
 * The Figma link and the tabs live in the component spec, see `componentSpecsRepository`.
 * Works for any component, whether or not it has an interactive playground.
 *
 * @param value
 */
export const parseComponentMetadata = (value: unknown): ComponentMetadata | null => {
  if (!isRecord(value) || typeof value.component !== 'string') {
    return null;
  }

  if (!isOptionalString(value.storybookUrl)) {
    return null;
  }

  return pickString(value, 'storybookUrl');
};
