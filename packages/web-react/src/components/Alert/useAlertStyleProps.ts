import classNames from 'classnames';
import { useClassNamePrefix, useColorSchemeClassName } from '../../hooks';
import { type AlertBaseProps, type AlertProps } from '../../types';

export interface AlertStyle {
  /** className props */
  classProps: string;
  /** props to be passed to the element */
  props: AlertBaseProps;
}

export function useAlertStyleProps<C = void>(props: AlertProps<C>): AlertStyle {
  const { color, isCentered, ...modifiedProps } = props;

  const alertClass = useClassNamePrefix('Alert');
  const alertColorClass = `${alertClass}--${color}`;
  const alertCenteredClass = `${alertClass}--center`;
  const alertColorSchemeClass = useColorSchemeClassName({ color: String(color), isSubtle: true });

  return {
    classProps: classNames(alertClass, {
      [alertColorClass]: color,
      [alertColorSchemeClass]: color,
      [alertCenteredClass]: isCentered,
    }),
    props: modifiedProps,
  };
}
