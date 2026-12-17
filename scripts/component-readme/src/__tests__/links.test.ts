import { mergeDefinitions, referencedLabels, splitDefinitions } from '../links';

describe('splitDefinitions', () => {
  it('should split the link definitions off the end of a section', () => {
    const { body, definitions } = splitDefinitions(
      '## Sizes\n\nSee [docs][docs].\n\n[docs]: https://example.com/docs\n',
    );

    expect(body).toBe('## Sizes\n\nSee [docs][docs].');
    expect([...definitions]).toEqual([['docs', 'https://example.com/docs']]);
  });

  it('should keep a definition-like line that is not at the end', () => {
    const { body, definitions } = splitDefinitions('[a]: https://a.example\n\nText after.\n');

    expect(body).toBe('[a]: https://a.example\n\nText after.');
    expect(definitions.size).toBe(0);
  });
});

describe('mergeDefinitions', () => {
  it('should merge the definitions of all sections sorted by label', () => {
    const merged = mergeDefinitions([
      { origin: 'one', definitions: new Map([['b', 'https://b.example']]) },
      { origin: 'two', definitions: new Map([['A', 'https://a.example']]) },
    ]);

    expect([...merged.keys()]).toEqual(['A', 'b']);
  });

  it('should accept one label with the same URL in two sections', () => {
    const merged = mergeDefinitions([
      { origin: 'one', definitions: new Map([['a', 'https://a.example']]) },
      { origin: 'two', definitions: new Map([['a', 'https://a.example']]) },
    ]);

    expect(merged.size).toBe(1);
  });

  it('should fail when one label has two URLs', () => {
    expect(() =>
      mergeDefinitions([
        { origin: 'section web/sizes', definitions: new Map([['a', 'https://a.example']]) },
        { origin: 'global section footer', definitions: new Map([['a', 'https://other.example']]) },
      ]),
    ).toThrow('link label "a" has two URLs');
  });
});

describe('referencedLabels', () => {
  it('should find reference-style links', () => {
    expect(referencedLabels('Use [Button][button] and [Tag][tag].')).toEqual(['button', 'tag']);
  });

  it('should ignore links in fenced and inline code', () => {
    expect(referencedLabels('Text `[a][b]`\n\n```ts\nconst x = y[0][key];\n```\n')).toEqual([]);
  });
});
