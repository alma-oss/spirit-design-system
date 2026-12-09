import { isRecord } from './isRecord';

export interface ComponentMetadata {
  /** Link to the component's Storybook. */
  storybookUrl?: string;
  /** Link to the component in Figma. */
  figmaUrl?: string;
  /** Tab route segments (e.g. `web-preview`) that are not offered for this component. */
  hiddenTabs?: string[];
}

const isOptionalString = (value: unknown) => value === undefined || typeof value === 'string';

const isHiddenTabs = (value: unknown): value is string[] | undefined =>
  value === undefined || (Array.isArray(value) && value.every((tab) => typeof tab === 'string'));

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
 * Returns the links and hidden tabs of a component, or null when the source is malformed.
 * Works for any component, whether or not it has an interactive playground.
 *
 * @param value
 */
export const parseComponentMetadata = (value: unknown): ComponentMetadata | null => {
  if (!isRecord(value) || typeof value.component !== 'string') {
    return null;
  }

  if (!isOptionalString(value.storybookUrl) || !isOptionalString(value.figmaUrl) || !isHiddenTabs(value.hiddenTabs)) {
    return null;
  }

  return {
    ...pickString(value, 'storybookUrl'),
    ...pickString(value, 'figmaUrl'),
    ...(value.hiddenTabs ? { hiddenTabs: value.hiddenTabs } : {}),
  };
};
