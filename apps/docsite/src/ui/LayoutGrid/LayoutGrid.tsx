'use client';

import { Container } from '@alma-oss/spirit-web-react';
import { useEffect, useState } from 'react';
import './LayoutGrid.scss';

const STORAGE_KEY = 'docsite-layout-grid';
const COLUMNS = Array.from({ length: 12 }, (_, index) => index);

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

// A design aid: the 12 columns of the Spirit grid laid over the area it is placed in, in the same container as its
// content. The G key shows and hides it, and the choice is remembered in the browser. `?grid` in the address turns
// it on too. It is off by default, so nobody else sees it.
const LayoutGrid = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(
      window.localStorage.getItem(STORAGE_KEY) === 'on' || new URLSearchParams(window.location.search).has('grid'),
    );

    const toggle = (event: KeyboardEvent) => {
      const hasModifier = event.shiftKey || event.metaKey || event.ctrlKey || event.altKey;

      if (event.code === 'KeyG' && !hasModifier && !isTyping(event.target)) {
        setIsVisible((visible) => {
          window.localStorage.setItem(STORAGE_KEY, visible ? 'off' : 'on');

          return !visible;
        });
      }
    };

    window.addEventListener('keydown', toggle);

    return () => window.removeEventListener('keydown', toggle);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="LayoutGrid" aria-hidden="true">
      <Container size="xlarge" UNSAFE_className="LayoutGrid__container">
        {COLUMNS.map((column) => (
          <span key={column} className="LayoutGrid__column" />
        ))}
      </Container>
    </div>
  );
};

export default LayoutGrid;
