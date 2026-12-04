import { SkeletonShape } from '@alma-oss/spirit-web-react';
import React from 'react';
import './ComponentCardSkeleton.scss';

const ComponentCardSkeleton = () => (
  <li className="ComponentCardSkeleton">
    <SkeletonShape width="100%" height="100%" />
  </li>
);

export default ComponentCardSkeleton;
