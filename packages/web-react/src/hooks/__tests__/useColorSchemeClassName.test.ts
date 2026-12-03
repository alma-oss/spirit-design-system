import { renderHook } from '@testing-library/react';
import { withClassNamePrefix } from '@local/tests';
import { useColorSchemeClassName } from '../useColorSchemeClassName';

describe('useColorSchemeClassName', () => {
  it('should return the color scheme class without a prefix', () => {
    const { result } = renderHook(() => useColorSchemeClassName({ color: 'informative' }));

    expect(result.current).toBe('color-scheme-on-emotion-informative-basic');
  });

  it('should prefix the color scheme class from context', () => {
    const { result } = renderHook(() => useColorSchemeClassName({ color: 'neutral', isSubtle: true }), {
      wrapper: withClassNamePrefix('test-prefix'),
    });

    expect(result.current).toBe('test-prefix-color-scheme-on-neutral-subtle');
  });
});
