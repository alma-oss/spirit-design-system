'use client';

import icons from '@alma-oss/spirit-icons/icons';
import React, { StrictMode } from 'react';
import DocsSection from '../../../../docs/DocsSection';
import { IconsProvider } from '../../../context';
import CollapseDefault from './CollapseDefault';
import CollapseHelperClass from './CollapseHelperClass';
import CollapseHideTrigger from './CollapseHideTrigger';
import CollapseMultipleTriggers from './CollapseMultipleTriggers';
import CollapseOpenOnInit from './CollapseOpenOnInit';
import CollapseOpenOnPrint from './CollapseOpenOnPrint';
import CollapseVisibilityBreakpointDesktop from './CollapseVisibilityBreakpointDesktop';
import CollapseVisibilityBreakpointTablet from './CollapseVisibilityBreakpointTablet';

export const Preview = () => (
  <StrictMode>
    <IconsProvider value={icons}>
      <DocsSection title="Default">
        <CollapseDefault />
      </DocsSection>
      <DocsSection title="Open on Load">
        <CollapseOpenOnInit />
      </DocsSection>
      <DocsSection title="Destroy Collapsing on Tablet" tag="Resize your viewport to test">
        <CollapseVisibilityBreakpointTablet />
      </DocsSection>
      <DocsSection title="Destroy Collapsing on Desktop" tag="Resize your viewport to test">
        <CollapseVisibilityBreakpointDesktop />
      </DocsSection>
      <DocsSection title="One-time Inline Expanding">
        <CollapseHideTrigger />
      </DocsSection>
      <DocsSection title="Toggle Trigger Text">
        <CollapseHelperClass />
      </DocsSection>
      <DocsSection title="Multiple Triggers">
        <CollapseMultipleTriggers />
      </DocsSection>
      <DocsSection title="Open on Print" tag="Print preview to test" UNSAFE_className="hide-from-visual-tests">
        <CollapseOpenOnPrint />
      </DocsSection>
    </IconsProvider>
  </StrictMode>
);
