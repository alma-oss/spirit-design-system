'use client';

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';

interface Props {
  children: ReactNode;
  /** The position in a group of revealed blocks. Each next block starts a moment later. */
  order?: number;
}

// The content fades in softly the first time it scrolls into view.
const Reveal = ({ children, order = 0 }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`HomepageReveal${isVisible ? ' is-visible' : ''}`}
      style={{ '--homepage-reveal-order': order } as CSSProperties}
    >
      {children}
    </div>
  );
};

export default Reveal;
