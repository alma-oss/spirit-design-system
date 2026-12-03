import React, { type ReactNode } from 'react';
import { ClassNamePrefixProvider } from '../../src/context/ClassNamePrefixContext';

export const withClassNamePrefix =
  (prefix: string) =>
  ({ children }: { children: ReactNode }) => (
    <ClassNamePrefixProvider value={prefix}>{children}</ClassNamePrefixProvider>
  );
