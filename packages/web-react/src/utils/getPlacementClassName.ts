import classNames from 'classnames';
import type { PlacementDictionaryType } from '../types/shared';
import { applyClassNamePrefix } from './classname';

/**
 * Returns placement CSS class names for use with shared placement helpers.
 *
 * @param placement - Placement value (e.g. 'top', 'bottom-start')
 * @param options - Optional config
 * @param options.isControlled - When true, adds 'placement-controlled' for Floating UI–positioned elements
 * @param options.prefix - Class name prefix applied to every returned class
 */
export function getPlacementClassName(
  placement: PlacementDictionaryType | undefined,
  options?: { isControlled?: boolean; prefix?: string | null },
): string {
  if (!placement) {
    return '';
  }

  const prefixClassName = applyClassNamePrefix(options?.prefix);

  return classNames(prefixClassName(`placement-${placement}`), {
    [prefixClassName('placement-controlled')]: options?.isControlled,
  });
}
