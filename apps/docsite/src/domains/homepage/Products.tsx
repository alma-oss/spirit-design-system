'use client';

import { Heading, Text } from '@alma-oss/spirit-web-react';
import { useState } from 'react';
import { products } from './content';
import Reveal from './Reveal';

const LOGOS_PATH = '/logos/grey';
const PREVIEWS_PATH = '/homepage-products';

// Two overlapping previews. Pointing at a preview, tapping it or reaching it with the keyboard brings it to the front.
// The titles above the previews stay as they are.
const Products = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="Homepage__section HomepageProducts">
      <div className="Homepage__wrap">
        <div className="Homepage__grid">
          <div className="HomepageProducts__title">
            <Reveal>
              <Heading elementType="h2" size="medium" fontWeight="semibold" marginBottom="space-0">
                {products.title}
              </Heading>
            </Reveal>
          </div>
        </div>

        <div className="HomepageProducts__views">
          {products.views.map((view) => (
            <div key={view.title} className="HomepageProducts__view">
              <Heading elementType="h3" size="xsmall" fontWeight="semibold" marginBottom="space-0">
                {view.title}
              </Heading>
              <Text textColor="secondary" marginBottom="space-0">
                {view.description}
              </Text>
            </div>
          ))}
        </div>

        <div className="HomepageProducts__stage">
          {products.views.map((view, index) => (
            <button
              key={view.title}
              type="button"
              aria-pressed={index === activeIndex}
              className={`HomepageProducts__frame HomepageProducts__frame--${index === 0 ? 'start' : 'end'}${
                index === activeIndex ? ' is-active' : ''
              }`}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
            >
              <span className="HomepageProducts__bar" aria-hidden="true">
                <span className="HomepageProducts__dot" />
                <span className="HomepageProducts__dot" />
                <span className="HomepageProducts__dot" />
              </span>
              <img className="HomepageProducts__screen" src={`${PREVIEWS_PATH}/${view.image}`} alt={view.title} />
            </button>
          ))}
        </div>

        <ul className="HomepageProducts__logos">
          {products.logos.map(({ name, file }) => (
            <li key={name} className={`HomepageProducts__logo${file ? '' : ' Homepage__placeholder'}`}>
              {file && <img src={`${LOGOS_PATH}/${file}`} alt={name} />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Products;
