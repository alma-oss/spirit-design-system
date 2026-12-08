import React, { useState } from 'react';
import { Button } from '../../Button';
import { Item } from '../../Item';
import { Label } from '../../Label';
import Dropdown from '../Dropdown';
import DropdownPopover from '../DropdownPopover';
import DropdownTrigger from '../DropdownTrigger';

const DropdownCompact = () => {
  const [isOpen, setIsOpen] = useState(false);
  const onToggle = () => setIsOpen(!isOpen);

  return (
    <Dropdown id="dropdown-compact" isOpen={isOpen} onToggle={onToggle}>
      <DropdownTrigger elementType={Button}>Button as anchor</DropdownTrigger>
      <DropdownPopover aria-label="Options" isCompact>
        <Item elementType="a" href="#">
          <Label>Action</Label>
        </Item>
        <Item elementType="a" href="#">
          <Label>Another action</Label>
        </Item>
      </DropdownPopover>
    </Dropdown>
  );
};

export default DropdownCompact;
