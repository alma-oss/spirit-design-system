import { arrangeSectionNav, findPageTabs } from '../sectionNavLayout';

const generated = [
  { title: 'Colors', href: '/d/colors', children: [{ title: 'Primitives', href: '/d/colors/primitives' }] },
  {
    title: 'Global Tokens',
    href: '/d/global-tokens',
    children: [
      { title: 'Spacing', href: '/d/global-tokens/spacing' },
      {
        title: 'Typography',
        href: '/d/global-tokens/typography',
        children: [{ title: 'Spirit Tokens', href: '/d/global-tokens/typography/spirit-tokens' }],
      },
    ],
  },
  { title: 'Icons', href: '/d/icons' },
  { title: 'Visual Hierarchy', href: '/d/visual-hierarchy' },
];

describe('arrangeSectionNav', () => {
  it('should leave a section without a layout as it is', () => {
    expect(arrangeSectionNav('helpers', generated, undefined)).toEqual(generated);
  });

  it('should order, move, rename and group pages, and keep the unlisted ones at the end', () => {
    const nav = arrangeSectionNav('d', generated, [
      { href: '/d/colors' },
      { href: '/d/global-tokens/typography' },
      { href: '/d/assets', title: 'Assets', target: '/d/icons', children: [{ href: '/d/icons' }] },
      { href: '/d/global-tokens', title: 'Tokens' },
      { href: '/d/accessibility', title: 'Accessibility' },
      { href: '/d/missing' },
    ]);

    expect(nav.map((node) => node.title)).toEqual([
      'Colors',
      'Typography',
      'Assets',
      'Tokens',
      'Accessibility',
      'Visual Hierarchy',
    ]);
    expect(nav[1]?.children?.map((node) => node.href)).toEqual(['/d/global-tokens/typography/spirit-tokens']);
    expect(nav[2]).toEqual({
      title: 'Assets',
      href: '/d/assets',
      target: '/d/icons',
      children: [{ title: 'Icons', href: '/d/icons' }],
    });
    expect(nav[3]?.children?.map((node) => node.title)).toEqual(['Spacing']);
  });
});

describe('page tabs', () => {
  const tokens = [
    {
      title: 'Global Tokens',
      href: '/design/global-tokens',
      children: [
        {
          title: 'Radius',
          href: '/design/global-tokens/radius',
          hasPage: true,
          children: [
            { title: 'Customisation', href: '/design/global-tokens/radius/customisation' },
            { title: 'Spirit Tokens', href: '/design/global-tokens/radius/spirit-tokens' },
          ],
        },
      ],
    },
  ];

  it('should show the pages under a page as tabs, with the overview first', () => {
    const expected = {
      page: tokens[0]?.children[0],
      tabs: [
        { title: 'Overview', href: '/design/global-tokens/radius' },
        { title: 'Spirit Tokens', href: '/design/global-tokens/radius/spirit-tokens' },
        { title: 'Customisation', href: '/design/global-tokens/radius/customisation' },
      ],
    };

    expect(findPageTabs('design', tokens, '/design/global-tokens/radius')).toEqual(expected);
    expect(findPageTabs('design', tokens, '/design/global-tokens/radius/customisation')).toEqual(expected);
  });

  it('should have no tabs for a group or for a section without tabs', () => {
    expect(findPageTabs('design', tokens, '/design/global-tokens')).toBeUndefined();
    expect(findPageTabs('helpers', tokens, '/design/global-tokens/radius')).toBeUndefined();
  });

  it('should leave the tabs out of the sidebar', () => {
    expect(arrangeSectionNav('design', tokens, [])[0]?.children).toEqual([
      { title: 'Radius', href: '/design/global-tokens/radius', hasPage: true },
    ]);
  });
});
