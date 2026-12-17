'use client';

import { Container, Flex, Header as SpiritHeader, HeaderLogo } from '@alma-oss/spirit-web-react';
import { Menu } from '@local/ui/Menu';
import SpiritLogo from '@local/ui/SpiritLogo';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { routes } from '../../domains/routing/routes';
import FloatingHeader from './FloatingHeader';

// TEMPORARY: the pages that try out the concept of the new header. All the other pages keep the current one.
const FLOATING_HEADER_ROUTES = [routes.design, routes.components];

const hasFloatingHeader = (pathname: string | null) =>
  !!pathname &&
  (pathname === routes.homepage ||
    FLOATING_HEADER_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`)));

interface HeaderProps {
  /**
   * Disables client-side routing for navigation links (logo, etc.) by using
   * a plain `<a>` tag instead of Next.js `Link`.
   *
   * This is necessary on the global not-found page (`global-not-found.tsx`),
   * which renders its own `<html>`/`<body>` outside the normal Next.js layout
   * tree. In that context, `NextLink` performs client-side navigation that
   * changes the URL but cannot re-render the page because there is no router
   * context to handle it.
   *
   * If more issues arise with the not-found page header, consider creating
   * a dedicated simplified header component for error pages instead.
   */
  disableClientRouting?: boolean;
}

const Header = ({ disableClientRouting = false }: HeaderProps) => {
  const pathname = usePathname();

  if (hasFloatingHeader(pathname)) {
    return <FloatingHeader />;
  }

  return (
    <SpiritHeader hasBottomDivider>
      <Container>
        <Flex alignmentX="left" spacingX="space-1000">
          <HeaderLogo
            elementType={disableClientRouting ? 'a' : NextLink}
            href={routes.homepage}
            aria-label="Spirit Development Preview"
          >
            <SpiritLogo />
          </HeaderLogo>
          <Menu />
        </Flex>
      </Container>
    </SpiritHeader>
  );
};

export default Header;
