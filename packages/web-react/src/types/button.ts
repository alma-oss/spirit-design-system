import { type ElementType } from 'react';
import type {
  ButtonSizesType,
  ButtonType,
  ChildrenProps,
  ClickEvents,
  ComponentButtonColorNamesType,
  ContextProps,
  EmotionColorNamesType,
  PolymorphicComponentProps,
  RouterLinkProps,
  SingleOrResponsive,
  SpaceToken,
  StyleProps,
} from './shared';

/** ===== BASE API ===== */
export type ButtonColor<C> = ComponentButtonColorNamesType<C> | EmotionColorNamesType<C>;
export type ButtonSize<S> = keyof S extends never ? ButtonSizesType : ButtonSizesType | S;

export interface ButtonBaseProps extends ChildrenProps, StyleProps, ClickEvents, ContextProps {}

/** ===== STYLE API ===== */
export interface ButtonStyleProps<C = void, S = void> extends ButtonBaseProps {
  /**
   * The color variant of the button, either a component color or an emotion color.
   *
   * @default 'primary'
   */
  color?: ButtonColor<C>;
  /**
   * Whether the button is disabled.
   *
   * @default false
   */
  isDisabled?: boolean;
  /**
   * Whether the button should be in a loading state. A loading button is disabled and shows a Spinner.
   *
   * @default false
   */
  isLoading?: boolean;
  /**
   * Whether the button should be symmetrical. Use an object to set responsive values,
   * for example `{ mobile: true, tablet: false }`.
   *
   * @default false
   */
  isSymmetrical?: SingleOrResponsive<boolean>;
  /**
   * The size variant of the button.
   *
   * @default 'medium'
   */
  size?: ButtonSize<S>;
  /**
   * Applies custom spacing between button content items.
   * Use an object to set responsive values, for example `{ mobile: 'space-300', tablet: 'space-400' }`.
   *
   * @default 'space-400'
   */
  spacing?: SingleOrResponsive<SpaceToken>;
}

/** Style props for link-styled buttons (`ButtonLink`, pagination prev/next); includes router integration. */
export type ButtonLinkStyleProps<C = void, S = void> = ButtonStyleProps<C, S> & RouterLinkProps;

/** ===== INTERNAL API ===== */
export interface ButtonProps<C = void, S = void> extends ButtonStyleProps<C, S> {
  /**
   * The type of the button, which sets its behavior when used in an HTML form.
   *
   * @default 'button'
   */
  type?: ButtonType;
}

/** ===== PUBLIC API ===== */
export type SpiritButtonProps<E extends ElementType = 'button', C = void, S = void> = PolymorphicComponentProps<
  E,
  ButtonProps<C, S>
>;
export type SpiritButtonLinkProps<E extends ElementType = 'a', C = void, S = void> = PolymorphicComponentProps<
  E,
  Omit<ButtonProps<C, S>, 'type'> & RouterLinkProps
>;
