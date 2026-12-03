import { renderHook } from '@testing-library/react';
import { withClassNamePrefix } from '@local/tests';
import { type SpiritItemProps } from '../../../types';
import { useItemStyleProps } from '../useItemStyleProps';

describe('useItemStyleProps', () => {
  it('should prefix the selected color scheme class', () => {
    const props = { isSelected: true } as SpiritItemProps;
    const { result } = renderHook(() => useItemStyleProps(props), { wrapper: withClassNamePrefix('test-prefix') });

    expect(result.current.classProps.root).toBe(
      'test-prefix-Item test-prefix-color-scheme-on-selected-subtle test-prefix-bg-color-scheme',
    );
  });

  it('should return defaults', () => {
    const props = {};
    const { result } = renderHook(() => useItemStyleProps(props));

    expect(result.current.classProps).toEqual({
      content: 'Item__content',
      slot: 'Item__slot',
      root: 'Item',
    });
  });

  it('should return selected item', () => {
    const props = { isSelected: true } as SpiritItemProps;
    const { result } = renderHook(() => useItemStyleProps(props));

    expect(result.current.classProps.root).toBe('Item color-scheme-on-selected-subtle bg-color-scheme');
  });

  it('should return size class', () => {
    const props = { size: 'xlarge' } as SpiritItemProps;
    const { result } = renderHook(() => useItemStyleProps(props));

    expect(result.current.classProps.root).toBe('Item Item--xlarge');
  });

  it('should return item with non-default vertical alignment', () => {
    const props = { alignmentY: 'bottom' } as SpiritItemProps;
    const { result } = renderHook(() => useItemStyleProps(props));

    expect(result.current.classProps.root).toBe('Item Item--alignmentYBottom');
  });

  it('should return item with responsive vertical alignment', () => {
    const props = { alignmentY: { mobile: 'top', tablet: 'center', desktop: 'bottom' } } as SpiritItemProps;
    const { result } = renderHook(() => useItemStyleProps(props));

    expect(result.current.classProps.root).toBe(
      'Item Item--alignmentYTop Item--tablet--alignmentYCenter Item--desktop--alignmentYBottom',
    );
  });

  it('should return disabled item', () => {
    const props = { isDisabled: true } as SpiritItemProps;
    const { result } = renderHook(() => useItemStyleProps(props));

    expect(result.current.classProps.root).toBe('Item disabled text-color-scheme');
  });

  it('should return disabled selected item', () => {
    const props = { isDisabled: true, isSelected: true } as SpiritItemProps;
    const { result } = renderHook(() => useItemStyleProps(props));

    expect(result.current.classProps.root).toBe('Item disabled color-scheme-on-selected-subtle text-color-scheme');
  });

  it('should not pass style props to returned props', () => {
    const props = {
      alignmentY: 'top',
      isDisabled: true,
      isSelected: true,
      size: 'large',
      id: 'item',
    } as SpiritItemProps;
    const { result } = renderHook(() => useItemStyleProps(props));

    expect(result.current.props).toEqual({ id: 'item' });
  });
});
