'use client';

import { ButtonLink, Text } from '@alma-oss/spirit-web-react';
import NextLink from 'next/link';
import { cta } from './content';

// The box uses the on-brand theme of Spirit, so the background, the texts and the button take their colors from its tokens.
const Cta = () => (
  <section className="HomepageCta">
    <div className="HomepageCta__box theme-light-on-brand">
      <div className="HomepageCta__content">
        <div className="HomepageCta__text">
          <h2 className="Homepage__title">{cta.title}</h2>
          <Text size="xlarge" textColor="secondary" marginBottom="space-0" UNSAFE_className="HomepageCta__description">
            {cta.description}
          </Text>
        </div>
        <ButtonLink elementType={NextLink} href={cta.action.href} color="primary" size="large">
          {cta.action.label}
        </ButtonLink>
      </div>
    </div>
  </section>
);

export default Cta;
