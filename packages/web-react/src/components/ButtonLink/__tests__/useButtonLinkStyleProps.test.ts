import { renderHook } from '@testing-library/react';
import { withClassNamePrefix } from '@local/tests';
import { type SpiritButtonProps } from '../../../types';
import { getColorSchemeClassName } from '../../../utils';
import { useButtonLinkStyleProps } from '../useButtonLinkStyleProps';

describe('useButtonLinkStyleProps', () => {
  it('should prefix the color scheme class', () => {
    const props = { color: 'danger', size: 'medium' } as SpiritButtonProps;
    const { result } = renderHook(() => useButtonLinkStyleProps(props), {
      wrapper: withClassNamePrefix('test-prefix'),
    });

    expect(result.current.classProps).toBe(
      'test-prefix-Button test-prefix-Button--danger test-prefix-color-scheme-on-emotion-danger-basic test-prefix-Button--medium',
    );
  });

  it.each([
    // color, size, isDisabled, isLoading, isSymmetrical, expectedClasses
    ['primary', 'medium', false, false, false, 'Button Button--primary Button--medium'],
    ['secondary', 'medium', false, false, false, 'Button Button--secondary Button--medium'],
    ['tertiary', 'medium', false, false, false, 'Button Button--tertiary Button--medium'],
    ['plain', 'medium', false, false, false, 'Button Button--plain Button--medium'],
    [
      'danger',
      'medium',
      false,
      false,
      false,
      `Button Button--danger ${getColorSchemeClassName({ color: 'danger', isSubtle: false })} Button--medium`,
    ],
    [
      'informative',
      'medium',
      false,
      false,
      false,
      `Button Button--informative ${getColorSchemeClassName({ color: 'informative', isSubtle: false })} Button--medium`,
    ],
    [
      'success',
      'medium',
      false,
      false,
      false,
      `Button Button--success ${getColorSchemeClassName({ color: 'success', isSubtle: false })} Button--medium`,
    ],
    [
      'warning',
      'medium',
      false,
      false,
      false,
      `Button Button--warning ${getColorSchemeClassName({ color: 'warning', isSubtle: false })} Button--medium`,
    ],
    ['primary', 'medium', true, false, false, 'Button Button--primary Button--medium disabled'],
    ['primary', 'medium', false, true, false, 'Button Button--primary Button--medium Button--loading'],
    ['primary', 'medium', false, false, true, 'Button Button--primary Button--medium Button--symmetrical'],
  ])('should return classes', (color, size, isDisabled, isLoading, isSymmetrical, expectedClasses) => {
    const props = { color, size, isDisabled, isLoading, isSymmetrical } as SpiritButtonProps;
    const { result } = renderHook(() => useButtonLinkStyleProps(props));

    expect(result.current.classProps).toBe(expectedClasses);
  });

  it('should return responsive symmetrical classes for mobile only', () => {
    const props = {
      color: 'primary',
      size: 'medium',
      isSymmetrical: { mobile: true },
    } as SpiritButtonProps;
    const { result } = renderHook(() => useButtonLinkStyleProps(props));

    expect(result.current.classProps).toBe('Button Button--primary Button--medium Button--symmetrical');
  });

  it('should return responsive symmetrical classes for multiple breakpoints', () => {
    const props = {
      color: 'primary',
      size: 'medium',
      isSymmetrical: { mobile: true, tablet: false, desktop: true },
    } as SpiritButtonProps;
    const { result } = renderHook(() => useButtonLinkStyleProps(props));

    expect(result.current.classProps).toBe(
      'Button Button--primary Button--medium Button--symmetrical Button--tablet--asymmetrical Button--desktop--symmetrical',
    );
  });

  it('should return responsive symmetrical classes for tablet and desktop only', () => {
    const props = {
      color: 'primary',
      size: 'medium',
      isSymmetrical: { tablet: true, desktop: true },
    } as SpiritButtonProps;
    const { result } = renderHook(() => useButtonLinkStyleProps(props));

    expect(result.current.classProps).toBe(
      'Button Button--primary Button--medium Button--tablet--symmetrical Button--desktop--symmetrical',
    );
  });

  it('should return no a/symmetrical classes when all breakpoints are false', () => {
    const props = {
      color: 'primary',
      size: 'medium',
      isSymmetrical: { mobile: false, tablet: false, desktop: false },
    } as SpiritButtonProps;
    const { result } = renderHook(() => useButtonLinkStyleProps(props));

    expect(result.current.classProps).toBe('Button Button--primary Button--medium');
  });

  it.each([
    // spacing, expectedStyle
    [undefined, {}],
    ['space-100', { '--button-spacing': 'var(--spirit-space-100)' }],
    [
      { mobile: 'space-100', tablet: 'space-200' },
      {
        '--button-spacing': 'var(--spirit-space-100)',
        '--button-spacing-tablet': 'var(--spirit-space-200)',
      },
    ],
    [
      { mobile: 'space-100', tablet: 'space-200', desktop: 'space-400' },
      {
        '--button-spacing': 'var(--spirit-space-100)',
        '--button-spacing-tablet': 'var(--spirit-space-200)',
        '--button-spacing-desktop': 'var(--spirit-space-400)',
      },
    ],
  ])('should return spacing CSS properties', (spacing, expectedStyle) => {
    const props = { color: 'primary', size: 'medium', spacing } as SpiritButtonProps;
    const { result } = renderHook(() => useButtonLinkStyleProps(props));

    expect(result.current.styleProps).toEqual(expectedStyle);
  });
});
