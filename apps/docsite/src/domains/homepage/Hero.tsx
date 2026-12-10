'use client';

import { ButtonLink, Text } from '@alma-oss/spirit-web-react';
import NextLink from 'next/link';
import { hero } from './content';
import PageLabel from './PageLabel';
import TypedTitle from './TypedTitle';

// The homepage hero: the title with the typed word, two buttons, a description and a place for an image.
const Hero = () => (
  <section className="Homepage__section HomepageHero">
    <div className="Homepage__wrap">
      <PageLabel section="spirit">{hero.label}</PageLabel>

      <div className="Homepage__grid HomepageHero__intro">
        <div className="HomepageHero__main">
          <TypedTitle {...hero.title} section="spirit" />
          <div className="HomepageHero__actions">
            <ButtonLink elementType={NextLink} href={hero.primaryAction.href} color="primary" size="medium">
              {hero.primaryAction.label}
            </ButtonLink>
            <ButtonLink elementType={NextLink} href={hero.secondaryAction.href} color="secondary" size="medium">
              {hero.secondaryAction.label}
            </ButtonLink>
          </div>
        </div>
        <div className="HomepageHero__description">
          <Text size="large" textColor="secondary" marginBottom="space-0">
            {hero.description}
          </Text>
        </div>
      </div>

      <div className="Homepage__placeholder HomepageHero__image" aria-hidden="true" />
    </div>
  </section>
);

export default Hero;
