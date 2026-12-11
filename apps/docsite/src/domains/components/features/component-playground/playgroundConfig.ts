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

export interface PlaygroundFile {
  /** Link to the component's Storybook. */
  storybookUrl?: string;
  /** Link to the component in Figma. */
  figmaUrl?: string;
  /** Tab route segments (e.g. `web-preview`) that are not offered for this component. */
  hiddenTabs?: string[];
  /** The interactive playground, present only for components registered in `PLAYGROUND_COMPONENTS`. */
  playground: PlaygroundConfig | null;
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

const isOptionalString = (value: unknown) => value === undefined || typeof value === 'string';

const isHiddenTabs = (value: unknown) =>
  value === undefined || (Array.isArray(value) && value.every((tab) => typeof tab === 'string'));

/**
 * Returns the parsed `docs/playground.json`, or null when the file is malformed. Links and hidden tabs work for
 * any component. The playground itself is produced only for registered components with valid controls.
 *
 * @param value
 */
export const parsePlaygroundFile = (value: unknown): PlaygroundFile | null => {
  if (!isRecord(value) || typeof value.component !== 'string') {
    return null;
  }

  if (!isOptionalString(value.storybookUrl) || !isOptionalString(value.figmaUrl) || !isHiddenTabs(value.hiddenTabs)) {
    return null;
  }

  const links = {
    ...(typeof value.storybookUrl === 'string' ? { storybookUrl: value.storybookUrl } : {}),
    ...(typeof value.figmaUrl === 'string' ? { figmaUrl: value.figmaUrl } : {}),
  };
  const hiddenTabs = Array.isArray(value.hiddenTabs) ? { hiddenTabs: value.hiddenTabs } : {};

  if (!isPlaygroundComponentName(value.component)) {
    return { ...links, ...hiddenTabs, playground: null };
  }

  if (!Array.isArray(value.controls) || !value.controls.every(isPlaygroundControl)) {
    return null;
  }

  return {
    ...links,
    ...hiddenTabs,
    playground: {
      component: value.component,
      controls: value.controls,
      ...(links.storybookUrl ? { storybookUrl: links.storybookUrl } : {}),
    },
  };
};
