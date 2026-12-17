import { Container } from '@alma-oss/spirit-web-react';
import { TableOfContents } from '@local/ui/PageShell';
import './ComponentTableOfContents.scss';

// The main headings of the documentation, not the headings shown inside the examples of a component. A tab with one
// heading has nothing to jump between, so it shows no list.
const HEADINGS_SELECTOR = '.MarkdownContent > h2';

// The table of contents of the open tab, on the right of its content. It lies over the blocks of the tab in a
// container of their width, so it keeps to their grid and leaves their lines whole. Shown on desktop only.
const ComponentTableOfContents = () => (
  <div className="ComponentTableOfContents">
    <Container size="xlarge" UNSAFE_className="ComponentTableOfContents__container">
      <div className="ComponentTableOfContents__column">
        <div className="ComponentTableOfContents__sticky">
          <TableOfContents
            contentSelector=".ComponentDetail__content"
            headingsSelector={HEADINGS_SELECTOR}
            minAnchors={2}
          />
        </div>
      </div>
    </Container>
  </div>
);

export default ComponentTableOfContents;
