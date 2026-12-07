import { type ChildrenProps, type DropdownProps, type SpiritDivElementProps } from '../../types';

/** `Menu` shares the `Dropdown` shell props; the `id` is optional and generated when omitted. */
export interface MenuProps extends Omit<DropdownProps, 'id'> {
  id?: string;
}

export interface SpiritMenuProps extends MenuProps {
  isOpen: boolean;
  onToggle: () => void;
}

export interface UncontrolledMenuProps extends MenuProps {}

/** The element with `role="menu"`; its `id` comes from the `Menu` so the trigger can control it. */
export interface MenuListProps extends ChildrenProps {}

export interface SpiritMenuListProps extends MenuListProps, Omit<SpiritDivElementProps, 'role' | 'id'> {}
