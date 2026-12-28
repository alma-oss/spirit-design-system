import React, { useEffect, useState } from 'react';
import { Button } from '../../Button';
import { Tooltip, TooltipPopover, TooltipTrigger } from '..';

const STORAGE_KEY = 'my-tooltip-react';

const TooltipDismissibleViaJS = () => {
  const [open, setOpen] = useState(false);

  // `localStorage` does not exist during server rendering, so the saved state is read after mounting.
  useEffect(() => {
    setOpen(localStorage.getItem(STORAGE_KEY) === 'true');
  }, []);

  const handleToggle = (isOpen: boolean) => {
    localStorage.setItem(STORAGE_KEY, isOpen.toString());
    setOpen(isOpen);
  };

  return (
    <>
      <p>Saves data to local storage.</p>
      <Tooltip
        id="tooltip-dismissible-via-js"
        isOpen={open}
        onToggle={handleToggle}
        placement="right"
        isDismissible
        trigger={['click']}
      >
        <TooltipTrigger elementType={Button}>I have a tooltip 😎</TooltipTrigger>
        <TooltipPopover>Close me</TooltipPopover>
      </Tooltip>
    </>
  );
};

export default TooltipDismissibleViaJS;
