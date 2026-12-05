import { Grid } from '@alma-oss/spirit-web-react';
import React from 'react';
import { type DesignOverviewItem } from '../types';
import OverviewItem from './OverviewItem';

interface DesignOverviewTilesProps {
  items: DesignOverviewItem[];
  label?: string;
}

// Large tiles, two in a row, with the text below them.
const DesignOverviewTiles = ({ items, label = undefined }: DesignOverviewTilesProps) => (
  <Grid elementType="ul" cols={{ mobile: 1, tablet: 2 }} spacingX="space-800" spacingY="space-900" aria-label={label}>
    {items.map((item) => (
      <OverviewItem key={item.title} {...item} />
    ))}
  </Grid>
);

export default DesignOverviewTiles;
