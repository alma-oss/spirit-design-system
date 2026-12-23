'use client';

import React from 'react';
import { Box } from '../..';
import { Grid } from '../../Grid';
import ComboboxLocations from './ComboboxLocations';

const ComboboxLocationsThemes = () => (
  <Grid cols={{ mobile: 1, desktop: 3 }} alignmentY="top">
    <Box paddingX={{ mobile: 'space-0', desktop: 'space-800' }} paddingY="space-800" borderRadius="300">
      <ComboboxLocations defaultSelectedKeys={['prague']} id="demo-combobox-locations-default" />
    </Box>
    <Box theme="theme-light-on-brand" backgroundColor="primary" padding="space-800" borderRadius="300">
      <Box theme="theme-light-default">
        <ComboboxLocations
          defaultSelectedKeys={['prague']}
          id="demo-combobox-locations-on-brand"
          labelProps={{ theme: 'theme-light-on-brand' }}
        />
      </Box>
    </Box>
    <Box backgroundColor="tertiary" padding="space-800" borderRadius="300">
      <ComboboxLocations
        defaultSelectedKeys={['prague']}
        id="demo-combobox-locations-tertiary"
        splitTagPopoverProps={{ theme: 'theme-light-on-brand' }}
      />
    </Box>
  </Grid>
);

export default ComboboxLocationsThemes;
