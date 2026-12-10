import { Grid, GridItem, Section } from '@alma-oss/spirit-web-react';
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

// The columns of a documentation page, on the 12-column grid from desktop up:
//
// | Breakpoint | Sidebar    | Content    | Aside     |
// | ---------- | ---------- | ---------- | --------- |
// | mobile     | full width | full width | hidden    |
// | tablet     | full width | full width | hidden    |
// | desktop    | 3 columns  | 7 columns  | 2 columns |
//
// The content keeps its place on desktop even when a side column is missing, so pages stay aligned.
const PageShell = ({ sidebar = null, aside = null, children }: PageShellProps) => (
  <Section size="xlarge">
    <Grid cols={{ mobile: 1, desktop: 12 }} spacing="space-1000">
      {sidebar && (
        <GridItem columnStart={{ mobile: 1 }} columnEnd={{ desktop: 4 }}>
          <div className="PageShell__sticky">{sidebar}</div>
        </GridItem>
      )}
      <GridItem columnStart={{ mobile: 1, desktop: 4 }} columnEnd={{ desktop: 11 }}>
        <div className={CONTENT_CLASS_NAME}>{children}</div>
      </GridItem>
      {aside && (
        <GridItem columnStart={{ desktop: 11 }} columnEnd={{ desktop: 13 }} hideOn={['mobile', 'tablet']}>
          <div className="PageShell__sticky">{aside}</div>
        </GridItem>
      )}
    </Grid>
  </Section>
);

export default PageShell;
