import { Heading } from '@alma-oss/spirit-web-react';
import { type CSSProperties, type ReactNode } from 'react';
import { type PageSection, getSectionColor } from './pageSections';

// The icons are drawn here, the icon set of Spirit has no picture for these sections.
const ICON_PROPS = {
  width: 16,
  height: 16,
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

// The icon of every section. Its color comes from `pageSections`.
const SECTION_ICONS: Record<PageSection, ReactNode> = {
  spirit: (
    <svg {...ICON_PROPS}>
      <path d="M8 2.5 9.4 6.6 13.5 8 9.4 9.4 8 13.5 6.6 9.4 2.5 8 6.6 6.6Z" />
    </svg>
  ),
  design: (
    <svg {...ICON_PROPS}>
      <path d="M8 2.5a5.5 5.5 0 1 0 0 11c.8 0 1.2-.5 1.2-1.1 0-.9-.8-1.2-.8-2 0-.6.5-1 1.1-1h1.6a2.4 2.4 0 0 0 2.4-2.4C13.5 4.6 11.1 2.5 8 2.5Z" />
      <circle cx="5.5" cy="7" r=".6" fill="currentColor" />
      <circle cx="8" cy="5" r=".6" fill="currentColor" />
      <circle cx="10.5" cy="6" r=".6" fill="currentColor" />
    </svg>
  ),
  code: (
    <svg {...ICON_PROPS}>
      <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5" />
    </svg>
  ),
};

interface PageLabelProps {
  /** The section of the docsite the page belongs to. It gives the square its color and icon. */
  section: PageSection;
  children: ReactNode;
}

// The label above the hero title: a colored square with the icon of the section, and the name of the page.
const PageLabel = ({ section, children }: PageLabelProps) => (
  <div className="HomepageHero__label">
    <span
      className="Homepage__square PageLabel__square"
      style={{ '--homepage-square': getSectionColor(section) } as CSSProperties}
      aria-hidden="true"
    >
      {SECTION_ICONS[section]}
    </span>
    <Heading elementType="p" size="xsmall" fontWeight="semibold" marginBottom="space-0">
      {children}
    </Heading>
  </div>
);

export default PageLabel;
