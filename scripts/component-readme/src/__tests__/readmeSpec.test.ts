import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { componentSpecFileName, loadReadmeTargets, readReadmeTargets } from '../readmeSpec';

const roots: string[] = [];

afterAll(() => roots.forEach((root) => rmSync(root, { recursive: true, force: true })));

const createRepo = (specs: Record<string, string>): string => {
  const root = mkdtempSync(path.join(os.tmpdir(), 'readme-spec-'));

  roots.push(root);

  Object.entries(specs).forEach(([id, contents]) => {
    mkdirSync(path.join(root, 'docs/components', id), { recursive: true });
    writeFileSync(path.join(root, 'docs/components', id, componentSpecFileName(id)), contents);
  });

  return root;
};

const spec = (readme: string, id = 'button') => `kind: component
id: ${id}
name: Button
description: Button allows users to take actions.
$extensions:
  spirit.readme:
    context: A note for readers of the spec.
    web:
      output: ../../../packages/web/README.md
      parts:
${readme}
`;

const read = (parts: string, id = 'button') => {
  const root = createRepo({ [id]: spec(parts, id) });

  return () => readReadmeTargets(path.join(root, 'docs/components', id, componentSpecFileName(id)), root);
};

describe('readReadmeTargets', () => {
  it('should read the parts of a README in order', () => {
    const [target] = read(
      [
        '        - section: web/basic-usage',
        '        - section: common/intro',
        '        - global: api-footer',
        "        - api: { type: \"SpiritButtonProps<'button'>\", typeLinks: { size: '[Size][size]' }, exclude: [name] }",
      ].join('\n'),
    )();

    expect(target?.component).toBe('button');
    expect(target?.readme).toBe('web');
    expect(target?.description).toBe('Button allows users to take actions.');
    expect(target?.output.endsWith('packages/web/README.md')).toBe(true);
    expect(target?.parts).toEqual([
      { kind: 'section', id: 'web/basic-usage' },
      { kind: 'section', id: 'common/intro' },
      { kind: 'global', id: 'api-footer' },
      {
        kind: 'api',
        options: { type: "SpiritButtonProps<'button'>", typeLinks: { size: '[Size][size]' }, exclude: ['name'] },
      },
    ]);
  });

  it('should read the heading title and level of an api part', () => {
    const [target] = read('        - api: { type: SpiritCardMediaProps, title: CardMedia API, level: 3 }')();

    expect(target?.parts).toEqual([
      { kind: 'api', options: { type: 'SpiritCardMediaProps', title: 'CardMedia API', level: 3 } },
    ]);
  });

  it('should return no README for a spec without the extension', () => {
    const root = createRepo({ tag: 'kind: component\nid: tag\nname: Tag\ndescription: Tag.\n' });

    expect(readReadmeTargets(path.join(root, 'docs/components/tag/Tag.dsds.yaml'), root)).toEqual([]);
  });

  it.each([
    ['an unknown part kind', '        - footer: true', 'exactly one key'],
    ['two keys in one part', '        - { global: footer, section: web/a }', 'exactly one key'],
    ['a header part', '        - header: true', '"header" is not a part anymore'],
    ['a section of another README', '        - section: web-react/sizes', 'is not part of the "web" README'],
    ['a section id without a folder', '        - section: sizes', 'must look like "web/basic-usage"'],
    ['a section id that leaves the folder', '        - section: web/../x', 'must look like'],
    ['a global section with a slash', '        - global: web/footer', 'must be kebab-case'],
    ['an api part without a type', '        - api: {}', '"api" needs a "type"'],
    ['an api type link that is not text', '        - api: { type: A, typeLinks: { a: 1 } }', '"api.typeLinks"'],
    ['an api title that is empty', "        - api: { type: A, title: '' }", '"api.title"'],
    ['an api level of 1', '        - api: { type: A, level: 1 }', '"api.level" must be a heading level from 2 to 6'],
    ['an api level that is not a number', "        - api: { type: A, level: '3' }", '"api.level"'],
  ])('should reject %s', (_name, parts, message) => {
    expect(read(parts)).toThrow(message);
  });

  it('should reject an output outside of the repository', () => {
    const root = createRepo({
      button: spec('        - section: web/usage').replace('../../../packages/web/README.md', '../../../../outside.md'),
    });

    expect(() => readReadmeTargets(path.join(root, 'docs/components/button/Button.dsds.yaml'), root)).toThrow(
      '"output" must be a Markdown file inside the repository',
    );
  });
});

describe('componentSpecFileName', () => {
  it('should name a spec after its folder in PascalCase', () => {
    expect(componentSpecFileName('split-tag')).toBe('SplitTag.dsds.yaml');
  });
});

describe('loadReadmeTargets', () => {
  it('should load the READMEs of every component, or only of the requested one', () => {
    const root = createRepo({
      button: spec('        - section: web/usage'),
      tag: spec('        - section: web/usage', 'tag'),
    });

    expect(loadReadmeTargets(root).map(({ component }) => component)).toEqual(['button', 'tag']);
    expect(loadReadmeTargets(root, 'tag').map(({ component }) => component)).toEqual(['tag']);
  });
});
