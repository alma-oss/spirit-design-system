'use client';

import { Text } from '@alma-oss/spirit-web-react';
import { listingPageLinks, PageActions } from '@local/domains/components/ui/PageActions';
import { ComponentSearch } from '../../../component-list-search';
import { ComponentSortToggle } from '../../../component-list-sort';
import './ComponentsPageHeader.scss';

const PAGE_TITLE = 'Components';
const PAGE_DESCRIPTION = 'Explore the Spirit components, see how they look, and find the one you need.';

// The same header as the sections of the homepage: the title with its description on the left, the action on the right.
const ComponentsPageHeader = () => (
  <div className="ComponentsPageHeader">
    <div className="ComponentsPageHeader__intro">
      <div className="ComponentsPageHeader__text">
        <h1 className="ComponentsPageHeader__title">{PAGE_TITLE}</h1>
        <Text elementType="p" size="xlarge" textColor="secondary" marginBottom="space-0">
          {PAGE_DESCRIPTION}
        </Text>
      </div>
      <div className="ComponentsPageHeader__action">
        <PageActions title={PAGE_TITLE} description={PAGE_DESCRIPTION} links={listingPageLinks} />
      </div>
    </div>

    <div className="ComponentsPageHeader__toolbar">
      <ComponentSearch />
      <ComponentSortToggle />
    </div>
  </div>
);

export default ComponentsPageHeader;
