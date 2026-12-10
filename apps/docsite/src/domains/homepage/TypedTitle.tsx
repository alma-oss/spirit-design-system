'use client';

import { Heading } from '@alma-oss/spirit-web-react';
import { type CSSProperties, useEffect, useState } from 'react';
import { getSectionColor, type PageSection } from './pageSections';

// Timing of the typing, in milliseconds.
const HOLD_DELAY = 2000;
const DELETE_DELAY = 35;
const TYPE_DELAY = 65;

type Phase = 'hold' | 'delete' | 'type';

interface TypedTitleProps {
  /** The first line, it stays as it is. */
  start: string;
  /** The start of the second line, before the typed word. */
  lead: string;
  /** The words that are typed one after another at the end of the second line. */
  words: string[];
  /** The section of the page. The typed word takes the color of its square. */
  section: PageSection;
}

// A title of two lines. The last word is deleted letter by letter and the next one is typed in its place.
const TypedTitle = ({ start, lead, words, section }: TypedTitleProps) => {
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
  }, [wordIndex, length, phase, words]);

  return (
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
          <span
            className="HomepageHero__typed"
            style={{ '--homepage-typed': getSectionColor(section) } as CSSProperties}
          >
            {words[wordIndex].slice(0, length)}
            <span className={`HomepageHero__cursor${phase === 'hold' ? ' is-blinking' : ''}`}>_</span>
          </span>
        </span>
      </span>
    </Heading>
  );
};

export default TypedTitle;
