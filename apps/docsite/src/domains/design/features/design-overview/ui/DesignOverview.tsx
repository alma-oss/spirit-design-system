import { Box, Stack } from '@alma-oss/spirit-web-react';
import React, { type ReactNode } from 'react';
import './DesignOverview.scss';

interface DesignOverviewProps {
  children: ReactNode;
}

// The frame of the landing page of the Design section. It spaces its parts and has no side columns.
const DesignOverview = ({ children }: DesignOverviewProps) => (
  <Box paddingTop="space-1100" paddingBottom="space-1600">
    <Stack spacing="space-1600">{children}</Stack>
  </Box>
);

export default DesignOverview;
