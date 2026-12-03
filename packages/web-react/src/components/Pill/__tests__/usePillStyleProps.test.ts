import { renderHook } from '@testing-library/react';
import { withClassNamePrefix } from '@local/tests';
import { EmotionColors } from '../../../constants';
import { type SpiritPillProps } from '../../../types';
import { getColorSchemeClassName } from '../../../utils';
import { PillColorsExtended } from '../constants';
import { usePillStyleProps } from '../usePillStyleProps';

describe('usePillStyleProps', () => {
  it('should return defaults', () => {
    const props = {};
    const { result } = renderHook(() => usePillStyleProps(props));

    expect(result.current.classProps).toBe(
      `Pill Pill--selected ${getColorSchemeClassName({
        color: PillColorsExtended.SELECTED,
      })}`,
    );
  });

  it.each([...Object.values(PillColorsExtended), ...Object.values(EmotionColors)])(
    'should return color class %s',
    (color) => {
      const props = { color } as SpiritPillProps;
      const { result } = renderHook(() => usePillStyleProps(props));

      expect(result.current.classProps).toBe(
        `Pill Pill--${color} ${getColorSchemeClassName({
          color,
        })}`,
      );
    },
  );

  it('should return subtle color classes', () => {
    const props = { color: 'success', isSubtle: true } as SpiritPillProps;
    const { result } = renderHook(() => usePillStyleProps(props));

    expect(result.current.classProps).toBe(
      `Pill Pill--success ${getColorSchemeClassName({
        color: 'success',
        isSubtle: true,
      })} Pill--subtle`,
    );
  });

  it('should prefix the color scheme class', () => {
    const props = { color: 'success' } as SpiritPillProps;
    const { result } = renderHook(() => usePillStyleProps(props), { wrapper: withClassNamePrefix('test-prefix') });

    expect(result.current.classProps).toBe(
      'test-prefix-Pill test-prefix-Pill--success test-prefix-color-scheme-on-emotion-success-basic',
    );
  });
});
