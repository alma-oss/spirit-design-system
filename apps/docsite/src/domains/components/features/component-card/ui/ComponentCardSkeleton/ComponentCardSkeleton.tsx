import { SkeletonShape } from '@alma-oss/spirit-web-react';
import React from 'react';

const ComponentCardSkeleton = () => (
  <li>
    <SkeletonShape
      width={0}
      height={0}
      borderRadius={16}
      UNSAFE_style={{ width: '100%', height: 'auto', aspectRatio: '4 / 3' }}
    />
  </li>
);

export default ComponentCardSkeleton;
