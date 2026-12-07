'use client';

import React, { type ElementType, type Ref, forwardRef, useContext, useMemo, useRef } from 'react';
import { SizesExtended } from '../../constants';
import {
  ContextPropsProvider,
  InlineElementsContext,
  ListItemsContext,
  UniversalProvider,
  useContextProps,
} from '../../context';
import { useStyleProps } from '../../hooks';
import { type ItemBaseProps, type PolymorphicComponent, type PolymorphicRef, type SpiritItemProps } from '../../types';
import { filterDOMProps, mergeProps, mergeRefs, mergeStyleProps } from '../../utils';
import { useMenuItem } from '../Menu/useMenuItem';
import { useItemStyleProps } from './useItemStyleProps';

const defaultProps: Partial<SpiritItemProps> = {
  elementType: 'div',
  size: SizesExtended.MEDIUM,
};

const _Item = <E extends ElementType = 'div'>(props: SpiritItemProps<E>, ref: PolymorphicRef<E>): React.JSX.Element => {
  const listItemsProps = useContext(ListItemsContext) ?? {};
  const mergedProps = useContextProps<Partial<SpiritItemProps<E>>>(props, 'item');
  const propsWithDefaults = mergeProps(defaultProps, listItemsProps, mergedProps);
  const { children, elementType, endSlot, isDisabled, isSelected, size, startSlot, ...restProps } = propsWithDefaults;
  const Component = elementType as ElementType;
  const itemRef = useRef<HTMLElement>(null);
  const { classProps, props: modifiedProps } = useItemStyleProps({
    isSelected,
    isDisabled,
    size,
    ...restProps,
  });
  const { styleProps, props: otherProps } = useStyleProps(modifiedProps);
  const mergedStyleProps = mergeStyleProps(Component, { classProps: classProps.root, styleProps, otherProps });
  const { isInMenu } = useMenuItem(itemRef);
  const mergedRef = useMemo(() => mergeRefs(itemRef, ref as Ref<HTMLElement>), [ref]);

  const isButtonElement = Component === 'button';

  return (
    <ContextPropsProvider
      value={{
        isDisabled,
        label: { isStretched: true, size },
      }}
    >
      <UniversalProvider values={[[InlineElementsContext, { elementType: 'span' }]]}>
        <Component
          {...(isButtonElement && { type: 'button' })}
          {...filterDOMProps(otherProps)}
          {...mergedStyleProps}
          disabled={!!isDisabled && isButtonElement}
          // A custom `elementType` may not take a ref, so the menu ref is only added where a menu needs it.
          ref={isInMenu ? mergedRef : ref}
        >
          {startSlot && (
            <span className={classProps.slot} role="presentation">
              {startSlot}
            </span>
          )}
          <span className={classProps.content} role="presentation">
            {children}
          </span>
          {endSlot && (
            <span className={classProps.slot} role="presentation">
              {endSlot}
            </span>
          )}
        </Component>
      </UniversalProvider>
    </ContextPropsProvider>
  );
};

const Item = forwardRef<HTMLDivElement, SpiritItemProps<'div'>>(_Item) as unknown as PolymorphicComponent<
  'div',
  ItemBaseProps
>;

Item.spiritComponent = 'Item';
Item.displayName = 'Item';

export default Item;
