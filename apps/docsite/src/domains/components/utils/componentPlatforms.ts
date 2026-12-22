/**
 * Platform status of a component, as its spec declares it under `$extensions.spirit.docsite.platforms`.
 * Free of Node.js imports, because the page header uses it on the client.
 */
export const COMPONENT_PLATFORMS = ['figma', 'web', 'react'] as const;

export type ComponentPlatform = (typeof COMPONENT_PLATFORMS)[number];

export const COMPONENT_PLATFORM_STATUSES = ['up-to-date', 'outdated', 'not-available'] as const;

export type ComponentPlatformStatus = (typeof COMPONENT_PLATFORM_STATUSES)[number];

export interface ComponentPlatformInfo {
  status: ComponentPlatformStatus;
  /** Extra text shown in the tooltip below the status. */
  tooltip?: string;
}

export type ComponentPlatforms = Record<ComponentPlatform, ComponentPlatformInfo>;

const PLATFORM_LABELS: Record<ComponentPlatform, string> = {
  figma: 'Figma',
  web: 'Web Package',
  react: 'React Package',
};

const PLATFORM_STATUS_LABELS: Record<ComponentPlatformStatus, string> = {
  'up-to-date': 'Up to date',
  outdated: 'Outdated',
  'not-available': 'Not available',
};

export const getStabilityLabel = (isExperimental: boolean): string => (isExperimental ? 'Unstable' : 'Stable');

/**
 * Readable status of one platform, for example `Web Package: Not available`.
 *
 * @param platform Platform id
 * @param status Status of the component on the platform
 */
export const getPlatformStatusLabel = (platform: ComponentPlatform, status: ComponentPlatformStatus): string =>
  `${PLATFORM_LABELS[platform]}: ${PLATFORM_STATUS_LABELS[status]}`;
