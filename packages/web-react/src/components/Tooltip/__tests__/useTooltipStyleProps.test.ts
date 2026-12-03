import { renderHook } from '@testing-library/react';
import { withClassNamePrefix } from '@local/tests';
import { type TooltipStyleProps } from '../../..';
import { useTooltipStyleProps } from '../useTooltipStyleProps';

describe('useTooltipStyleProps', () => {
  it('should return defaults', () => {
    const { result } = renderHook(() => useTooltipStyleProps({} as TooltipStyleProps));

    expect(result.current.classProps.rootClassName).toBe('Tooltip');
    expect(result.current.classProps.popoverClassName).toBe('TooltipPopover color-scheme-on-neutral-basic');
    expect(result.current.classProps.arrowClassName).toBe('TooltipPopover__arrow');
  });

  it('should return dismissible class', () => {
    const { result } = renderHook(() => useTooltipStyleProps({ isDismissible: true } as TooltipStyleProps));

    expect(result.current.classProps.popoverClassName).toContain('TooltipPopover--dismissible');
  });

  it('should return placement classes when placement is provided', () => {
    const { result } = renderHook(() => useTooltipStyleProps({ placement: 'top-start' } as TooltipStyleProps));

    expect(result.current.classProps.popoverClassName).toContain('placement-top-start');
    expect(result.current.classProps.popoverClassName).toContain('placement-controlled');
  });

  it('should prefix the color scheme and placement classes', () => {
    const { result } = renderHook(() => useTooltipStyleProps({ placement: 'top' } as TooltipStyleProps), {
      wrapper: withClassNamePrefix('test-prefix'),
    });

    expect(result.current.classProps.popoverClassName).toBe(
      'test-prefix-TooltipPopover test-prefix-color-scheme-on-neutral-basic test-prefix-placement-top test-prefix-placement-controlled',
    );
  });
});
