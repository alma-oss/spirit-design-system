'use client';

import {
  Breadcrumbs,
  BreadcrumbsItem,
  Button,
  Flex,
  Heading,
  Icon,
  Tag,
  Text,
  VisuallyHidden,
} from '@alma-oss/spirit-web-react';
import { COMPONENTS_BAND_VARIANTS, ComponentsBand } from '@local/domains/components/ui/ComponentsBand';
import { PageActions, type PageLink } from '@local/domains/components/ui/PageActions';
import { routes } from '@local/domains/routing/routes';
import useBreadcrumbs from '@local/hooks/useBreadcrumbs';
import useIsComponentUnstable from '@local/hooks/useIsComponentUnstable';
import { type ReactNode } from 'react';
import { type HeaderIconLink } from './headerIconLinks';
import './ComponentHeader.scss';

interface ComponentHeaderProps {
  description?: string;
  links: readonly PageLink[];
  /** Icon links rendered next to the page actions. */
  iconLinks?: readonly HeaderIconLink[];
  /** Rendered below the header inside the same band, e.g. the component playground. */
  children?: ReactNode;
}

const ComponentHeader = ({ description = '', links, iconLinks = [], children = null }: ComponentHeaderProps) => {
  const { breadcrumbs, currentPage } = useBreadcrumbs();
  const isComponentUnstable = useIsComponentUnstable(currentPage.slug);

  return (
    <ComponentsBand variant={COMPONENTS_BAND_VARIANTS.DETAIL_HEADER}>
      <div className="ComponentHeader">
        <div className="ComponentHeader__text">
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

          <div className="ComponentHeader__title">
            <Heading elementType="h1" size="large" fontWeight="semibold" marginBottom="space-0">
              <Flex elementType="span" alignmentX="stretch" alignmentY="center" spacing="space-1000">
                {currentPage.name}
                {isComponentUnstable && (
                  <Tag size="large" color="warning">
                    Unstable
                  </Tag>
                )}
              </Flex>
            </Heading>

            {description && (
              <Text elementType="p" size="medium" marginBottom="space-0">
                {description}
              </Text>
            )}
          </div>
        </div>

        <div className="ComponentHeader__actions">
          <Flex alignmentY="center" spacing="space-400">
            {iconLinks.map((link) => (
              <Button
                key={link.label}
                elementType="a"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                color="tertiary"
                size="small"
                isSymmetrical
              >
                <Icon name={link.icon} />
                <VisuallyHidden>{link.label}</VisuallyHidden>
              </Button>
            ))}
            <PageActions title={currentPage.name} description={description} links={links} />
          </Flex>
        </div>
      </div>
      {children && <div className="ComponentHeader__content">{children}</div>}
    </ComponentsBand>
  );
};

export default ComponentHeader;
