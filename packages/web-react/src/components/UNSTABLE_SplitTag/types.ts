import type {
  ChildrenProps,
  SpiritDivElementProps,
  StyleProps,
  TextHyphensType,
  TextWordBreakType,
} from '../../types/shared';
import type { TagColor, TagSize } from '../../types/tag';

export interface UnstableSplitTagProps<C = void, S = void>
  extends ChildrenProps, StyleProps, Omit<SpiritDivElementProps, 'color'> {
  color?: TagColor<C>;
  isDisabled?: boolean;
  isSubtle?: boolean;
  /** Props for the nested `DropdownPopover` (e.g. `theme`). */
  popoverProps?: StyleProps;
  size?: TagSize<S>;
  /** Default hyphens strategy for nested Tag segments. */
  textHyphens?: TextHyphensType;
  /** Default word break strategy for nested Tag segments. */
  textWordBreak?: TextWordBreakType;
}

export type SpiritUnstableSplitTagProps<C = void, S = void> = UnstableSplitTagProps<C, S>;
