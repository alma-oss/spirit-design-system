'use client';

import { getColorSchemeClassName } from '../utils/getColorSchemeClassName';
import { useClassNamePrefix } from './useClassNamePrefix';

export const useColorSchemeClassName = (options: Parameters<typeof getColorSchemeClassName>[0]): string =>
  useClassNamePrefix(getColorSchemeClassName(options));
