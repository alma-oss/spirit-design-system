'use client';

import { Heading, Link } from '@alma-oss/spirit-web-react';
import NextLink from 'next/link';
import React from 'react';
import { type DesignOverviewItem } from '../types';

type ItemTitleProps = Pick<DesignOverviewItem, 'title' | 'href'>;

// The title of a tile or a card. It links to the page of the item, and the link covers the whole item.
// An item without a page keeps the color of a link, but it is not an anchor.
const ItemTitle = ({ title, href = undefined }: ItemTitleProps) => (
  <Heading elementType="h3" size="xsmall" fontWeight="semibold" marginBottom="space-0">
    <Link
      elementType={href ? NextLink : 'span'}
      href={href}
      color="primary"
      underlined="never"
      isStretched={Boolean(href)}
    >
      {title}
    </Link>
  </Heading>
);

export default ItemTitle;
