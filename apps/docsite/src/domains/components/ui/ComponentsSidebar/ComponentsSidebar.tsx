'use client';

import type { NavNode } from '@local/domains/content/contentNavigation';
import Sidebar from '@local/domains/content/ui/Sidebar';
import { PageShellSidebar } from '@local/ui/PageShell';
import { useEffect, useRef } from 'react';
import './ComponentsSidebar.scss';

const SWITCH_ATTRIBUTE = 'data-component-switch';
// Other controls that open another component, like the previous and next buttons, carry this attribute.
const SWITCH_TRIGGER_ATTRIBUTE = 'data-component-switch-trigger';

interface ComponentsSidebarProps {
  /** All components, in the order they are listed. */
  nodes: NavNode[];
  /** The path of the component the page shows, which is marked as current. */
  currentPath: string;
}

// The list of all components next to the detail of one. It has its own scrollbar, so the current component is
// brought into view when the page opens.
const ComponentsSidebar = ({ nodes, currentPath }: ComponentsSidebarProps) => {
  const sidebarRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  // The stylesheet sends the page to its top only when the reader last used the sidebar or another switch control. The mark stays when the
  // sidebar is mounted again with the next component, because the router scrolls after that.
  useEffect(() => {
    const markSwitch = (event: Event) => {
      const isInSidebar = event.target instanceof Node && Boolean(sidebarRef.current?.contains(event.target));
      const isSwitchTrigger =
        event.target instanceof Element && Boolean(event.target.closest(`[${SWITCH_TRIGGER_ATTRIBUTE}]`));

      document.documentElement.toggleAttribute(SWITCH_ATTRIBUTE, isInSidebar || isSwitchTrigger);
    };

    document.addEventListener('pointerdown', markSwitch, true);
    document.addEventListener('keydown', markSwitch, true);

    return () => {
      document.removeEventListener('pointerdown', markSwitch, true);
      document.removeEventListener('keydown', markSwitch, true);
    };
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const current = scroller?.querySelector<HTMLElement>('[aria-current="page"]');

    if (scroller && current) {
      const offset = current.getBoundingClientRect().top - scroller.getBoundingClientRect().top;

      scroller.scrollTop += offset - scroller.clientHeight / 2 + current.offsetHeight / 2;
    }
  }, [currentPath]);

  return (
    <aside ref={sidebarRef} className="ComponentsSidebar">
      <div ref={scrollerRef} className="ComponentsSidebar__sticky">
        <PageShellSidebar label="Components">
          <Sidebar nodes={nodes} currentPath={currentPath} />
        </PageShellSidebar>
      </div>
    </aside>
  );
};

export default ComponentsSidebar;
