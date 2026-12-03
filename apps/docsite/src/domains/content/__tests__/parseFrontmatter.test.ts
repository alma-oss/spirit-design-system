import { parseCanonicalFrontmatter } from '../parseFrontmatter';

describe('parseCanonicalFrontmatter', () => {
  it('should read the title and leave the body', () => {
    const raw = `---
title: Button
---

Hello
`;

    expect(parseCanonicalFrontmatter(raw)).toEqual({
      data: { title: 'Button' },
      meta: { title: 'Button' },
      body: '\nHello\n',
    });
  });

  it('should return the other keys of the frontmatter as meta', () => {
    const raw = `---
title: Color Palette
cover: [Purple, Red]
---
`;

    expect(parseCanonicalFrontmatter(raw).meta).toEqual({ title: 'Color Palette', cover: ['Purple', 'Red'] });
  });

  it('should return an empty title when frontmatter is missing', () => {
    expect(parseCanonicalFrontmatter('Hello')).toEqual({ data: { title: '' }, meta: {}, body: 'Hello' });
  });
});
