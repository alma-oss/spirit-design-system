'use client';

import { Link, Stack, Text } from '@alma-oss/spirit-web-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

interface TableOfContentsProps {
  /** Selector of the element whose headings are listed. */
  contentSelector: string;
  /** Selector of the headings to list. A long page can list its main headings only. */
  headingsSelector?: string;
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
const collectAnchors = (root: Element, headingsSelector: string): Anchor[] => {
  const usedIds = new Set<string>();

  return [...root.querySelectorAll<HTMLElement>(headingsSelector)].map((heading, index) => {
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
  contentSelector,
  headingsSelector = HEADINGS_SELECTOR,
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

    const found = collectAnchors(root, headingsSelector);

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
  }, [contentSelector, headingsSelector, pathname]);

  if (anchors.length === 0) {
    return null;
  }

  return (
    <nav aria-label={title}>
      <Text elementType="p" size="small" emphasis="bold" marginBottom="space-700">
        {title}
      </Text>
      <Stack elementType="ul" spacing="space-500">
        {anchors.map((anchor) => (
          <li key={anchor.id}>
            <Text elementType="span" size="small" marginLeft={anchor.level > 2 ? 'space-600' : 'space-0'}>
              <Link
                href={`#${anchor.id}`}
                color={anchor.id === activeId ? 'primary' : 'secondary'}
                underlined="hover"
                {...(anchor.id === activeId ? { 'aria-current': 'location' as const } : {})}
              >
                {anchor.text}
              </Link>
            </Text>
          </li>
        ))}
      </Stack>
    </nav>
  );
};

export default TableOfContents;
