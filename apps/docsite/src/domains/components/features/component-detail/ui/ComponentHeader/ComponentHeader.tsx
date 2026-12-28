'use client';

import { Box, Breadcrumbs, BreadcrumbsItem, Flex, Heading, Text } from '@alma-oss/spirit-web-react';
import { COMPONENTS_BAND_VARIANTS, ComponentsBand } from '@local/domains/components/ui/ComponentsBand';
import { PageActions, type PageLink } from '@local/domains/components/ui/PageActions';
import { type ComponentPlatforms } from '@local/domains/components/utils/componentPlatforms';
import { routes } from '@local/domains/routing/routes';
import useBreadcrumbs from '@local/hooks/useBreadcrumbs';
import { type ReactNode } from 'react';
import { ComponentStatus } from '../ComponentStatus';
import './ComponentHeader.scss';

interface ComponentHeaderProps {
  description?: string;
  isExperimental: boolean;
  platforms: ComponentPlatforms;
  links: readonly PageLink[];
  /** Rendered below the header inside the same band, e.g. the component playground. */
  children?: ReactNode;
}

const ComponentHeader = ({
  description = '',
  isExperimental,
  platforms,
  links,
  children = null,
}: ComponentHeaderProps) => {
  const { breadcrumbs, currentPage } = useBreadcrumbs();
  // The status block already marks an experimental component, so its title does not repeat it.
  const heading = isExperimental ? currentPage.name.replace(/^Unstable\s+/i, '') : currentPage.name;

  return (
    <ComponentsBand variant={COMPONENTS_BAND_VARIANTS.DETAIL_HEADER}>
      <Flex
        direction={{ mobile: 'vertical', tablet: 'horizontal' }}
        alignmentX={{ mobile: 'stretch', tablet: 'space-between' }}
        alignmentY={{ mobile: 'stretch', tablet: 'top' }}
        spacing="space-800"
      >
        <Flex direction="vertical" spacing="space-1000">
          <Breadcrumbs>
            <BreadcrumbsItem key="homepage" href={routes.homepage}>
              Spirit
            </BreadcrumbsItem>
            {breadcrumbs.map((breadcrumb) => (
              <BreadcrumbsItem key={breadcrumb.slug} href={breadcrumb.url} isCurrent={breadcrumb.isCurrent}>
                {breadcrumb.name}
              </BreadcrumbsItem>
            ))}
          </Breadcrumbs>

          <Flex direction="vertical" spacing="space-700">
            <Heading elementType="h1" size="large" fontWeight="semibold" marginBottom="space-0">
              {heading}
            </Heading>

            {description && (
              <Text elementType="p" size="medium" marginBottom="space-0">
                {description}
              </Text>
            )}
          </Flex>
        </Flex>

        <div className="ComponentHeader__actions">
          <Flex direction="vertical" alignmentX="right" spacing="space-700">
            <PageActions title={currentPage.name} description={description} links={links} />
            <ComponentStatus isExperimental={isExperimental} platforms={platforms} />
          </Flex>
        </div>
      </Flex>
      {children && <Box marginTop="space-1200">{children}</Box>}
    </ComponentsBand>
  );
};

export default ComponentHeader;
