import { Flex, Stack, Text } from '@alma-oss/spirit-web-react';
import React from 'react';
import { type DesignOverviewItem } from '../types';
import ItemPicture from './ItemPicture';
import ItemTitle from './ItemTitle';

interface OverviewItemProps extends DesignOverviewItem {
  /** A tile has a large picture above the text, a card has a small square picture next to it. */
  variant?: 'tile' | 'card';
}

const OverviewItem = ({ title, description, href = undefined, picture, variant = 'tile' }: OverviewItemProps) => {
  const isCard = variant === 'card';

  const content = (
    <Stack spacing={isCard ? 'space-300' : 'space-400'}>
      <ItemTitle title={title} href={href} />
      <Text elementType="p" size={isCard ? undefined : 'small'} textColor="secondary" marginBottom="space-0">
        {description}
      </Text>
    </Stack>
  );

  return (
    <li className="DesignOverview__item">
      {isCard ? (
        <Flex alignmentY="center" spacing={{ mobile: 'space-700', tablet: 'space-1000' }}>
          <ItemPicture picture={picture} variant={variant} />
          <div className="DesignOverview__cardText">{content}</div>
        </Flex>
      ) : (
        <Stack spacing="space-700">
          <ItemPicture picture={picture} variant={variant} />
          {content}
        </Stack>
      )}
    </li>
  );
};

export default OverviewItem;
