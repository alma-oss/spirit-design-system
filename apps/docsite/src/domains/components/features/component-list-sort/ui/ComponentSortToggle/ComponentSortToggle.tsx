'use client';

import { Icon, SegmentedControl, SegmentedControlItem, VisuallyHidden } from '@alma-oss/spirit-web-react';
import React from 'react';
import { SORT_OPTIONS, type SortOption } from '../../constants';
import { useComponentsSortQueryState } from '../../hooks/useComponentsSortQueryState';

// Icons only. The icons are placeholders until the final ones are drawn; the names stay for screen readers.
const ComponentSortToggle = () => {
  const [sort, setSort] = useComponentsSortQueryState();

  const handleSelectionChange = (value: string | string[]) => {
    const selected = Array.isArray(value) ? value[0] : value;

    if (selected) {
      setSort(selected as SortOption);
    }
  };

  return (
    <SegmentedControl
      label="Sort components"
      name="component-sort"
      selectedValue={sort}
      setSelectedValue={handleSelectionChange}
      variant="fill"
    >
      <SegmentedControlItem id="sort-alphabetical" value={SORT_OPTIONS.ALPHABETICAL}>
        <Icon name="placeholder" boxSize={20} />
        <VisuallyHidden>Alphabetical</VisuallyHidden>
      </SegmentedControlItem>
      <SegmentedControlItem id="sort-categorical" value={SORT_OPTIONS.CATEGORICAL}>
        <Icon name="placeholder" boxSize={20} />
        <VisuallyHidden>Categorical</VisuallyHidden>
      </SegmentedControlItem>
    </SegmentedControl>
  );
};

export default ComponentSortToggle;
