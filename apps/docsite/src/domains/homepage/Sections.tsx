'use client';

import { ButtonLink, Heading, Link, Text } from '@alma-oss/spirit-web-react';
import NextLink from 'next/link';
import { type CSSProperties } from 'react';
import { blog, details, faq, footer } from './content';

// The heading stays in place while the cards on the right scroll by under each other.
export const Details = () => (
  <section className="Homepage__section">
    <div className="Homepage__wrap">
      <div className="Homepage__grid">
        <div className="HomepageSplit__aside">
          <div className="HomepageSplit__sticky HomepageDetails__header">
            <Heading elementType="h2" size="medium" fontWeight="semibold" marginBottom="space-0">
              {details.title}
            </Heading>
            <Text size="large" textColor="secondary" marginBottom="space-0">
              {details.description}
            </Text>
          </div>
        </div>

        <ul className="HomepageSplit__content HomepageDetails__list">
          {details.items.map(({ title, description }) => (
            <li key={title} className="HomepageDetails__item">
              <div className="Homepage__placeholder HomepageDetails__image" aria-hidden="true" />
              <div className="Homepage__text">
                <Heading elementType="h3" size="xsmall" fontWeight="semibold" marginBottom="space-0">
                  {title}
                </Heading>
                <Text textColor="secondary" marginBottom="space-0">
                  {description}
                </Text>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

// Every post is one link. Pointing at it or reaching it with the keyboard shows an overlay with an arrow over its picture.
export const Blog = () => (
  <section className="Homepage__section">
    <div className="Homepage__wrap">
      <Heading elementType="h2" size="medium" fontWeight="semibold" marginBottom="space-0">
        {blog.title}
      </Heading>

      <ul className="HomepageBlog__posts">
        {blog.posts.map(({ category, color, href, title, description }) => (
          <li key={title}>
            <a href={href} className="HomepageBlog__post">
              <div className="Homepage__placeholder HomepageBlog__image" aria-hidden="true">
                <span className="HomepageBlog__overlay" />
              </div>
              <div className="HomepageBlog__body">
                <span className="HomepageBlog__category" style={{ '--homepage-category': color } as CSSProperties}>
                  {category}
                </span>
                <div className="Homepage__text">
                  <Heading elementType="h3" size="xsmall" fontWeight="semibold" marginBottom="space-0">
                    {title}
                  </Heading>
                  <Text textColor="secondary" marginBottom="space-0">
                    {description}
                  </Text>
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

type FaqItem = { question: string; answer: string };

// A header with a button to the support channel, and the questions below it in two columns.
// A page can pass its own questions; without them the homepage questions are used.
export const Faq = ({ items = faq.items }: { items?: FaqItem[] }) => (
  <section className="Homepage__section">
    <div className="Homepage__wrap">
      <div className="Homepage__grid">
        <div className="HomepageTiles__header">
          <Heading elementType="h2" size="medium" fontWeight="semibold" marginBottom="space-0">
            {faq.title}
          </Heading>
          <Text size="large" textColor="secondary" marginBottom="space-0">
            {faq.description}
          </Text>
        </div>
        <div className="HomepageTiles__action">
          <ButtonLink elementType={NextLink} href={faq.action.href} color="secondary" size="medium">
            {faq.action.label}
          </ButtonLink>
        </div>
      </div>

      <ul className="HomepageFaq__list">
        {items.map(({ question, answer }) => (
          <li key={question} className="HomepageFaq__item">
            <div className="Homepage__text">
              <Heading elementType="h3" size="xsmall" fontWeight="semibold" marginBottom="space-0">
                {question}
              </Heading>
              <Text textColor="secondary" marginBottom="space-0">
                {answer}
              </Text>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

// A sample footer. The shared footer of the docsite is hidden on this address.
export const Footer = () => (
  <footer className="Homepage__section HomepageFooter">
    <div className="Homepage__wrap">
      <div className="HomepageFooter__columns">
        {footer.columns.map(({ title, links }, columnIndex) => (
          // eslint-disable-next-line react/no-array-index-key -- two sample columns share one title
          <div key={columnIndex} className="HomepageFooter__column">
            <Text size="small" fontWeight="semibold" marginBottom="space-0">
              {title}
            </Text>
            <ul className="HomepageFooter__links">
              {links.map(({ label, href }, linkIndex) => (
                // eslint-disable-next-line react/no-array-index-key -- the sample links share one text
                <Text key={linkIndex} elementType="li" size="small" marginBottom="space-0">
                  <Link href={href} color="secondary" underlined="hover">
                    {label}
                  </Link>
                </Text>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </footer>
);
