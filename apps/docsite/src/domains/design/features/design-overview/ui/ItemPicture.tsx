import { Box, Flex } from '@alma-oss/spirit-web-react';
import Image from 'next/image';
import React from 'react';
import { type DesignOverviewItem } from '../types';

interface ItemPictureProps extends Pick<DesignOverviewItem, 'picture'> {
  variant: 'tile' | 'card';
}

// The pictures are drawn like the pictures of the components and sit in the middle of a gray tile.
const ItemPicture = ({ picture, variant }: ItemPictureProps) => (
  <Box
    elementType={Flex}
    alignmentX="center"
    alignmentY="center"
    backgroundColor="secondary"
    borderRadius="500"
    UNSAFE_className={`DesignOverview__picture--${variant}`}
  >
    <Image src={`/design-overview/${picture}.svg`} alt="" width={120} height={96} className="DesignOverview__image" />
  </Box>
);

export default ItemPicture;
