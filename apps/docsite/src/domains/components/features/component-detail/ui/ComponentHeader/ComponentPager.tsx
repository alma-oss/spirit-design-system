import { Button, ButtonLink, Flex, Icon } from '@alma-oss/spirit-web-react';
import NextLink from 'next/link';

export interface ComponentPagerLink {
  title: string;
  href: string;
}

interface ComponentPagerProps {
  previous?: ComponentPagerLink;
  next?: ComponentPagerLink;
}

interface PagerButtonProps {
  link?: ComponentPagerLink;
  direction: 'previous' | 'next';
}

const PagerButton = ({ link = undefined, direction }: PagerButtonProps) => {
  const icon = <Icon name={direction === 'previous' ? 'chevron-left' : 'chevron-right'} />;
  const label = direction === 'previous' ? 'Previous component' : 'Next component';

  // The first and the last component of the list have nowhere to go in one direction.
  if (!link) {
    return (
      <Button color="secondary" size="small" isSymmetrical isDisabled aria-label={label}>
        {icon}
      </Button>
    );
  }

  return (
    <ButtonLink
      elementType={NextLink}
      href={link.href}
      color="secondary"
      size="small"
      isSymmetrical
      aria-label={`${label}: ${link.title}`}
      title={link.title}
      data-component-switch-trigger
    >
      {icon}
    </ButtonLink>
  );
};

// Moves to the neighbours of the component in the list of the sidebar.
const ComponentPager = ({ previous = undefined, next = undefined }: ComponentPagerProps) => (
  <Flex elementType="nav" aria-label="Components" spacing="space-400" alignmentY="center">
    <PagerButton link={previous} direction="previous" />
    <PagerButton link={next} direction="next" />
  </Flex>
);

export default ComponentPager;
