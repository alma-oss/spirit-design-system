import { pickString } from '../../utils/componentMetadata';
import { isRecord } from '../../utils/isRecord';

export const PLAYGROUND_COMPONENTS = ['Button'] as const;

export type PlaygroundComponentName = (typeof PLAYGROUND_COMPONENTS)[number];

export const isPlaygroundComponentName = (name: string): name is PlaygroundComponentName =>
  (PLAYGROUND_COMPONENTS as readonly string[]).includes(name);

interface SelectControl {
  name: string;
  type: 'select';
  options: string[];
  defaultValue: string;
  isRequired?: boolean;
}

interface TextControl {
  name: string;
  type: 'text';
  defaultValue: string;
  isRequired?: boolean;
}

interface BooleanControl {
  name: string;
  type: 'boolean';
  defaultValue?: boolean;
}

export type PlaygroundControl = SelectControl | TextControl | BooleanControl;

export interface PlaygroundConfig {
  component: PlaygroundComponentName;
  controls: PlaygroundControl[];
  /** Link to the component's Storybook, shown below the controls. */
  storybookUrl?: string;
}

const isOptionalBoolean = (value: unknown) => value === undefined || typeof value === 'boolean';

const isNamed = (value: Record<string, unknown>) => typeof value.name === 'string' && value.name.length > 0;

const isSelectControl = (value: unknown): value is SelectControl => {
  if (!isRecord(value) || value.type !== 'select' || !isNamed(value) || !isOptionalBoolean(value.isRequired)) {
    return false;
  }

  return (
    Array.isArray(value.options) &&
    value.options.every((option) => typeof option === 'string') &&
    typeof value.defaultValue === 'string' &&
    value.options.includes(value.defaultValue)
  );
};

const isTextControl = (value: unknown): value is TextControl =>
  isRecord(value) &&
  value.type === 'text' &&
  isNamed(value) &&
  typeof value.defaultValue === 'string' &&
  isOptionalBoolean(value.isRequired);

const isBooleanControl = (value: unknown): value is BooleanControl =>
  isRecord(value) && value.type === 'boolean' && isNamed(value) && isOptionalBoolean(value.defaultValue);

const isPlaygroundControl = (value: unknown): value is PlaygroundControl =>
  isSelectControl(value) || isTextControl(value) || isBooleanControl(value);

/**
 * Returns the interactive playground from `docs/playground.json`, or null when the component is not registered
 * in `PLAYGROUND_COMPONENTS`, the controls are missing or invalid, or the Storybook link is malformed.
 *
 * @param value
 */
export const parsePlaygroundConfig = (value: unknown): PlaygroundConfig | null => {
  if (!isRecord(value) || typeof value.component !== 'string' || !isPlaygroundComponentName(value.component)) {
    return null;
  }

  if (!Array.isArray(value.controls) || !value.controls.every(isPlaygroundControl)) {
    return null;
  }

  if (value.storybookUrl !== undefined && typeof value.storybookUrl !== 'string') {
    return null;
  }

  return { component: value.component, controls: value.controls, ...pickString(value, 'storybookUrl') };
};
