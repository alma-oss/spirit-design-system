import { type Ref } from 'react';

/**
 * Combines refs into one callback ref, e.g. an internal ref with a forwarded one.
 * A cleanup function returned by a callback ref is kept and called when the element detaches.
 *
 * @param refs Callback refs or ref objects; nullish values are skipped
 * @returns {(element: T | null) => void} Callback ref that sets all of them
 */
export const mergeRefs = <T>(...refs: Array<Ref<T> | undefined>) => {
  const cleanups = new Map<number, () => void>();

  return (element: T | null) => {
    refs.forEach((ref, index) => {
      if (typeof ref === 'function') {
        const cleanup = cleanups.get(index);

        if (element === null && cleanup) {
          cleanup();
          cleanups.delete(index);
        } else {
          const nextCleanup = ref(element);

          if (typeof nextCleanup === 'function') {
            cleanups.set(index, nextCleanup);
          }
        }
      } else if (ref) {
        // eslint-disable-next-line no-param-reassign -- forwarding the element to a ref object
        (ref as { current: T | null }).current = element;
      }
    });
  };
};
