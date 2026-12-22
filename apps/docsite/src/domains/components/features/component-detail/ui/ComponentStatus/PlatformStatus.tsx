'use client';

import {
  Box,
  Flex,
  Icon,
  Link,
  Tooltip,
  TooltipPopover,
  TooltipTrigger,
  VisuallyHidden,
} from '@alma-oss/spirit-web-react';
import {
  type ComponentPlatform,
  type ComponentPlatformInfo,
  type ComponentPlatformStatus,
  getPlatformStatusLabel,
} from '@local/domains/components/utils/componentPlatforms';
import { isSitePath, parsePlatformTooltip } from '@local/domains/components/utils/platformTooltip';
import NextLink from 'next/link';
import React, { type ComponentPropsWithoutRef, type FocusEvent, forwardRef, useId } from 'react';
import PlatformLogo from './PlatformLogo';

const STATUS_ICON_SIZE = 14;

const STATUS_BADGES = {
  'up-to-date': { iconName: 'check-plain', textColor: 'emotion-success-basic' },
  outdated: { iconName: 'warning', textColor: 'emotion-warning-basic' },
  'not-available': { iconName: 'close', textColor: 'emotion-danger-basic' },
} as const satisfies Record<ComponentPlatformStatus, { iconName: string; textColor: string }>;

// `TooltipTrigger` drops `className`, so the button with the class of this block has to be its own element.
const PlatformButton = forwardRef<HTMLButtonElement, ComponentPropsWithoutRef<'button'>>((props, ref) => (
  <button {...props} type="button" className="ComponentStatus__platform" ref={ref} />
));

PlatformButton.displayName = 'PlatformButton';

interface PlatformStatusProps extends ComponentPlatformInfo {
  platform: ComponentPlatform;
  isOpen: boolean;
  onToggle: (isOpen: boolean) => void;
}

const PlatformStatus = ({ platform, status, tooltip = '', isOpen, onToggle }: PlatformStatusProps) => {
  const id = useId();
  const label = getPlatformStatusLabel(platform, status);
  const { iconName, textColor } = STATUS_BADGES[status];
  const tooltipParts = parsePlatformTooltip(tooltip);
  const hasLink = tooltipParts.some(({ href }) => href !== undefined);

  // The tooltip closes by itself when focus leaves the button, but not when it leaves a link inside the tooltip.
  const handleBlur = ({ currentTarget, relatedTarget }: FocusEvent<HTMLDivElement>) => {
    if (relatedTarget && !currentTarget.contains(relatedTarget)) {
      onToggle(false);
    }
  };

  return (
    <Tooltip
      id={id}
      isOpen={isOpen}
      onToggle={onToggle}
      onBlur={handleBlur}
      trigger={['click', 'hover', 'focus']}
      isFocusableOnHover={hasLink}
    >
      <TooltipTrigger elementType={PlatformButton}>
        <span className="ComponentStatus__logo">
          <Box elementType="span" backgroundColor="primary" borderRadius="full" padding="space-300">
            <Flex elementType="span">
              <PlatformLogo platform={platform} />
            </Flex>
          </Box>
        </span>
        <Box elementType="span" textColor={textColor}>
          <span className="ComponentStatus__badge">
            <Icon name={iconName} boxSize={STATUS_ICON_SIZE} />
          </span>
        </Box>
        <VisuallyHidden>{label}</VisuallyHidden>
      </TooltipTrigger>
      <TooltipPopover>
        <div>{label}</div>
        {tooltip && (
          <div>
            {tooltipParts.map(({ text, href }) =>
              href === undefined ? (
                text
              ) : (
                <Link
                  key={`${text}-${href}`}
                  elementType={isSitePath(href) ? NextLink : 'a'}
                  href={href}
                  color="inherit"
                  underlined="always"
                >
                  {text}
                </Link>
              ),
            )}
          </div>
        )}
      </TooltipPopover>
    </Tooltip>
  );
};

export default PlatformStatus;
