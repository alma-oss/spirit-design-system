'use client';

// Because there is no `dist` directory during the CI run

import icons from '@alma-oss/spirit-icons/icons';
import React, { StrictMode } from 'react';
import DocsSection from '../../../../docs/DocsSection';
import { IconsProvider } from '../../../context';
import AccordionBasic from './AccordionBasic';
import AccordionOneItemOpenAtATime from './AccordionOneItemOpenAtATime';
import AccordionOpenOnPrint from './AccordionOpenOnPrint';

export const Preview = () => (
  <StrictMode>
    <IconsProvider value={icons}>
      <DocsSection title="Basic Usage">
        <AccordionBasic />
      </DocsSection>
      <DocsSection title="One Item Open at a Time">
        <AccordionOneItemOpenAtATime />
      </DocsSection>
      <DocsSection title="Open on Print" tag="Print preview to test" UNSAFE_className="hide-from-visual-tests">
        <AccordionOpenOnPrint />
      </DocsSection>
    </IconsProvider>
  </StrictMode>
);
