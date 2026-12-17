'use client';

import {
  Button,
  Dropdown,
  DropdownPopover,
  DropdownTrigger,
  Icon,
  Item,
  Label,
  SplitButton,
  Toast,
  ToastBar,
  ToastBarMessage,
  VisuallyHidden,
} from '@alma-oss/spirit-web-react';
import React, { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { type PageLink } from './pageLinks';

const TOAST_DURATION = 3000;

interface PageActionsProps {
  links: readonly PageLink[];
}

// Shares the page: the button copies its address and nothing else. The menu next to it opens the page elsewhere.
const PageActions = ({ links }: PageActionsProps) => {
  const id = useId();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isToastOpen, setIsToastOpen] = useState(false);
  const [canPortal, setCanPortal] = useState(false);

  useEffect(() => setCanPortal(true), []);

  useEffect(() => {
    if (!isToastOpen) {
      return undefined;
    }

    const timeout = window.setTimeout(() => setIsToastOpen(false), TOAST_DURATION);

    return () => window.clearTimeout(timeout);
  }, [isToastOpen]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setIsToastOpen(true);
    } catch {
      // A denied clipboard write must not report success.
    }
  };

  const openAction = (href: string) => {
    setIsDropdownOpen(false);
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <SplitButton color="secondary" size="small">
        <Button isSymmetrical onClick={copyLink} aria-label="Copy link to this page" title="Copy link">
          <Icon name="link" />
        </Button>
        <Dropdown
          id={`${id}-page-actions`}
          isOpen={isDropdownOpen}
          onToggle={() => setIsDropdownOpen((isOpen) => !isOpen)}
          placement="bottom-end"
        >
          <DropdownTrigger elementType={Button}>
            <VisuallyHidden>More page actions</VisuallyHidden>
            <Icon name="chevron-down" />
          </DropdownTrigger>
          <DropdownPopover aria-label="Page actions">
            {links.map((link) => (
              <Item key={link.label} elementType="button" onClick={() => openAction(link.href)}>
                <Label>{link.label}</Label>
              </Item>
            ))}
          </DropdownPopover>
        </Dropdown>
      </SplitButton>
      {canPortal
        ? createPortal(
            <Toast alignmentX="center" alignmentY="bottom">
              <ToastBar id={`${id}-toast`} isOpen={isToastOpen}>
                <ToastBarMessage>Link copied</ToastBarMessage>
              </ToastBar>
            </Toast>,
            document.body,
          )
        : null}
    </>
  );
};

export default PageActions;
