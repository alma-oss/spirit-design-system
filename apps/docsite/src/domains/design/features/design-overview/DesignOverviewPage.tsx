'use client';

import { Container, Heading, Link, Text } from '@alma-oss/spirit-web-react';
import Image from 'next/image';
import NextLink from 'next/link';
import React from 'react';
import { DESIGN_OVERVIEW_RESOURCES, DESIGN_OVERVIEW_SECTIONS, type DesignOverviewItem } from './designOverviewSections';
import './DesignOverviewPage.scss';

const PAGE_TITLE = 'Design';
const PAGE_DESCRIPTION = 'Take a look at the basic settings of the design system.';

// The title of a tile or a card. It links to the page of the item, and the link covers the whole item.
const ItemTitle = ({ title, href = '' }: Pick<DesignOverviewItem, 'title' | 'href'>) => (
  <Heading
    elementType="h3"
    size="xsmall"
    fontWeight="semibold"
    marginBottom="space-0"
    UNSAFE_className="DesignOverview__title"
  >
    {href ? (
      <Link elementType={NextLink} href={href} color="primary" underlined="never" isStretched>
        {title}
      </Link>
    ) : (
      title
    )}
  </Heading>
);

// The pictures are drawn like the pictures of the components and sit in the middle of a gray tile.
const Picture = ({ picture }: Pick<DesignOverviewItem, 'picture'>) => (
  <Image src={`/design-overview/${picture}.svg`} alt="" width={120} height={96} className="DesignOverview__image" />
);

const OverviewTile = ({ title, description, href = '', picture }: DesignOverviewItem) => (
  <li className="DesignOverview__tile">
    <div className="DesignOverview__picture">
      <Picture picture={picture} />
    </div>
    <div className="DesignOverview__text">
      <ItemTitle title={title} href={href} />
      <Text elementType="p" size="small" textColor="secondary" marginBottom="space-0">
        {description}
      </Text>
    </div>
  </li>
);

const OverviewCard = ({ title, description, href = '', picture }: DesignOverviewItem) => (
  <li className="DesignOverview__card">
    <div className="DesignOverview__picture DesignOverview__picture--card">
      <Picture picture={picture} />
    </div>
    <div className="DesignOverview__text DesignOverview__text--card">
      <ItemTitle title={title} href={href} />
      <Text elementType="p" textColor="secondary" marginBottom="space-0">
        {description}
      </Text>
    </div>
  </li>
);

// The landing page of the Design section: a header, the design resources, and a section for each group of pages.
// It has no side columns. The header takes the whole frame of the page, the rest keeps to the width of the widest Spirit
// container like the components listing.
const DesignOverviewPage = () => (
  <div className="DesignOverview">
    <Container size="xlarge">
      <header className="DesignOverview__hero">
        <div className="DesignOverview__heroText">
          <Heading elementType="h1" size="xlarge" fontWeight="semibold" marginBottom="space-0">
            {PAGE_TITLE}
          </Heading>
          <Text elementType="p" size="large" marginBottom="space-0">
            {PAGE_DESCRIPTION}
          </Text>
        </div>
      </header>
    </Container>

    <Container size="xlarge" UNSAFE_className="DesignOverview__content">
      <ul className="DesignOverview__tiles" aria-label="Design resources">
        {DESIGN_OVERVIEW_RESOURCES.map((item) => (
          <OverviewTile key={item.title} {...item} />
        ))}
      </ul>

      {DESIGN_OVERVIEW_SECTIONS.map(({ id, title, description, cards, tiles }) => (
        <section key={id} className="DesignOverview__section" aria-labelledby={`${id}-heading`}>
          <div className="DesignOverview__sectionHeader">
            <Heading elementType="h2" size="large" fontWeight="semibold" marginBottom="space-0" id={`${id}-heading`}>
              {title}
            </Heading>
            <Text elementType="p" size="large" textColor="secondary" marginBottom="space-0">
              {description}
            </Text>
          </div>
          {cards && (
            <ul className="DesignOverview__cards">
              {cards.map((item) => (
                <OverviewCard key={item.title} {...item} />
              ))}
            </ul>
          )}
          {tiles && (
            <ul className="DesignOverview__tiles">
              {tiles.map((item) => (
                <OverviewTile key={item.title} {...item} />
              ))}
            </ul>
          )}
        </section>
      ))}
    </Container>
  </div>
);

export default DesignOverviewPage;
