import { type HeroIconName } from './HeroIcon';

// The texts of the homepage hero.

// A place in the hero sentence where the words take turns.
export interface HeroWords {
  id: string;
  color: 'accent-01' | 'accent-02' | 'accent-03' | 'accent-04';
  // The icon stays the same for every word.
  icon: HeroIconName;
  words: string[];
}

export interface HeroContent {
  // The sentence. On a wide screen it is set in these lines.
  lines: (string | HeroWords)[][];
}

// The variants of the hero to compare. They differ only in their texts.
export const heroes: (HeroContent & { id: string })[] = [
  {
    id: 'variant-1',
    lines: [
      [
        'One',
        {
          id: 'system',
          color: 'accent-03',
          icon: 'layers',
          words: ['unified', 'scalable', 'flexible', 'consistent', 'shared'],
        },
        'system for',
      ],
      [
        {
          id: 'products',
          color: 'accent-04',
          icon: 'shapes',
          words: ['modern', 'digital', 'evolving'],
        },
        'products,',
        {
          id: 'brands',
          color: 'accent-02',
          icon: 'fingerprint',
          words: ['unique', 'diverse', 'ambitious'],
        },
      ],
      [
        'brands and',
        {
          id: 'experiences',
          color: 'accent-01',
          icon: 'stars',
          words: ['better', 'smarter', 'seamless', 'meaningful', 'consistent'],
        },
        'experiences.',
      ],
    ],
  },
];
