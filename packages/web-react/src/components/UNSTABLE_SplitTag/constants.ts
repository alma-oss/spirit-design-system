import { SizesExtended } from '../../constants';
import type { SizeExtendedDictionaryType, StyleProps } from '../../types';

/** Default props for the nested `DropdownPopover` (overridable via `popoverProps`). */
export const DEFAULT_POPOVER_PROPS: StyleProps = {
  theme: 'theme-light-default',
};

export const UNSTABLE_SPLIT_TAG_CONTROL_BUTTON_SIZE_MAP: Record<
  NonNullable<SizeExtendedDictionaryType>,
  SizeExtendedDictionaryType
> = {
  [SizesExtended.XSMALL]: SizesExtended.XSMALL,
  [SizesExtended.SMALL]: SizesExtended.XSMALL,
  [SizesExtended.MEDIUM]: SizesExtended.XSMALL,
  [SizesExtended.LARGE]: SizesExtended.SMALL,
  [SizesExtended.XLARGE]: SizesExtended.SMALL,
};
