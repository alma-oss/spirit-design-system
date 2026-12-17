'use client';

import { Heading, Text } from '@alma-oss/spirit-web-react';
import { hero as designHero } from '@local/domains/design/features/design-overview/content';
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { type HeroContent, type HeroWords } from './content';
import HeroWord from './HeroWord';
import { useHoverNudge } from './useHoverNudge';

// One word changes at a time, the pills take turns. This is the pause between two changes.
const CHANGE_INTERVAL = 4000;

// A comma or a full stop stands right after the word before it, with no space.
const startsWithPunctuation = (part: string | HeroWords | undefined) => typeof part === 'string' && /^[,.]/.test(part);

interface HeroProps extends HeroContent {
  // Only the first hero of the page holds the main title.
  titleElement?: 'h1' | 'h2';
}

// The hero: a short line and one sentence in the middle of a box. Four words of the sentence keep changing.
const Hero = ({ lines, titleElement: Title = 'h1' }: HeroProps) => {
  // The sentence as plain text with the first word of every pill. Screen readers get this one,
  // the changing pills are hidden from them.
  const sentence = useMemo(
    () =>
      lines
        .flat()
        .map((part) => (typeof part === 'string' ? part : part.words[0]))
        .join(' ')
        .replace(/ ([,.])/g, '$1'),
    [lines],
  );
  const wordGroups = useMemo(() => lines.flat().filter((part): part is HeroWords => typeof part !== 'string'), [lines]);
  const boxRef = useRef<HTMLDivElement>(null);

  // The pills give way a little when the mouse comes over them.
  useHoverNudge(boxRef, '.HomeHeroWord');
  const turnRef = useRef(0);
  // The pill under the mouse keeps its word, the automatic change skips it.
  const hoveredRef = useRef<number | null>(null);
  const [indexes, setIndexes] = useState(() => wordGroups.map(() => 0));
  // A click on a pill restarts the pause, so the automatic change does not come right after it.
  const [restart, setRestart] = useState(0);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    let isVisible = true;
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(box);

    const timer = window.setInterval(() => {
      // The words wait while nobody can see them.
      if (!isVisible || document.hidden) {
        return;
      }
      let group = turnRef.current % wordGroups.length;
      if (group === hoveredRef.current) {
        turnRef.current += 1;
        group = turnRef.current % wordGroups.length;
      }
      const changed = group;
      setIndexes((current) =>
        current.map((index, position) =>
          position === changed ? (index + 1) % wordGroups[changed].words.length : index,
        ),
      );
      turnRef.current += 1;
    }, CHANGE_INTERVAL);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [restart, wordGroups]);

  return (
    <section className="HomeHero">
      <div ref={boxRef} className="HomeHero__box">
        <div className="HomeHero__stage">
          <div className="HomeHero__content">
            <Title className="HomeHero__title">
              <span className="accessibility-hidden">{sentence}</span>
              <span aria-hidden="true">
                {lines.map((line, lineIndex) => (
                  // eslint-disable-next-line react/no-array-index-key -- the lines never change their order
                  <span key={lineIndex} className="HomeHero__line">
                    {line.map((part, partIndex) => {
                      const space = startsWithPunctuation(line[partIndex + 1]) ? '' : ' ';
                      if (typeof part === 'string') {
                        return (
                          // eslint-disable-next-line react/no-array-index-key -- the parts never change their order
                          <Fragment key={partIndex}>
                            {part}
                            {space}
                          </Fragment>
                        );
                      }
                      const group = wordGroups.indexOf(part);

                      return (
                        <Fragment key={part.id}>
                          <HeroWord
                            {...part}
                            index={indexes[group]}
                            onHover={(isHovered) => {
                              hoveredRef.current = isHovered ? group : null;
                            }}
                            onNext={() => {
                              setIndexes((current) =>
                                current.map((index, position) =>
                                  position === group ? (index + 1) % part.words.length : index,
                                ),
                              );
                              setRestart((current) => current + 1);
                            }}
                          />
                          {space}
                        </Fragment>
                      );
                    })}
                  </span>
                ))}
              </span>
            </Title>
          </div>
        </div>
        <hr className="HomeHero__divider" />
        {/* The same numbers the Design page shows. */}
        <dl className="HomeHero__stats">
          {designHero.stats.map(({ value, label }) => (
            <div key={label} className="HomeHero__stat">
              <Heading elementType="dt" size="medium" fontWeight="semibold" marginBottom="space-0">
                {value}
              </Heading>
              <Text elementType="dd" size="medium" textColor="secondary" marginBottom="space-0">
                {label}
              </Text>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
