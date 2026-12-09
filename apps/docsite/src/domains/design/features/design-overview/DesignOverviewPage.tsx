'use client';

import { ButtonLink, Heading, Text } from '@alma-oss/spirit-web-react';
import Cta from '@local/domains/homepage/Cta';
import { Faq, Footer } from '@local/domains/homepage/Sections';
import TypedTitle from '@local/domains/homepage/TypedTitle';
import Image from 'next/image';
import NextLink from 'next/link';
import { type CSSProperties } from 'react';
import { features, foundations, globalTokens, hero } from './content';
import '@local/domains/homepage/Homepage.scss';
import './DesignOverviewPage.scss';

const Hero = () => (
  <section className="Homepage__section">
    <div className="Homepage__wrap">
      <div className="HomepageHero__label">
        <span
          className="Homepage__square"
          style={{ '--homepage-square': '#4dd7be' } as CSSProperties}
          aria-hidden="true"
        />
        <Heading elementType="p" size="xsmall" fontWeight="semibold" marginBottom="space-0">
          {hero.label}
        </Heading>
      </div>

      <div className="Homepage__grid">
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

      <div className="DesignOverviewHero__images" aria-hidden="true">
        <div className="Homepage__placeholder DesignOverviewHero__image" />
        <div className="Homepage__placeholder DesignOverviewHero__image" />
      </div>

      <dl className="DesignOverviewHero__stats">
        {hero.stats.map(({ value, label }) => (
          <div key={label} className="DesignOverviewHero__stat">
            <Heading elementType="dt" size="small" fontWeight="semibold" marginBottom="space-0">
              {value}
            </Heading>
            <Text elementType="dd" size="small" textColor="secondary" marginBottom="space-0">
              {label}
            </Text>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

// A heading whose first sentence is lighter, and four links with a picture next to the text, two in a row.
const Foundations = () => (
  <section className="Homepage__section">
    <div className="Homepage__wrap">
      <Heading
        elementType="h2"
        size="medium"
        fontWeight="semibold"
        marginBottom="space-0"
        UNSAFE_className="DesignOverview__title"
      >
        <span className="DesignOverviewFoundations__lead">{foundations.title.lead}</span> {foundations.title.rest}
      </Heading>

      <ul className="DesignOverviewFoundations__list">
        {foundations.items.map(({ title, href, description }) => (
          <li key={title}>
            <NextLink href={href} className="DesignOverview__link DesignOverviewFoundations__item">
              <span className="Homepage__placeholder DesignOverviewFoundations__image" aria-hidden="true" />
              <span className="Homepage__text">
                <Heading elementType="h3" size="xsmall" fontWeight="semibold" marginBottom="space-0">
                  {title}
                </Heading>
                <Text textColor="secondary" marginBottom="space-0">
                  {description}
                </Text>
              </span>
            </NextLink>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

// A row of small tiles, each one leads to the page of one group of tokens.
const GlobalTokens = () => (
  <section className="Homepage__section">
    <div className="Homepage__wrap">
      <div className="DesignOverview__title DesignOverview__header">
        <Heading elementType="h2" size="medium" fontWeight="semibold" marginBottom="space-0">
          {globalTokens.title}
        </Heading>
        <Text size="large" textColor="secondary" marginBottom="space-0">
          {globalTokens.description}
        </Text>
      </div>

      <ul className="DesignOverviewTokens__list">
        {globalTokens.items.map(({ title, picture, href }) => (
          <li key={title}>
            <NextLink href={href} className="DesignOverview__link DesignOverviewTokens__item">
              <span className="Homepage__placeholder DesignOverviewTokens__image" aria-hidden="true">
                <Image src={`/design-overview/${picture}.svg`} alt="" width={120} height={96} />
              </span>
              <Heading elementType="h3" size="xsmall" fontWeight="semibold" marginBottom="space-0">
                {title}
              </Heading>
            </NextLink>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

// Rows with a picture on one side and a text on the other, each one a section of its own with a line above it.
// The sides turn around in every next row.
const Features = () =>
  features.map(({ eyebrow, title, description, points, color }, index) => (
    // eslint-disable-next-line react/no-array-index-key -- the placeholder rows share one text
    <section key={index} className="Homepage__section">
      <div className="Homepage__wrap">
        <div
          className={`DesignOverviewFeatures__row${index % 2 === 1 ? ' DesignOverviewFeatures__row--reversed' : ''}`}
          style={{ '--homepage-square': color, '--design-overview-feature': color } as CSSProperties}
        >
          <div className="Homepage__placeholder DesignOverviewFeatures__image" aria-hidden="true" />
          <div className="DesignOverviewFeatures__body">
            <div className="DesignOverviewFeatures__text">
              <Text fontWeight="semibold" marginBottom="space-500" UNSAFE_className="DesignOverviewFeatures__eyebrow">
                {eyebrow}
              </Text>
              <Heading elementType="h2" size="medium" fontWeight="semibold" marginBottom="space-0">
                {title}
              </Heading>
              <Text size="large" textColor="secondary" marginBottom="space-0">
                {description}
              </Text>
            </div>
            <ul className="DesignOverviewFeatures__points">
              {points.map((point, pointIndex) => (
                // eslint-disable-next-line react/no-array-index-key -- the placeholder points share one text
                <li key={pointIndex} className="DesignOverviewFeatures__point">
                  <span className="Homepage__square" aria-hidden="true" />
                  <Heading elementType="span" size="xsmall" fontWeight="semibold" marginBottom="space-0">
                    {point}
                  </Heading>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  ));

// The Design page from Figma. It shares the layout, the lines between sections, the FAQ, the call to action
// and the footer with the homepage. The gray areas are placeholders for images.
const DesignOverviewPage = () => (
  <div className="Homepage DesignOverview" id="top">
    <Hero />
    <Foundations />
    <GlobalTokens />
    <Features />
    <Faq />
    <Cta />
    <Footer />
  </div>
);

export default DesignOverviewPage;
