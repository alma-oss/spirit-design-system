'use client';

import { useContext } from 'react';
import ClassNamePrefixContext from '../context/ClassNamePrefixContext';
import type { PlacementDictionaryType } from '../types/shared';
import { getPlacementClassName } from '../utils/getPlacementClassName';

export const usePlacementClassName = (
  placement: PlacementDictionaryType | undefined,
  options?: { isControlled?: boolean },
): string => {
  const classNamePrefix = useContext(ClassNamePrefixContext);

  return getPlacementClassName(placement, { ...options, prefix: classNamePrefix });
};
