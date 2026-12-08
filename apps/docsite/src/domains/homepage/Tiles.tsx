'use client';

import { ButtonLink, Heading, Text } from '@alma-oss/spirit-web-react';
import NextLink from 'next/link';
import Reveal from './Reveal';

interface Tile {
  title: string;
  description: string;
}

interface TilesProps {
  title: string;
  description: string;
  action: { label: string; href: string };
  tiles: Tile[];
}

// A heading with a button on top and a bento grid of tiles below it. The first tile is as tall as two rows.
const Tiles = ({ title, description, action, tiles }: TilesProps) => (
  <section className="Homepage__section">
    <div className="Homepage__wrap">
      <div className="Homepage__grid">
        <div className="HomepageTiles__header">
          <Reveal>
            <Heading elementType="h2" size="medium" fontWeight="semibold" marginBottom="space-0">
              {title}
            </Heading>
          </Reveal>
          <Reveal order={1}>
            <Text size="large" textColor="secondary" marginBottom="space-0">
              {description}
            </Text>
          </Reveal>
        </div>
        <div className="HomepageTiles__action">
          <ButtonLink elementType={NextLink} href={action.href} color="secondary" size="medium">
            {action.label}
          </ButtonLink>
        </div>
      </div>

      <ul className="HomepageTiles__list">
        {tiles.map((tile, index) => (
          // eslint-disable-next-line react/no-array-index-key -- the placeholder tiles share one text
          <li key={index} className={`HomepageTiles__tile${index === 0 ? ' HomepageTiles__tile--tall' : ''}`}>
            <div className="HomepageTiles__slot" aria-hidden="true" />
            <div className="HomepageTiles__text">
              <Heading elementType="h3" size="xsmall" fontWeight="semibold" marginBottom="space-0">
                {tile.title}
              </Heading>
              <Text textColor="secondary" marginBottom="space-0">
                {tile.description}
              </Text>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Tiles;
