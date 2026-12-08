'use client';

import { ButtonLink, Heading, Text } from '@alma-oss/spirit-web-react';
import NextLink from 'next/link';
import { useEffect, useState } from 'react';
import { hero } from './content';
import Reveal from './Reveal';

const { start, lead, words } = hero.title;

// Timing of the typing, in milliseconds.
const HOLD_DELAY = 2000;
const DELETE_DELAY = 35;
const TYPE_DELAY = 65;

type Phase = 'hold' | 'delete' | 'type';

// The last word of the title is deleted letter by letter and the next one is typed in its place.
const Hero = () => {
  const [typing, setTyping] = useState({ wordIndex: 0, length: words[0].length, phase: 'hold' as Phase });
  const { wordIndex, length, phase } = typing;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const step = () => {
      if (phase === 'hold') {
        setTyping({ wordIndex, length, phase: 'delete' });
      } else if (phase === 'delete') {
        setTyping(
          length > 0
            ? { wordIndex, length: length - 1, phase }
            : { wordIndex: (wordIndex + 1) % words.length, length: 0, phase: 'type' },
        );
      } else {
        setTyping(
          length < words[wordIndex].length
            ? { wordIndex, length: length + 1, phase }
            : { wordIndex, length, phase: 'hold' },
        );
      }
    };

    const delays = { hold: HOLD_DELAY, delete: DELETE_DELAY, type: TYPE_DELAY };
    const timer = setTimeout(step, delays[phase]);

    return () => clearTimeout(timer);
  }, [wordIndex, length, phase]);

  return (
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
            <Reveal>
              <Heading
                elementType="h1"
                size="xlarge"
                fontWeight="semibold"
                marginBottom="space-0"
                aria-label={`${start} ${lead} ${words[0]}`}
              >
                <span className="HomepageHero__line" aria-hidden="true">
                  {start}{' '}
                </span>
                <span className="HomepageHero__line" aria-hidden="true">
                  {lead}{' '}
                  <span className="HomepageHero__slot">
                    {words.map((word) => (
                      <span key={word} className="HomepageHero__sizer">
                        {word}_
                      </span>
                    ))}
                    <span className="HomepageHero__typed">
                      {words[wordIndex].slice(0, length)}
                      <span className={`HomepageHero__cursor${phase === 'hold' ? ' is-blinking' : ''}`}>_</span>
                    </span>
                  </span>
                </span>
              </Heading>
            </Reveal>
            <Reveal order={1}>
              <div className="HomepageHero__actions">
                <ButtonLink elementType={NextLink} href={hero.primaryAction.href} color="primary" size="medium">
                  {hero.primaryAction.label}
                </ButtonLink>
                <ButtonLink elementType={NextLink} href={hero.secondaryAction.href} color="secondary" size="medium">
                  {hero.secondaryAction.label}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
          <div className="HomepageHero__description">
            <Reveal order={2}>
              <Text size="large" textColor="secondary" marginBottom="space-0">
                {hero.description}
              </Text>
            </Reveal>
          </div>
        </div>

        <div className="Homepage__placeholder HomepageHero__image" aria-hidden="true" />
      </div>
    </section>
  );
};

export default Hero;
