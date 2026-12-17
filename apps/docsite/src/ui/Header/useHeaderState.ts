import { useEffect, useState } from 'react';

// `top`: the page is at its start, the header has no line under it.
// `scrolled`: the page has moved, a line separates the header from the content.
export type HeaderState = 'top' | 'scrolled';

// Below this scroll position the page counts as being at its start.
const TOP_LIMIT = 4;
// A dark part of the page marks itself with this attribute. The header is inverted while it lies over it.
const INVERTED_SELECTOR = '[data-header-inverted]';

export const useHeaderState = (): { state: HeaderState; isInverted: boolean } => {
  const [state, setState] = useState<HeaderState>('top');
  const [isInverted, setIsInverted] = useState(false);

  useEffect(() => {
    const update = () => {
      setState(window.scrollY <= TOP_LIMIT ? 'top' : 'scrolled');

      // The header changes when the end of the dark part reaches the middle of the bar. The dark part
      // may start a little below the bar: its background reaches up under it.
      const bar = document.querySelector('.FloatingHeader__bar');
      const height = bar?.getBoundingClientRect().height ?? 0;
      const middle = height / 2;
      setIsInverted(
        Array.from(document.querySelectorAll(INVERTED_SELECTOR)).some((element) => {
          const { top, bottom } = element.getBoundingClientRect();

          return top <= height * 2 && bottom > middle;
        }),
      );
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    // The page under the header changes without a reload when the visitor goes to another page.
    const observer = new MutationObserver(update);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      observer.disconnect();
    };
  }, []);

  return { state, isInverted };
};
