import { isPlatformTooltipHref, parsePlatformTooltip } from '../platformTooltip';

describe('parsePlatformTooltip', () => {
  it('should return plain text as one part', () => {
    expect(parsePlatformTooltip('Use a link.')).toEqual([{ text: 'Use a link.' }]);
  });

  it('should split links from the text around them', () => {
    expect(parsePlatformTooltip('Use [helpers](/helpers) or [Figma](https://figma.com/a).')).toEqual([
      { text: 'Use ' },
      { text: 'helpers', href: '/helpers' },
      { text: ' or ' },
      { text: 'Figma', href: 'https://figma.com/a' },
      { text: '.' },
    ]);
  });

  it('should return only the link when there is no other text', () => {
    expect(parsePlatformTooltip('[helpers](/helpers)')).toEqual([{ text: 'helpers', href: '/helpers' }]);
  });

  it('should keep other Markdown as written', () => {
    expect(parsePlatformTooltip('**Bold** `code` [no link]')).toEqual([{ text: '**Bold** `code` [no link]' }]);
  });
});

describe('isPlatformTooltipHref', () => {
  it.each(['/', '/helpers/typography', '/helpers#text', 'https://example.com/a'])('should accept "%s"', (href) => {
    expect(isPlatformTooltipHref(href)).toBe(true);
  });

  it.each([
    '',
    'helpers',
    './helpers',
    '//example.com',
    '/\\example.com',
    '/helpers "Title"',
    'http://example.com',
    'https://',
    'mailto:a@example.com',
    'data:text/html,a',
  ])('should reject "%s"', (href) => {
    expect(isPlatformTooltipHref(href)).toBe(false);
  });
});
