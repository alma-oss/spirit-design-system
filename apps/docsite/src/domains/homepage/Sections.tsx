import { Heading, Link, Text } from '@alma-oss/spirit-web-react';
import { type CSSProperties } from 'react';
import { blog, details, faq, footer } from './content';
import Reveal from './Reveal';

// The heading stays in place while the cards on the right scroll by under each other.
export const Details = () => (
  <section className="Homepage__section">
    <div className="Homepage__wrap">
      <div className="Homepage__grid">
        <div className="HomepageSplit__aside">
          <div className="HomepageSplit__sticky HomepageDetails__header">
            <Reveal>
              <Heading elementType="h2" size="medium" fontWeight="semibold" marginBottom="space-0">
                {details.title}
              </Heading>
            </Reveal>
            <Reveal order={1}>
              <Text size="large" textColor="secondary" marginBottom="space-0">
                {details.description}
              </Text>
            </Reveal>
          </div>
        </div>

        <ul className="HomepageSplit__content HomepageDetails__list">
          {details.items.map(({ title, description }, index) => (
            // eslint-disable-next-line react/no-array-index-key -- the placeholder items share one text
            <li key={index} className="HomepageDetails__item">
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
      <Reveal>
        <Heading elementType="h2" size="medium" fontWeight="semibold" marginBottom="space-0">
          {blog.title}
        </Heading>
      </Reveal>

      <ul className="HomepageBlog__posts">
        {blog.posts.map(({ category, color, href, title, description }) => (
          <li key={title}>
            <a href={href} className="HomepageBlog__post">
              <div className="Homepage__placeholder HomepageBlog__image" aria-hidden="true">
                <span className="HomepageBlog__overlay">
                  <span className="HomepageBlog__arrow">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M6 14 14 6M7 6h7v7"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </span>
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

// The heading stays in place while the questions on the right scroll by.
export const Faq = () => (
  <section className="Homepage__section">
    <div className="Homepage__wrap">
      <div className="Homepage__grid">
        <div className="HomepageSplit__aside">
          <div className="HomepageSplit__sticky">
            <Reveal>
              <Heading elementType="h2" size="medium" fontWeight="semibold" marginBottom="space-0">
                {faq.title}
              </Heading>
            </Reveal>
          </div>
        </div>

        <ul className="HomepageSplit__content HomepageFaq__list">
          {faq.items.map(({ question, answer }) => (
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
