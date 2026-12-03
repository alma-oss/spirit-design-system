import classNames from 'classnames';
import { CLASS_NAME_DISABLED } from '../../constants';
import { useAlignmentClass, useColorSchemeClassName } from '../../hooks';
import { useClassNamePrefix } from '../../hooks/useClassNamePrefix';
import { type ItemAlignmentYType, type ItemStyleProps } from '../../types';
import { ItemColorsExtended } from './constants';

export interface ItemStyles {
  /** className props */
  classProps: {
    content: string;
    root: string;
    slot: string;
  };
  /** props to be passed to the element */
  props: ItemStyleProps;
}

export function useItemStyleProps<P extends ItemStyleProps>(props: P): ItemStyles {
  const { alignmentY, isDisabled, isSelected, size, ...restProps } = props;
  const itemClass = useClassNamePrefix('Item');
  const itemSizeClass = `${itemClass}--${size}`;
  const itemSelectedColorSchemeClass = useColorSchemeClassName({ color: ItemColorsExtended.SELECTED, isSubtle: true });
  const bgColorSchemeClass = useClassNamePrefix('bg-color-scheme');
  const textColorSchemeClass = useClassNamePrefix('text-color-scheme');
  const itemContentClass = `${itemClass}__content`;
  const itemSlotClass = `${itemClass}__slot`;

  return {
    classProps: {
      content: itemContentClass,
      root: classNames(itemClass, {
        [useAlignmentClass(itemClass, alignmentY as ItemAlignmentYType, 'alignmentY')]: alignmentY,
        [CLASS_NAME_DISABLED]: isDisabled,
        [itemSizeClass]: size,
        [itemSelectedColorSchemeClass]: isSelected,
        [bgColorSchemeClass]: isSelected && !isDisabled,
        [textColorSchemeClass]: isDisabled,
      }),
      slot: itemSlotClass,
    },
    props: restProps,
  };
}
