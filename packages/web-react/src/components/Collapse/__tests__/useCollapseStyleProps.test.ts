import { renderHook } from '@testing-library/react';
import { type ElementType } from 'react';
import { useCollapseStyleProps } from '../useCollapseStyleProps';

describe('useCollapseStyleProps', () => {
  it.each([
    // [isOpen, isOpenOnPrint, rootClass, elementType, collapseHeight, expectedStyleProps]
    [true, false, 'Collapse is-open', 'div', '100px', { height: '100px' }],
    [false, false, 'Collapse', 'div', '100px', { height: 0 }],
    [true, false, 'Collapse is-open', 'span', undefined, {}],
    [false, false, 'Collapse', 'span', undefined, {}],
    [false, true, 'Collapse is-open-on-print', 'div', '100px', { height: 0 }],
    [true, true, 'Collapse is-open is-open-on-print', 'span', undefined, {}],
  ])(
    'should return class and style props for isOpen=%s isOpenOnPrint=%s',
    (isOpen, isOpenOnPrint, rootClass, elementType, collapseHeight, expectedStyleProps) => {
      const { result } = renderHook(() =>
        useCollapseStyleProps(
          isOpen as boolean,
          elementType as ElementType,
          collapseHeight as string | undefined,
          isOpenOnPrint as boolean,
        ),
      );

      expect(result.current.classProps.root).toBe(rootClass);
      expect(result.current.classProps.content).toBe('Collapse__content');
      expect(result.current.styleProps).toEqual(expectedStyleProps);
    },
  );

  it('should default isOpenOnPrint to false when omitted', () => {
    const { result } = renderHook(() => useCollapseStyleProps(false, 'div', '100px'));

    expect(result.current.classProps.root).toBe('Collapse');
    expect(result.current.classProps.content).toBe('Collapse__content');
    expect(result.current.styleProps).toEqual({ height: 0 });
  });
});
