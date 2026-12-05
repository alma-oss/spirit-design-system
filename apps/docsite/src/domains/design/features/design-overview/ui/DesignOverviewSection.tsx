import { Grid, GridItem, Heading, Stack, Text } from '@alma-oss/spirit-web-react';
import React, { type ReactNode } from 'react';

interface DesignOverviewSectionProps {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
}

// A group of pages under a heading. The heading and the description keep to a part of the columns.
const DesignOverviewSection = ({ id, title, description, children }: DesignOverviewSectionProps) => (
  <Stack elementType="section" spacing="space-1200" aria-labelledby={`${id}-heading`}>
    <Grid cols={{ mobile: 1, tablet: 12 }}>
      <GridItem columnStart={{ tablet: 1 }} columnEnd={{ tablet: 11, desktop: 7 }}>
        <Stack spacing="space-700">
          <Heading elementType="h2" size="large" fontWeight="semibold" marginBottom="space-0" id={`${id}-heading`}>
            {title}
          </Heading>
          <Text elementType="p" size="large" textColor="secondary" marginBottom="space-0">
            {description}
          </Text>
        </Stack>
      </GridItem>
    </Grid>
    {children}
  </Stack>
);

export default DesignOverviewSection;
