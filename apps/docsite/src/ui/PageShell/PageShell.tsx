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

// The columns of a documentation page on the 12-column grid:
//
// | Breakpoint | Sidebar | Content | Gap | Aside  |
// | ---------- | ------- | ------- | --- | ------ |
// | mobile     | 12      | 12      | —   | hidden |
// | tablet     | 12      | 12      | —   | hidden |
// | desktop    | 3       | 6       | 1   | 2      |
//
// The content keeps its place on desktop even when a side column is missing, so pages stay aligned.
const PageShell = ({ sidebar = null, aside = null, children }: PageShellProps) => (
  <Section size="xlarge">
    <Grid spacingY="space-1000">
      {sidebar && (
        <GridItem columnStart={1} columnEnd={{ mobile: 13, desktop: 4 }}>
          <div className="PageShell__sticky">{sidebar}</div>
        </GridItem>
      )}
      <GridItem columnStart={{ mobile: 1, desktop: 4 }} columnEnd={{ mobile: 13, desktop: 10 }}>
        <div className={CONTENT_CLASS_NAME}>{children}</div>
      </GridItem>
      {aside && (
        <GridItem hideOn={['mobile', 'tablet']} columnStart={11} columnEnd={13}>
          <div className="PageShell__sticky">{aside}</div>
        </GridItem>
      )}
    </Grid>
  </Section>
);

export default PageShell;
