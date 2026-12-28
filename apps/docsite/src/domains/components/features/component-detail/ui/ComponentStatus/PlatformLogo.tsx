import { type ComponentPlatform } from '@local/domains/components/utils/componentPlatforms';
import React, { type ReactNode } from 'react';

// Brand marks in their own colors, so they are not part of the Spirit icon sprite.
const LOGOS = {
  figma: {
    viewBox: '0 0 38 57',
    shapes: (
      <>
        <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
        <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
        <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
        <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
        <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
      </>
    ),
  },
  web: {
    viewBox: '0 0 512 512',
    shapes: (
      <>
        <path fill="#e44d26" d="M71 460 30 0h451l-41 460-185 52z" />
        <path fill="#f16529" d="m256 472 149-41 35-394H256z" />
        <path
          fill="#ebebeb"
          d="M256 208h-75l-5-58h80V94H114l1 15 14 156h127zm0 147h-1l-63-17-4-45h-56l7 89 116 32h1z"
        />
        <path fill="#fff" d="M255 208v57h70l-7 73-63 17v59l116-32 1-10 13-149 2-15h-16zm0-114v56h137l1-12 3-29 1-15z" />
      </>
    ),
  },
  react: {
    viewBox: '-11.5 -10.232 23 20.463',
    shapes: (
      <>
        <circle r="2.05" fill="#087ea4" />
        <g fill="none" stroke="#087ea4">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </>
    ),
  },
} as const satisfies Record<ComponentPlatform, { viewBox: string; shapes: ReactNode }>;

const LOGO_SIZE = 16;

interface PlatformLogoProps {
  platform: ComponentPlatform;
}

const PlatformLogo = ({ platform }: PlatformLogoProps) => {
  const { viewBox, shapes } = LOGOS[platform];

  return (
    <svg width={LOGO_SIZE} height={LOGO_SIZE} viewBox={viewBox} aria-hidden="true" focusable="false">
      {shapes}
    </svg>
  );
};

export default PlatformLogo;
