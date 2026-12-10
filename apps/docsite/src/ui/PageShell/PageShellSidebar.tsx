'use client';

import { Button, Collapse, Icon, Text } from '@alma-oss/spirit-web-react';
import { type ReactNode, useId, useState } from 'react';

interface PageShellSidebarProps {
  /** Text of the trigger that opens the navigation under the desktop breakpoint, and the title above it from desktop up. */
  label: string;
  children: ReactNode;
}

// Under the desktop breakpoint the secondary navigation folds behind a trigger, so the content starts right away.
// From desktop up it is always open in its column.
const PageShellSidebar = ({ label, children }: PageShellSidebarProps) => {
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        hideFrom="desktop"
        color="secondary"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={() => setIsOpen(!isOpen)}
      >
        {label}
        <Icon name={isOpen ? 'chevron-up' : 'chevron-down'} marginLeft="space-400" />
      </Button>
      <Collapse id={id} collapsibleToBreakpoint="desktop" isOpen={isOpen}>
        {/* Lines up with the text of the navigation items and with the title of the table of contents. */}
        <Text
          elementType="p"
          fontWeight="bold"
          hideOn={['mobile', 'tablet']}
          marginBottom="space-300"
          marginX="space-1000"
          size="small"
        >
          {label}
        </Text>
        {children}
      </Collapse>
    </>
  );
};

export default PageShellSidebar;
