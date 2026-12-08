'use client';

import { ButtonLink, Heading, Text } from '@alma-oss/spirit-web-react';
import { MeshGradient } from '@paper-design/shaders-react';
import NextLink from 'next/link';
import { cta } from './content';
import Reveal from './Reveal';

// A temporary background. The final gradient will be chosen later.
const GRADIENT_COLORS = ['#3c2480', '#2a1763', '#6a42d9', '#8f66ff'];

// The content uses the on-brand theme of Spirit, so the texts and the button take their colors from its tokens.
const Cta = () => (
  <section className="HomepageCta">
    <div className="HomepageCta__box">
      <MeshGradient
        colors={GRADIENT_COLORS}
        distortion={0.8}
        swirl={0.2}
        speed={0.3}
        className="HomepageCta__gradient"
        aria-hidden="true"
      />
      <div className="HomepageCta__content theme-light-on-brand">
        <div className="HomepageCta__text">
          <Reveal>
            <Heading elementType="h2" size="xlarge" fontWeight="semibold" marginBottom="space-0" textColor="primary">
              {cta.title}
            </Heading>
          </Reveal>
          <Reveal order={1}>
            <Text size="large" textColor="secondary" marginBottom="space-0" UNSAFE_className="HomepageCta__description">
              {cta.description}
            </Text>
          </Reveal>
        </div>
        <ButtonLink elementType={NextLink} href={cta.action.href} color="primary" size="medium">
          {cta.action.label}
        </ButtonLink>
      </div>
    </div>
  </section>
);

export default Cta;
