import classNames from 'classnames';
import { useClassNamePrefix, useColorSchemeClassName } from '../../hooks';
import { type ToastBarProps } from '../../types';
import { ToastColorsExtended } from '.';

export const useToastBarStyleProps = (props: ToastBarProps) => {
  const { color, isDismissible, ...restProps } = props;

  const toastBarClass = useClassNamePrefix('ToastBar');
  const toastBarBoxClass = `${toastBarClass}__box`;
  const toastBarContainerClass = `${toastBarClass}__container`;
  const toastBarContentClass = `${toastBarClass}__content`;
  const toastBarLinkClass = `${toastBarClass}__link`;
  const toastBarLinkUnderlinedClass = useClassNamePrefix('link-underlined');
  const toastBarColorClass = `${toastBarClass}--${color || ToastColorsExtended.NEUTRAL}`;
  const toastBarDismissibleClass = `${toastBarClass}--dismissible`;
  const resolvedColor = color ?? ToastColorsExtended.NEUTRAL;
  const toastBarColorSchemeClass = useColorSchemeClassName({ color: String(resolvedColor), isSubtle: false });

  return {
    classProps: {
      root: classNames(
        toastBarClass,
        toastBarColorClass,
        isDismissible && toastBarDismissibleClass,
        toastBarColorSchemeClass,
      ),
      box: toastBarBoxClass,
      container: toastBarContainerClass,
      content: toastBarContentClass,
      link: classNames(toastBarLinkClass, toastBarLinkUnderlinedClass),
    },
    props: restProps,
  };
};
