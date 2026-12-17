'use client';

import { ButtonLink, Text } from '@alma-oss/spirit-web-react';
import NextLink from 'next/link';
import { cta as defaultContent } from './content';

interface CtaProps {
  // The texts and the button of the block. The homepage ones are used when none are given.
  content?: typeof defaultContent;
}

// The box uses the on-brand theme of Spirit, so the background, the texts and the button take their colors from its tokens.
const Cta = ({ content: cta = defaultContent }: CtaProps) => (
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
