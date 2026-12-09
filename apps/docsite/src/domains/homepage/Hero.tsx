'use client';

import { ButtonLink, Heading, Text } from '@alma-oss/spirit-web-react';
import NextLink from 'next/link';
import { hero } from './content';
import TypedTitle from './TypedTitle';

// The homepage hero: the title with the typed word, two buttons, a description and a place for an image.
const Hero = () => (
  <section className="Homepage__section HomepageHero">
    <div className="Homepage__wrap">
      <div className="HomepageHero__label">
        <span className="Homepage__square HomepageHero__square" aria-hidden="true" />
        <Heading elementType="p" size="xsmall" fontWeight="semibold" marginBottom="space-0">
          {hero.label}
        </Heading>
      </div>

      <div className="Homepage__grid HomepageHero__intro">
        <div className="HomepageHero__main">
          <TypedTitle {...hero.title} />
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
