import { renderReadme, type ReadmeSources } from '../renderReadme';
import { type ReadmePart, type ReadmeTarget } from '../types';

const target = (parts: ReadmePart[]): ReadmeTarget => ({
  component: 'button',
  readme: 'web-react',
  name: 'Button',
  description: 'Button allows users to take actions.',
  output: '/repo/packages/web-react/README.md',
  parts,
});

const sources = (
  sections: Record<string, string>,
  globals: Record<string, string> = {},
  apiDefinitions: [string, string][] = [],
): ReadmeSources => ({
  readSection: (component, id) => sections[`${component}/${id}`],
  readGlobal: (id) => globals[id],
  renderApi: async ({ type }) => ({
    table: `| API of ${type} |`,
    definitions: new Map(apiDefinitions),
  }),
});

describe('renderReadme', () => {
  it('should build the README from the parts in the order of the spec', async () => {
    const markdown = await renderReadme(
      target([
        { kind: 'section', id: 'web-react/sizes' },
        { kind: 'api', options: { type: 'Props' } },
        { kind: 'section', id: 'web-react/notes' },
      ]),
      sources(
        { 'button/web-react/sizes': '## Sizes\n\nSizes.\n', 'button/web-react/notes': 'Notes.\n' },
        { 'api-footer': 'Footer text.\n' },
      ),
    );

    expect(markdown).toBe(
      '# Button\n\nButton allows users to take actions.\n\n## Sizes\n\nSizes.\n\n## API\n\n| API of Props |\n\nFooter text.\n\nNotes.\n',
    );
  });

  it('should add the API footer once, below the last API table', async () => {
    const markdown = await renderReadme(
      target([
        { kind: 'api', options: { type: 'Props' } },
        { kind: 'api', options: { type: 'CardMediaProps', level: 3 } },
        { kind: 'section', id: 'web-react/accessibility' },
      ]),
      sources({ 'button/web-react/accessibility': '## Accessibility\n' }, { 'api-footer': 'Footer text.\n' }),
    );

    expect(markdown.match(/Footer text\./g)).toHaveLength(1);
    expect(markdown.indexOf('Footer text.')).toBeGreaterThan(markdown.indexOf('| API of CardMediaProps |'));
    expect(markdown.indexOf('Footer text.')).toBeLessThan(markdown.indexOf('## Accessibility'));
  });

  it('should not add the API footer to a README without an API table', async () => {
    const markdown = await renderReadme(
      target([{ kind: 'section', id: 'web-react/a' }]),
      sources({ 'button/web-react/a': '## A\n' }),
    );

    expect(markdown).toBe('# Button\n\nButton allows users to take actions.\n\n## A\n');
  });

  it('should fail when the API footer section file is missing', async () => {
    await expect(renderReadme(target([{ kind: 'api', options: { type: 'Props' } }]), sources({}))).rejects.toThrow(
      'global section "api-footer" does not exist in docs/sections.',
    );
  });

  it('should merge the link definitions of all sections at the end, sorted and without duplicates', async () => {
    const markdown = await renderReadme(
      target([
        { kind: 'section', id: 'web-react/a' },
        { kind: 'section', id: 'common/b' },
        { kind: 'global', id: 'footer' },
      ]),
      sources(
        {
          'button/web-react/a': 'See [one][z-one].\n\n[z-one]: https://z.example\n',
          'button/common/b':
            'See [two][a-two] and [one][z-one].\n\n[a-two]: https://a.example\n[z-one]: https://z.example\n',
        },
        { footer: 'Footer.\n' },
      ),
    );

    expect(markdown.endsWith('\n[a-two]: https://a.example\n[z-one]: https://z.example\n')).toBe(true);
    expect(markdown.match(/\[z-one\]:/g)).toHaveLength(1);
  });

  it('should fail with the component, README, and section name when a section file is missing', async () => {
    await expect(renderReadme(target([{ kind: 'section', id: 'web-react/missing' }]), sources({}))).rejects.toThrow(
      'component "button", README "web-react": section "web-react/missing" does not exist in docs/components/button/sections.',
    );
  });

  it('should fail when a global section file is missing', async () => {
    await expect(renderReadme(target([{ kind: 'global', id: 'missing' }]), sources({}))).rejects.toThrow(
      'global section "missing" does not exist in docs/sections.',
    );
  });

  it('should fail when a link has no definition in any section', async () => {
    await expect(
      renderReadme(
        target([{ kind: 'section', id: 'web-react/a' }]),
        sources({ 'button/web-react/a': 'See [x][nowhere].\n' }),
      ),
    ).rejects.toThrow('no link definition for [nowhere]');
  });

  it('should leave out the description line when the spec has no description', async () => {
    const markdown = await renderReadme({ ...target([]), description: '' }, sources({}));

    expect(markdown).toBe('# Button\n');
  });

  it('should add the link definitions of the API table to the README', async () => {
    const markdown = await renderReadme(
      target([{ kind: 'api', options: { type: 'Props' } }]),
      sources({}, { 'api-footer': 'Footer.\n' }, [['size', 'https://x/size']]),
    );

    expect(markdown.endsWith('\n[size]: https://x/size\n')).toBe(true);
  });

  it('should fail when the API table and a section define one link with different URLs', async () => {
    await expect(
      renderReadme(
        target([
          { kind: 'section', id: 'web-react/a' },
          { kind: 'api', options: { type: 'Props' } },
        ]),
        sources(
          { 'button/web-react/a': 'See [x][size].\n\n[size]: https://other.example\n' },
          { 'api-footer': 'Footer.\n' },
          [['size', 'https://x/size']],
        ),
      ),
    ).rejects.toThrow('size');
  });

  it('should write the heading of an API table with the title and level of the part', async () => {
    const markdown = await renderReadme(
      target([
        { kind: 'api', options: { type: 'Props' } },
        { kind: 'api', options: { type: 'CardMediaProps', title: 'API', level: 3 } },
        { kind: 'api', options: { type: 'CardBodyProps', title: 'Body API', level: 4 } },
      ]),
      sources({}, { 'api-footer': 'Footer.\n' }),
    );

    expect(markdown).toContain('## API\n\n| API of Props |');
    expect(markdown).toContain('### API\n\n| API of CardMediaProps |');
    expect(markdown).toContain('#### Body API\n\n| API of CardBodyProps |');
  });
});
