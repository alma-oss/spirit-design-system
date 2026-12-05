import { Grid } from '@alma-oss/spirit-web-react';
import React from 'react';
import { type DesignOverviewItem } from '../types';
import OverviewItem from './OverviewItem';

interface DesignOverviewCardsProps {
  items: DesignOverviewItem[];
}

// Cards with a small square picture next to the text, two in a row on desktops.
const DesignOverviewCards = ({ items }: DesignOverviewCardsProps) => (
  <Grid elementType="ul" cols={{ mobile: 1, desktop: 2 }} spacing="space-1000">
    {items.map((item) => (
      <OverviewItem key={item.title} variant="card" {...item} />
    ))}
  </Grid>
);

export default DesignOverviewCards;
