'use client';

import React from 'react';
import { useDisclosureState } from '../../hooks';
import Menu from './Menu';
import { type UncontrolledMenuProps } from './types';

const UncontrolledMenu = (props: UncontrolledMenuProps) => {
  const { isExpanded, toggle } = useDisclosureState({});

  return <Menu {...props} isOpen={isExpanded} onToggle={toggle} />;
};

UncontrolledMenu.spiritComponent = 'UncontrolledMenu';

export default UncontrolledMenu;
