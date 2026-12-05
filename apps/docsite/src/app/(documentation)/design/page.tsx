import { Container, Stack, StackItem } from '@alma-oss/spirit-web-react';
import { fetchDesignOverview } from '@local/domains/design/features/design-overview/repositories/designOverviewRepository';
import DesignOverview from '@local/domains/design/features/design-overview/ui/DesignOverview';
import DesignOverviewCards from '@local/domains/design/features/design-overview/ui/DesignOverviewCards';
import DesignOverviewHero from '@local/domains/design/features/design-overview/ui/DesignOverviewHero';
import DesignOverviewSection from '@local/domains/design/features/design-overview/ui/DesignOverviewSection';
import DesignOverviewTiles from '@local/domains/design/features/design-overview/ui/DesignOverviewTiles';
import { type Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Design',
};

// The landing page of the Design section: a header, the design resources, and a section for each group of pages.
// It has no side columns. The header takes the whole frame of the page, the rest keeps to the width of the large
// container, like the components listing. A line divides each section from the content above it.
const DesignPage = () => {
  const { title, description, resources, sections } = fetchDesignOverview();

  return (
    <DesignOverview>
      <DesignOverviewHero title={title} description={description} />

      <Container size="large">
        <Stack spacing="space-1400" hasIntermediateDividers>
          <StackItem>
            <DesignOverviewTiles items={resources} label="Design resources" />
          </StackItem>

          {sections.map(({ id, title: sectionTitle, description: sectionDescription, cards, tiles }) => (
            <StackItem key={id}>
              <DesignOverviewSection id={id} title={sectionTitle} description={sectionDescription}>
                {cards && <DesignOverviewCards items={cards} />}
                {tiles && <DesignOverviewTiles items={tiles} />}
              </DesignOverviewSection>
            </StackItem>
          ))}
        </Stack>
      </Container>
    </DesignOverview>
  );
};

export default DesignPage;
