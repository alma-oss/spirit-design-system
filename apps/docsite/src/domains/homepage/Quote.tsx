import { Text } from '@alma-oss/spirit-web-react';

export interface QuoteProps {
  text: string;
  name: string;
  role: string;
}

// A large quote in the middle of the page and a small card
// with its author below it. The gray circle is a placeholder for a photo.
const Quote = ({ text, name, role }: QuoteProps) => (
  <section className="Homepage__section HomepageQuote">
    <div className="Homepage__wrap">
      <figure className="HomepageQuote__figure">
        <blockquote className="HomepageQuote__text">“{text}”</blockquote>
        <figcaption className="HomepageQuote__author">
          <span className="HomepageQuote__photo" aria-hidden="true" />
          <span className="HomepageQuote__person">
            <Text elementType="span" size="medium" emphasis="semibold" marginBottom="space-0">
              {name}
            </Text>
            <Text elementType="span" size="medium" textColor="secondary" marginBottom="space-0">
              {role}
            </Text>
          </span>
        </figcaption>
      </figure>
    </div>
  </section>
);

export default Quote;
