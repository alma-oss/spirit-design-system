import { type RefObject, useEffect } from 'react';

// How far an item moves when the mouse comes in right at its edge.
const MAX_SHIFT = 6;
const DURATION = 1000;
// The shape of the move, as shares of the full shift: a push away from the mouse, a smaller swing back
// and a last small one before it comes to rest.
const SWING = [
  { offset: 0, share: 0 },
  { offset: 0.28, share: 1 },
  { offset: 0.55, share: -0.25 },
  { offset: 0.85, share: 0.06 },
  { offset: 1, share: 0 },
];

// Moves an item by the given shift and lets it swing back to rest.
const nudge = (element: HTMLElement, shiftX: number, shiftY: number) =>
  element.animate(
    SWING.map(({ offset, share }) => ({
      offset,
      translate: `${(shiftX * share).toFixed(2)}px ${(shiftY * share).toFixed(2)}px`,
      easing: 'ease-in-out',
    })),
    { duration: DURATION },
  );

// Items inside `containerRef` that match `selector` get a light nudge when the mouse comes over them:
// they move a few pixels away from the place where the mouse came in and swing back to rest.
export const useHoverNudge = (containerRef: RefObject<HTMLElement | null>, selector: string) => {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const onEnter = (event: PointerEvent) => {
      const { target } = event;
      if (event.pointerType !== 'mouse' || !(target instanceof HTMLElement) || !target.matches(selector)) {
        return;
      }
      const { left, top, width, height } = target.getBoundingClientRect();
      const shiftX = ((left + width / 2 - event.clientX) / width) * 2 * MAX_SHIFT;
      const shiftY = ((top + height / 2 - event.clientY) / height) * 2 * MAX_SHIFT;

      nudge(target, shiftX, shiftY);
    };

    // `pointerenter` does not bubble, so the listener catches it on the way down.
    container.addEventListener('pointerenter', onEnter, true);

    return () => container.removeEventListener('pointerenter', onEnter, true);
  }, [containerRef, selector]);
};
