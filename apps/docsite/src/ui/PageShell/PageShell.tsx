import { Section } from '@alma-oss/spirit-web-react';
import { type ReactNode } from 'react';
import './PageShell.scss';

// The content class is a contract with `TableOfContents`, which lists the headings found inside it.
const CONTENT_CLASS_NAME = 'PageShell__content';
export const PAGE_SHELL_CONTENT_SELECTOR = `.${CONTENT_CLASS_NAME}`;

interface PageShellProps {
  /** Left column: the secondary navigation. */
  sidebar?: ReactNode;
  /** Right column: anchors to the sections of the content. Shown on desktop only. */
  aside?: ReactNode;
  children: ReactNode;
}

// The columns of a documentation page:
//
// | Breakpoint | Sidebar     | Content                      | Aside       |
// | ---------- | ----------- | ---------------------------- | ----------- |
// | mobile     | full width  | full width                   | hidden      |
// | tablet     | full width  | full width                   | hidden      |
// | desktop    | fixed width | the rest, centered, with cap | fixed width |
//
// The page spans the whole window (see the stylesheet). The side columns keep their width so the navigation never wraps or stretches with the screen, and the content
// stops growing so lines of text stay comfortable to read. The Spirit `Grid` cannot mix fixed and fluid columns.
const PageShell = ({ sidebar = null, aside = null, children }: PageShellProps) => (
  <Section size="xlarge">
    <div className="PageShell">
      {sidebar && (
        <div className="PageShell__sidebar">
          <div className="PageShell__sticky">{sidebar}</div>
        </div>
      )}
      <div className="PageShell__main">
        <div className={CONTENT_CLASS_NAME}>{children}</div>
      </div>
      {aside && (
        <div className="PageShell__aside">
          <div className="PageShell__sticky">{aside}</div>
        </div>
      )}
    </div>
  </Section>
);

export default PageShell;
