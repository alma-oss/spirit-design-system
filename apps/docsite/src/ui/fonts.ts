import {
  Cal_Sans as CalSans,
  Geist,
  Geist_Mono as GeistMono,
  Inter,
  Roboto_Mono as RobotoMono,
} from 'next/font/google';

// Bindings are required by next/font. Importing this module emits @font-face
// for Spirit's `'Inter'` and `'Roboto Mono'` families; the class names are unused.
export const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  display: 'swap',
});

export const robotoMono = RobotoMono({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  display: 'swap',
});

// TEMPORARY: font families of the facelift, used by the typography styles in `facelift/@tokens.scss`.
// Remove together with that folder.
export const calSans = CalSans({
  weight: '400',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  adjustFontFallback: false,
});

export const geist = Geist({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

export const geistMono = GeistMono({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

export const fontshareApiUrl = 'https://api.fontshare.com';
export const generalSansStylesheet = `${fontshareApiUrl}/v2/css?f%5B%5D=general-sans@700&display=swap`;
