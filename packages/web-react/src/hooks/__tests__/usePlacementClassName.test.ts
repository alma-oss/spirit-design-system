import { renderHook } from '@testing-library/react';
import { withClassNamePrefix } from '@local/tests';
import { usePlacementClassName } from '../usePlacementClassName';

describe('usePlacementClassName', () => {
  it('should return the placement classes without a prefix', () => {
    const { result } = renderHook(() => usePlacementClassName('top', { isControlled: true }));

    expect(result.current).toBe('placement-top placement-controlled');
  });

  it('should prefix the placement classes from context', () => {
    const { result } = renderHook(() => usePlacementClassName('bottom-start', { isControlled: true }), {
      wrapper: withClassNamePrefix('test-prefix'),
    });

    expect(result.current).toBe('test-prefix-placement-bottom-start test-prefix-placement-controlled');
  });

  it('should return empty string when placement is undefined', () => {
    const { result } = renderHook(() => usePlacementClassName(undefined), {
      wrapper: withClassNamePrefix('test-prefix'),
    });

    expect(result.current).toBe('');
  });
});
