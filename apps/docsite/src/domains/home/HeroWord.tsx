'use client';

import { useIsomorphicLayoutEffect } from '@alma-oss/spirit-web-react';
import { useEffect, useRef, useState } from 'react';
import { type HeroWords } from './content';
import HeroIcon from './HeroIcon';

interface HeroWordProps extends HeroWords {
  // Which of the words is shown now.
  index: number;
  onNext: () => void;
  onHover: (isHovered: boolean) => void;
}

// The change is quick: the letters move for a fifth of a second and slow down fast at the end.
const MOVE = { duration: 200, easing: 'cubic-bezier(0.19, 1, 0.22, 1)' };
// A new letter starts to appear a moment after the old ones start to leave. The old ones are gone at once.
const ENTER = { duration: 100, delay: 50 };
const LEAVE = { duration: 70 };
const SMALL = 'scale(0.8)';
// Every letter gets a name, the same letters are told apart by their order: "s-1", "s-2".
// A letter with the same name in the old and the new word is one letter that moves.
const getLetters = (word: string) => {
  const counts: Record<string, number> = {};

  return Array.from(word, (letter) => {
    counts[letter] = (counts[letter] ?? 0) + 1;

    return { id: `${letter}-${counts[letter]}`, letter };
  });
};

// A colored pill inside the hero sentence. Its word changes letter by letter: the letters the old and
// the new word share slide to their new places, the others fade out and in. The pill changes its width
// to fit the new word. A click shows the next word.
const HeroWord = ({ words, color, icon, index, onNext, onHover }: HeroWordProps) => {
  const measureRef = useRef<HTMLSpanElement>(null);
  const lettersRef = useRef<HTMLSpanElement>(null);
  const leavingRef = useRef<HTMLSpanElement>(null);
  const placesRef = useRef<Map<string, { left: number; letter: string }> | null>(null);
  const [widths, setWidths] = useState<number[]>([]);
  const word = words[index];

  // The width of every word, so the pill can change its width smoothly.
  useEffect(() => {
    const container = measureRef.current;
    if (!container) {
      return undefined;
    }
    const measure = () =>
      setWidths(Array.from(container.children, (child) => Math.ceil(child.getBoundingClientRect().width)));

    measure();
    window.addEventListener('resize', measure);
    document.fonts.ready.then(measure).catch(() => {});

    return () => window.removeEventListener('resize', measure);
  }, []);

  // After the word changes, every letter is moved from its old place to the new one.
  useIsomorphicLayoutEffect(() => {
    const container = lettersRef.current;
    const leaving = leavingRef.current;
    if (!container || !leaving) {
      return;
    }
    const elements = Array.from(container.children) as HTMLElement[];
    const places = new Map(
      elements.map((element) => [
        element.dataset.letter ?? '',
        { left: element.offsetLeft, letter: element.textContent ?? '' },
      ]),
    );
    const previousPlaces = placesRef.current;
    placesRef.current = places;
    if (!previousPlaces || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    elements.forEach((element) => {
      const previous = previousPlaces.get(element.dataset.letter ?? '');
      if (previous) {
        const shift = previous.left - element.offsetLeft;
        element.animate([{ transform: `translateX(${shift}px)` }, { transform: 'none' }], MOVE);
      } else {
        element.animate([{ transform: SMALL }, { transform: 'none' }], MOVE);
        element.animate([{ opacity: 0 }, { opacity: 1 }], { ...ENTER, fill: 'backwards' });
      }
    });

    // The letters the new word does not have stay for a moment as copies and fade out.
    previousPlaces.forEach(({ left, letter }, id) => {
      if (places.has(id)) {
        return;
      }
      const copy = document.createElement('span');
      copy.className = 'HomeHeroWord__letter HomeHeroWord__letter--leaving';
      copy.textContent = letter;
      copy.style.left = `${left}px`;
      leaving.appendChild(copy);
      copy.animate([{ transform: 'none' }, { transform: SMALL }], MOVE);
      copy.animate([{ opacity: 1 }, { opacity: 0 }], { ...LEAVE, fill: 'forwards' }).onfinish = () => copy.remove();
    });
  }, [word]);

  const style =
    widths.length > 0
      ? ({
          '--home-word-width': `${widths[index]}px`,
          '--home-word-max-width': `${Math.max(...widths)}px`,
        } as React.CSSProperties)
      : undefined;

  return (
    <button
      type="button"
      // The pill keeps the accent colors of the default theme, also inside the inverted hero.
      className={`HomeHeroWord HomeHeroWord--${color} theme-light-default`}
      style={style}
      onClick={onNext}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      // The pill is decoration for the mouse. The sentence is read from a hidden copy in the title.
      tabIndex={-1}
    >
      <HeroIcon name={icon} />
      <span className="HomeHeroWord__window">
        <span ref={lettersRef} className="HomeHeroWord__letters">
          {getLetters(word).map(({ id, letter }) => (
            <span key={id} data-letter={id} className="HomeHeroWord__letter">
              {letter}
            </span>
          ))}
        </span>
        <span ref={leavingRef} className="HomeHeroWord__leaving" />
        {/* All the words, hidden. They only tell the script how wide each one is. */}
        <span ref={measureRef} className="HomeHeroWord__measure">
          {words.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </span>
    </button>
  );
};

export default HeroWord;
