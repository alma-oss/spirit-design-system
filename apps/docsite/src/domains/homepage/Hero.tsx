'use client';

import { Text } from '@alma-oss/spirit-web-react';
import { hero } from './content';

// The homepage hero: the title, a description and a place for an image.
const Hero = () => (
  <section className="Homepage__section HomepageHero">
    <div className="Homepage__wrap">
      <div className="Homepage__grid HomepageHero__intro">
        <div className="HomepageHero__main">
          <h1 className="HomepageHero__title">{hero.title}</h1>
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
