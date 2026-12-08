'use client';

import React, { type ComponentProps } from 'react';
import { DropdownPopover } from '../Dropdown';

type MenuPopoverProps = Omit<ComponentProps<typeof DropdownPopover>, 'role' | 'enableAutoFocus'>;

// The `MenuList` inside is the popup the trigger controls, so the popover announces nothing and
// leaves the keyboard and the focus on open to the list.
const MenuPopover = (props: MenuPopoverProps) => (
  <DropdownPopover {...props} role="presentation" enableAutoFocus={false} />
);

MenuPopover.spiritComponent = 'MenuPopover';

export default MenuPopover;
