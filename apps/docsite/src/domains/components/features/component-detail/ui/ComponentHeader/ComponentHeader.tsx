'use client';

import { Flex, Heading, Tag, Text } from '@alma-oss/spirit-web-react';
import { COMPONENTS_BAND_VARIANTS, ComponentsBand } from '@local/domains/components/ui/ComponentsBand';
import useBreadcrumbs from '@local/hooks/useBreadcrumbs';
import useIsComponentUnstable from '@local/hooks/useIsComponentUnstable';
import { type ReactNode } from 'react';
import ComponentPager, { type ComponentPagerLink } from './ComponentPager';
import './ComponentHeader.scss';

interface ComponentHeaderProps {
  description?: string;
  /** The neighbours of the component in the list of all components. */
  previous?: ComponentPagerLink;
  next?: ComponentPagerLink;
  /** Rendered in its own band below the header, e.g. the component playground. */
  children?: ReactNode;
}

const ComponentHeader = ({
  description = '',
  previous = undefined,
  next = undefined,
  children = null,
}: ComponentHeaderProps) => {
  const { currentPage } = useBreadcrumbs();
  const isComponentUnstable = useIsComponentUnstable(currentPage.slug);

  return (
    <>
      <ComponentsBand variant={COMPONENTS_BAND_VARIANTS.DETAIL_HEADER}>
        <div className="ComponentHeader">
          <div className="ComponentHeader__text">
            <div className="ComponentHeader__title">
              <Heading
                elementType="h1"
                size="large"
                fontWeight="semibold"
                marginBottom="space-0"
                UNSAFE_className="docs-display-small"
              >
                <Flex elementType="span" alignmentX="stretch" alignmentY="center" spacing="space-1000">
                  {isComponentUnstable ? currentPage.name.replace(/^Unstable /, '') : currentPage.name}
                  {isComponentUnstable && (
                    <Tag size="large" color="warning">
                      Unstable
                    </Tag>
                  )}
                </Flex>
              </Heading>

              {description && (
                <Text elementType="p" size="xlarge" textColor="secondary" marginBottom="space-0">
                  {description}
                </Text>
              )}
            </div>
          </div>

          <div className="ComponentHeader__actions">
            <ComponentPager previous={previous} next={next} />
          </div>
        </div>
      </ComponentsBand>
      {children && <ComponentsBand variant={COMPONENTS_BAND_VARIANTS.PLAYGROUND}>{children}</ComponentsBand>}
    </>
  );
};

export default ComponentHeader;
