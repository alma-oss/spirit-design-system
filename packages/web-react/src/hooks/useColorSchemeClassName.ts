'use client';

import { useContext } from 'react';
import ClassNamePrefixContext from '../context/ClassNamePrefixContext';
import { applyClassNamePrefix } from '../utils/classname';
import { getColorSchemeClassName } from '../utils/getColorSchemeClassName';

export const useColorSchemeClassName = (options: Parameters<typeof getColorSchemeClassName>[0]): string => {
  const classNamePrefix = useContext(ClassNamePrefixContext);

  return applyClassNamePrefix(classNamePrefix)(getColorSchemeClassName(options));
};
