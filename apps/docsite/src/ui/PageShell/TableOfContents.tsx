'use client';

import { Link, Stack, Text } from '@alma-oss/spirit-web-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PAGE_SHELL_CONTENT_SELECTOR } from './PageShell';

interface TableOfContentsProps {
  /** Selector of the element whose headings are listed. Defaults to the content of the `PageShell`. */
  contentSelector?: string;
  title?: string;
}

interface Anchor {
  id: string;
  text: string;
  level: number;
}

const HEADINGS_SELECTOR = 'h2, h3';

const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');

// Reads the headings of the rendered content, so it works with any page without a change in the content pipeline.
const collectAnchors = (root: Element): Anchor[] => {
  const usedIds = new Set<string>();

  return [...root.querySelectorAll<HTMLElement>(HEADINGS_SELECTOR)].map((heading, index) => {
    const text = heading.textContent ?? '';
    let id = heading.id || slugify(text) || `section-${index}`;

    while (usedIds.has(id)) {
      id = `${id}-${index}`;
    }

    usedIds.add(id);

    heading.id = id;

    return { id, text, level: Number(heading.tagName.slice(1)) };
  });
};

const TableOfContents = ({
  contentSelector = PAGE_SHELL_CONTENT_SELECTOR,
  title = 'On this page',
}: TableOfContentsProps) => {
  const pathname = usePathname();
  const [anchors, setAnchors] = useState<Anchor[]>([]);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const root = document.querySelector(contentSelector);

    if (!root) {
      setAnchors([]);

      return undefined;
    }

    const found = collectAnchors(root);

    setAnchors(found);

    // The ids are set after the page loads, so the browser could not scroll to the anchor from the address yet.
    const target = window.location.hash
      ? document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
      : null;

    target?.scrollIntoView();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);

        if (visible) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '0px 0px -70% 0px' },
    );

    found.forEach(({ id }) => {
      const heading = document.getElementById(id);

      if (heading) {
        observer.observe(heading);
      }
    });

    return () => observer.disconnect();
  }, [contentSelector, pathname]);

  if (anchors.length === 0) {
    return null;
  }

  return (
    <nav aria-label={title}>
      <Text elementType="p" size="small" emphasis="bold" marginBottom="space-700">
        {title}
      </Text>
      <Stack elementType="ul" spacing="space-500">
        {anchors.map((anchor) => {
          const isActive = anchor.id === activeId;

          return (
            <li key={anchor.id}>
              <Text elementType="span" size="small" marginLeft={anchor.level > 2 ? 'space-600' : 'space-0'}>
                <Link
                  href={`#${anchor.id}`}
                  color={isActive ? 'primary' : 'secondary'}
                  underlined="hover"
                  aria-current={isActive ? 'location' : undefined}
                >
                  {anchor.text}
                </Link>
              </Text>
            </li>
          );
        })}
      </Stack>
    </nav>
  );
};

export default TableOfContents;
