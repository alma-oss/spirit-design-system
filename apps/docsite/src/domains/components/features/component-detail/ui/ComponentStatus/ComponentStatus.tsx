'use client';

import { Tag } from '@alma-oss/spirit-web-react';
import {
  COMPONENT_PLATFORMS,
  type ComponentPlatform,
  type ComponentPlatforms,
  getStabilityLabel,
} from '@local/domains/components/utils/componentPlatforms';
import React, { useState } from 'react';
import PlatformStatus from './PlatformStatus';
import './ComponentStatus.scss';

interface ComponentStatusProps {
  isExperimental: boolean;
  platforms: ComponentPlatforms;
}

const ComponentStatus = ({ isExperimental, platforms }: ComponentStatusProps) => {
  // One tooltip at a time, so that the tooltip of a focused platform never covers the link in a hovered one.
  const [openPlatform, setOpenPlatform] = useState<ComponentPlatform | null>(null);

  const handleToggle = (platform: ComponentPlatform, isOpen: boolean) => {
    setOpenPlatform((current) => {
      if (isOpen) {
        return platform;
      }

      return current === platform ? null : current;
    });
  };

  return (
    <div className="ComponentStatus" role="group" aria-label="Component status">
      {isExperimental && (
        <Tag size="small" color="warning">
          {getStabilityLabel(isExperimental)}
        </Tag>
      )}
      {COMPONENT_PLATFORMS.map((platform) => (
        <PlatformStatus
          key={platform}
          platform={platform}
          {...platforms[platform]}
          isOpen={openPlatform === platform}
          onToggle={(isOpen) => handleToggle(platform, isOpen)}
        />
      ))}
    </div>
  );
};

export default ComponentStatus;
