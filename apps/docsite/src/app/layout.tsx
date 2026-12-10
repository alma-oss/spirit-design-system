import { Stack } from '@alma-oss/spirit-web-react';
import { SITE_DESCRIPTION, SITE_TITLE } from '@local/config/siteConfig';
import { getSiteOrigin } from '@local/config/siteOrigin';
import { GoogleTagManager } from '@local/domains/analytics/ui/GoogleTagManager';
import { CookieConsent } from '@local/domains/consent/ui/CookieConsent';
import Footer from '@local/domains/footer/ui/Footer';
import { type ChildrenProps } from '@local/types';
import { AppProvider } from '@local/ui/AppProvider';
import { fontshareApiUrl, generalSansStylesheet } from '@local/ui/fonts';
import '@local/ui/globals.scss';
import { Header } from '@local/ui/Header';
import { Metadata } from 'next';

interface RootLayoutProps extends ChildrenProps {}

export const metadata: Metadata = {
  title: {
    template: `%s | ${SITE_TITLE}`,
    default: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(getSiteOrigin()),
  // Temporary: remove together with the `X-Robots-Tag` header in `next.config.ts` when the docsite launches.
  robots: {
    index: false,
    follow: false,
  },
};

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en">
    <head>
      <link rel="preconnect" href={fontshareApiUrl} />
      <link rel="stylesheet" href={generalSansStylesheet} />
    </head>
    <body>
      <GoogleTagManager />
      <CookieConsent />
      <AppProvider>
        <Header />
        <main>
          <Stack hasIntermediateDividers>{children}</Stack>
        </main>
        <Footer />
      </AppProvider>
    </body>
  </html>
);

export default RootLayout;
