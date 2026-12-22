import { readdirSync } from 'node:fs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { getRepoRoot } from '@local/config/paths';
import { componentDocsDirectory } from '@local/domains/routing/routes';
import { componentNameToSlug } from '../../utils/componentSlug';
import {
  getComponentSpec,
  getComponentSpecTab,
  getComponentSpecTabPath,
  listSpecComponentNames,
  loadComponentSpecs,
} from '../componentSpecsRepository';

const roots: string[] = [];

afterEach(async () => {
  await Promise.all(roots.splice(0).map((root) => fs.rm(root, { recursive: true, force: true })));
});

const createRepo = async (files: Record<string, string>): Promise<string> => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'component-specs-'));

  roots.push(root);

  await Promise.all(
    Object.entries(files).map(async ([file, contents]) => {
      await fs.mkdir(path.dirname(path.join(root, file)), { recursive: true });
      await fs.writeFile(path.join(root, file), contents, 'utf8');
    }),
  );

  return root;
};

const indexListing = (...hrefs: string[]) => `schemaVersion: '0.25.1'
name: Test
refs:
${hrefs.map((href) => `  - href: ${href}\n    rel: file\n`).join('')}`;

const INDEX = indexListing('./components/button/Button.dsds.yaml');
const BUTTON_SPEC = 'docs/components/button/Button.dsds.yaml';
const BUTTON_OVERVIEW = 'docs/components/button/overview.md';

const PLATFORMS = '{figma: {status: up-to-date}, web: {status: outdated}, react: {status: up-to-date}}';

const buttonSpec = (tabs: string, id = 'button', refs = '', platforms = PLATFORMS) => `kind: component
id: ${id}
name: Button
description: Button allows users to take actions.
${refs}$extensions:
  spirit.docsite:
    platforms: ${platforms}
    tabs: ${tabs}
`;

const GUIDELINES = '{id: guidelines, source: {kind: markdown, path: ./overview.md}}';

describe('componentSpecsRepository', () => {
  it('should fail when the global spec does not exist', () => {
    expect(() => loadComponentSpecs(path.join(os.tmpdir(), 'no-specs-here'))).toThrow(
      'docs/spirit.dsds.yaml does not exist',
    );
  });

  it('should give every web-react component a spec that starts with guidelines', () => {
    const components = readdirSync(path.join(getRepoRoot(), componentDocsDirectory), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);
    const specs = loadComponentSpecs();

    expect(components.filter((component) => !specs.some(({ id }) => id === componentNameToSlug(component)))).toEqual(
      [],
    );
    expect(specs.every(({ tabs }) => tabs[0]?.id === 'guidelines')).toBe(true);
  });

  it('should list the component names sorted by URL slug', () => {
    const names = listSpecComponentNames();

    expect(names).toEqual(expect.arrayContaining(['Button', 'Offcanvas', 'UNSTABLE_Combobox']));
    expect(names.map(componentNameToSlug)).toEqual([...names.map(componentNameToSlug)].sort());
  });

  it('should resolve a tab source from the folder of its spec', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(
        `[${GUIDELINES}, {id: web, source: {kind: markdown, path: ../../../packages/web/Button/README.md}}]`,
      ),
      [BUTTON_OVERVIEW]: '# Button\n',
      'packages/web/Button/README.md': '# Button\n',
    });

    expect(getComponentSpecTab('button', 'guidelines', root)).toEqual({
      kind: 'markdown',
      path: path.join(root, BUTTON_OVERVIEW),
    });
    expect(getComponentSpecTabPath('button', 'web', root)).toBe(path.join(root, 'packages/web/Button/README.md'));
  });

  it('should read the Figma link of a component from its design ref', () => {
    expect(getComponentSpec('button')?.figmaUrl).toMatch(/^https:\/\/www\.figma\.com\/design\/.+node-id=\d+-\d+$/);
  });

  it('should have no Figma link when the spec has no design ref', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}]`),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(getComponentSpec('button', root)).not.toHaveProperty('figmaUrl');
  });

  it('should reject a spec with more than one design ref', async () => {
    const refs = `refs:
  - {href: 'https://www.figma.com/design/a', rel: design}
  - {href: 'https://www.figma.com/design/b', rel: design}
`;
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}]`, 'button', refs),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow('only one "rel: design" ref is allowed');
  });

  it('should reject a design ref that is not an absolute https link', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}]`, 'button', 'refs:\n  - {href: ./button.fig, rel: design}\n'),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow('the "rel: design" ref must have an absolute https "href"');
  });

  it('should read the platform statuses and trim a custom tooltip', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(
        `[${GUIDELINES}]`,
        'button',
        '',
        '{figma: {status: up-to-date}, web: {status: not-available, tooltip: " Use a link. "}, react: {status: outdated}}',
      ),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(getComponentSpec('button', root)).toMatchObject({
      isExperimental: false,
      platforms: {
        figma: { status: 'up-to-date' },
        web: { status: 'not-available', tooltip: 'Use a link.' },
        react: { status: 'outdated' },
      },
    });
  });

  it('should keep the links of a tooltip as Markdown', async () => {
    const tooltip = 'See [helpers](/helpers) or [docs](https://example.com/docs).';
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(
        `[${GUIDELINES}]`,
        'button',
        '',
        PLATFORMS.replace('outdated', `outdated, tooltip: "${tooltip}"`),
      ),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(getComponentSpec('button', root)?.platforms.web).toEqual({ status: 'outdated', tooltip });
  });

  it.each([
    ['no platforms', 'null', '"$extensions.spirit.docsite.platforms" must list figma, web, react'],
    ['a missing platform', '{figma: {status: outdated}, web: {status: outdated}}', 'platform "react": a map'],
    ['an unknown platform', `${PLATFORMS.slice(0, -1)}, vue: {status: outdated}}`, 'unknown platform "vue"'],
    ['an unknown status', PLATFORMS.replace('outdated', 'soon'), 'platform "web": unknown status "soon"'],
    [
      'an empty tooltip',
      PLATFORMS.replace('outdated', 'outdated, tooltip: ""'),
      'platform "web": "tooltip" must be a non-empty text',
    ],
    [
      'a tooltip link that is not a site path or an https URL',
      PLATFORMS.replace('outdated', 'outdated, tooltip: "See [helpers](//example.com)."'),
      'component "button", platform "web": "tooltip" link target must be a site path starting with one "/" or an absolute https URL, got "//example.com"',
    ],
    [
      'a tooltip link without a text',
      PLATFORMS.replace('outdated', 'outdated, tooltip: "[](/helpers)"'),
      'platform "web": "tooltip" link to "/helpers" must have a text',
    ],
  ])('should reject a spec with %s', async (_, platforms, message) => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}]`, 'button', '', platforms),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow(message);
  });

  it('should return no tab when the spec does not declare it', () => {
    expect(getComponentSpecTab('button', 'web-preview')).toBeNull();
  });

  it('should return no spec for a component the global spec does not list', () => {
    expect(getComponentSpec('missing-component')).toBeNull();
    expect(getComponentSpecTab('missing-component', 'guidelines')).toBeNull();
  });

  it('should give an experimental component an `unstable-` URL', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: `${buttonSpec(`[${GUIDELINES}]`)}metadata:\n  status:\n    status: experimental\n`,
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(getComponentSpec('unstable-button', root)).toMatchObject({ id: 'unstable-button', isExperimental: true });
    expect(getComponentSpec('button', root)).toBeNull();
    expect(listSpecComponentNames(root)).toEqual(['UNSTABLE_Button']);
  });

  it('should reject a spec folder with the `unstable-` prefix', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': indexListing('./components/unstable-button/Button.dsds.yaml'),
    });

    expect(() => loadComponentSpecs(root)).toThrow('must not use the "unstable-" prefix');
  });

  it('should reject a spec file that is not named after its folder', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': indexListing('./components/button/component.dsds.yaml'),
    });

    expect(() => loadComponentSpecs(root)).toThrow('must point at docs/components/<id>/<Name>.dsds.yaml');
  });

  it('should reject a ref that does not follow the folder layout', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': indexListing('./components/button.dsds.yaml'),
      'docs/components/button.dsds.yaml': buttonSpec(`[${GUIDELINES}]`),
    });

    expect(() => loadComponentSpecs(root)).toThrow('must point at docs/components/<id>/<Name>.dsds.yaml');
  });

  it('should reject a spec whose id does not match its folder', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}]`, 'card'),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow('"id" must be "button", the name of its folder');
  });

  it.each(['videos', 'figma'])('should reject the tab id "%s" that the docsite does not know', async (tab) => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}, {id: ${tab}, source: {kind: markdown, path: ./overview.md}}]`),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow(`unknown tab "${tab}"`);
  });

  it('should reject a spec whose first tab is not guidelines', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec('[{id: design, source: {kind: markdown, path: ./design.md}}]'),
      'docs/components/button/design.md': '# Design\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow('the first tab must be "guidelines"');
  });

  it('should name the component, tab, and source when a declared file is missing', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}]`),
    });

    expect(() => loadComponentSpecs(root)).toThrow(
      'component "button", tab "guidelines": source file "./overview.md" does not exist.',
    );
  });

  it('should reject a source path that leaves the repository', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec('[{id: guidelines, source: {kind: markdown, path: ../../../../etc/overview.md}}]'),
    });

    expect(() => loadComponentSpecs(root)).toThrow('leaves the repository');
  });

  it('should reject a Markdown tab whose source kind is a preview', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec('[{id: guidelines, source: {kind: web-preview, path: ./overview.html}}]'),
    });

    expect(() => loadComponentSpecs(root)).toThrow('source kind must be "markdown"');
  });

  it('should reject a react preview that names another component', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}, {id: react-preview, source: {kind: react-preview, component: Card}}]`),
      [BUTTON_OVERVIEW]: '# Button\n',
      'packages/web-react/src/components/Button/preview/index.ts': 'export {};\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow('source component must be "Button", got "Card"');
  });

  it('should reject a react preview without a preview module', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(
        `[${GUIDELINES}, {id: react-preview, source: {kind: react-preview, component: Button}}]`,
      ),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow(
      'preview module "packages/web-react/src/components/Button/preview/index.ts" does not exist',
    );
  });

  it('should reject a component listed in the global spec twice', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': indexListing(
        './components/button/Button.dsds.yaml',
        'components/button/Button.dsds.yaml',
      ),
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}]`),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow('component "button" is listed more than once');
  });

  it('should reject a tab that is listed twice', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}, ${GUIDELINES}]`),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow(
      'component "button", tab "guidelines": tab is listed more than once.',
    );
  });

  it('should read a placeholder tab and keep it in the tab list', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec('[{id: guidelines, placeholder: true, source: {kind: markdown, path: ./overview.md}}]'),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(getComponentSpec('button', root)?.tabs).toEqual([
      {
        id: 'guidelines',
        placeholder: true,
        source: { kind: 'markdown', path: path.join(root, BUTTON_OVERVIEW) },
      },
    ]);
  });

  it('should not mark a tab as a placeholder unless the spec says so', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}]`),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(getComponentSpec('button', root)?.tabs[0]).not.toHaveProperty('placeholder');
  });

  it('should reject a placeholder that is not a boolean', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(
        '[{id: guidelines, placeholder: "yes", source: {kind: markdown, path: ./overview.md}}]',
      ),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow(
      'component "button", tab "guidelines": "placeholder" must be true or false.',
    );
  });

  it('should reject an absolute source path', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec('[{id: guidelines, source: {kind: markdown, path: /etc/overview.md}}]'),
    });

    expect(() => loadComponentSpecs(root)).toThrow(
      'source path must be relative to the spec file, got "/etc/overview.md"',
    );
  });

  it.each([
    ['a Markdown tab', '{id: design, source: {kind: markdown, path: ./design.txt}}', '".md"'],
    ['a web preview tab', '{id: web-preview, source: {kind: web-preview, path: ./preview.md}}', '".html"'],
  ])('should reject %s whose source file has the wrong extension', async (_, tab, extension) => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}, ${tab}]`),
      [BUTTON_OVERVIEW]: '# Button\n',
      'docs/components/button/design.txt': 'Button\n',
      'docs/components/button/preview.md': '# Button\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow(`must end with ${extension}`);
  });

  it('should reject a global spec with another schema version', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX.replace('0.25.1', '0.24.0'),
      [BUTTON_SPEC]: buttonSpec(`[${GUIDELINES}]`),
      [BUTTON_OVERVIEW]: '# Button\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow('must be a DSDS base document with schemaVersion "0.25.1"');
  });

  it('should reject a spec without the docsite extension', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: 'kind: component\nid: button\nname: Button\ndescription: Button allows users to take actions.\n',
    });

    expect(() => loadComponentSpecs(root)).toThrow('"$extensions.spirit.docsite" is required');
  });

  it('should reject a spec that lists no tabs', async () => {
    const root = await createRepo({
      'docs/spirit.dsds.yaml': INDEX,
      [BUTTON_SPEC]: buttonSpec('[]'),
    });

    expect(() => loadComponentSpecs(root)).toThrow('"$extensions.spirit.docsite.tabs" must list tabs');
  });

  it('should reject a global spec ref whose file does not exist', async () => {
    const root = await createRepo({ 'docs/spirit.dsds.yaml': INDEX });

    expect(() => loadComponentSpecs(root)).toThrow(
      'docs/spirit.dsds.yaml: "./components/button/Button.dsds.yaml" does not exist.',
    );
  });
});
