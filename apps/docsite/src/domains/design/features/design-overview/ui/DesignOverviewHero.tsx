import { Box, Container, Flex, Heading, Stack, Text } from '@alma-oss/spirit-web-react';
import React from 'react';

interface DesignOverviewHeroProps {
  title: string;
  description: string;
}

// The header band takes the whole frame of the page.
const DesignOverviewHero = ({ title, description }: DesignOverviewHeroProps) => (
  <Container textAlignment="center">
    <header>
      <Box
        elementType={Flex}
        alignmentX="center"
        alignmentY="center"
        padding="space-700"
        borderRadius="500"
        UNSAFE_className="DesignOverview__hero"
      >
        <Stack spacing="space-800">
          <Heading elementType="h1" size="xlarge" fontWeight="semibold" marginBottom="space-0">
            {title}
          </Heading>
          <Text elementType="p" size="large" marginBottom="space-0">
            {description}
          </Text>
        </Stack>
      </Box>
    </header>
  </Container>
);

export default DesignOverviewHero;
