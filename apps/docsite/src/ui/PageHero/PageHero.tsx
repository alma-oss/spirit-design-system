import {
  Box,
  Breadcrumbs,
  BreadcrumbsItem,
  Container,
  Grid,
  GridItem,
  Heading,
  Stack,
  Text,
} from '@alma-oss/spirit-web-react';
import { type ReactNode } from 'react';
import './PageHero.scss';

export interface PageHeroBreadcrumb {
  name: string;
  href: string;
}

interface PageHeroProps {
  title: string;
  description?: string;
  /** The path to the page without the homepage, which is always first. The last item is the current page. */
  breadcrumbs: PageHeroBreadcrumb[];
  /** Decorative artwork between the breadcrumbs and the title. */
  cover?: ReactNode;
}

// The header of a category page: a boxed block with centered breadcrumbs, optional cover art, title, and description.
// From tablet up the box has no side padding, so the grid inside matches the page grid and the text sits
// on the same columns as the content of the page shell.
const PageHero = ({ title, description = '', breadcrumbs, cover = null }: PageHeroProps) => (
  <Container>
    <Box
      backgroundColor="secondary"
      borderRadius="500"
      paddingX={{ mobile: 'space-800', tablet: 'space-0' }}
      paddingY={{ mobile: 'space-1000', tablet: 'space-1300' }}
    >
      <Stack spacing="space-1100">
        <div className="PageHero__breadcrumbs">
          <Breadcrumbs>
            <BreadcrumbsItem href="/">Spirit</BreadcrumbsItem>
            {breadcrumbs.map((breadcrumb, index) => (
              <BreadcrumbsItem
                key={breadcrumb.href}
                href={breadcrumb.href}
                isCurrent={index === breadcrumbs.length - 1}
              >
                {breadcrumb.name}
              </BreadcrumbsItem>
            ))}
          </Breadcrumbs>
        </div>
        {cover}
        <Grid>
          <GridItem
            columnStart={{ mobile: 1, tablet: 2, desktop: 4 }}
            columnEnd={{ mobile: 13, tablet: 12, desktop: 10 }}
          >
            <Stack spacing="space-800">
              <Heading elementType="h1" size="xlarge" textAlignment="center">
                {title}
              </Heading>
              {description && (
                <Text elementType="p" size="large" textAlignment="center">
                  {description}
                </Text>
              )}
            </Stack>
          </GridItem>
        </Grid>
      </Stack>
    </Box>
  </Container>
);

export default PageHero;
