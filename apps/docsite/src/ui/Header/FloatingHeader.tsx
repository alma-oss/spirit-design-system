'use client';

import { Button } from '@alma-oss/spirit-web-react';
import { Menu } from '@local/ui/Menu';
import NextLink from 'next/link';
import React from 'react';
import { routes } from '../../domains/routing/routes';
import SpiritWordmark from './SpiritWordmark';
import { useHeaderState } from './useHeaderState';
import './FloatingHeader.scss';

// A concept of the new header: the logo, the menu and two buttons. It drops in from above when the page
// loads and stays at the top of the screen. A line is under it from the start; the bar gets its background once the page has scrolled.
const FloatingHeader = () => {
  // Over a dark part of the page (the hero of the homepage) the header takes the on-brand theme too.
  const { state, isInverted } = useHeaderState();

  return (
    <header className={`FloatingHeader FloatingHeader--${state}`}>
      <div className={`FloatingHeader__bar${isInverted ? ' FloatingHeader__bar--inverted theme-light-on-brand' : ''}`}>
        <div className="FloatingHeader__inner">
          <NextLink href={routes.homepage} className="FloatingHeader__logo" aria-label="Spirit Design System">
            <SpiritWordmark />
          </NextLink>
          <Menu />
          {/* The buttons lead nowhere for now. */}
          <div className="FloatingHeader__actions">
            <Button color="secondary" size="small">
              Register
            </Button>
            <Button color="primary" size="small">
              Log In
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default FloatingHeader;
