import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildReadmes, writeReadme } from '../build';

// Prettier does not load in Jest, `yarn readme:check` runs the real formatter on the repository.
jest.mock('../formatMarkdown', () => ({ formatMarkdown: async (markdown: string) => markdown }));

const roots: string[] = [];

afterAll(() => roots.forEach((root) => rmSync(root, { recursive: true, force: true })));

const write = (root: string, file: string, contents: string) => {
  mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  writeFileSync(path.join(root, file), contents);
};

const createRepo = (): string => {
  const root = mkdtempSync(path.join(os.tmpdir(), 'readme-build-'));

  roots.push(root);

  write(
    root,
    'docs/components/button/component.dsds.yaml',
    `kind: component
id: button
name: Button
description: Button allows users to take actions.
$extensions:
  spirit.readme:
    web:
      output: ../../../packages/web/Button/README.md
      parts:
        - section: web/basic-usage
        - global: footer
`,
  );
  write(
    root,
    'docs/components/button/sections/web/basic-usage.md',
    '## Basic Usage\n\n```html\n<button></button>\n```\n',
  );
  write(root, 'docs/sections/footer.md', 'See [the docs][docs].\n\n[docs]: https://example.com/docs\n');

  return root;
};

const expected = `# Button

Button allows users to take actions.

## Basic Usage

\`\`\`html
<button></button>
\`\`\`

See [the docs][docs].

[docs]: https://example.com/docs
`;

describe('buildReadmes', () => {
  it('should mark a README stale when the file is missing', async () => {
    const root = createRepo();
    const [status] = await buildReadmes(root);

    expect(status?.stale).toBe(true);
    expect(status?.content).toBe(expected);
  });

  it('should mark a README up to date after it is written', async () => {
    const root = createRepo();
    const [status] = await buildReadmes(root);

    if (status) {
      writeReadme(status);
    }

    expect(readFileSync(path.join(root, 'packages/web/Button/README.md'), 'utf8')).toBe(expected);
    expect((await buildReadmes(root)).map(({ stale }) => stale)).toEqual([false]);
  });

  it('should mark a README stale when someone edits it by hand', async () => {
    const root = createRepo();
    const [status] = await buildReadmes(root);

    if (status) {
      writeReadme(status);
    }

    write(root, 'packages/web/Button/README.md', `${expected}\nExtra line.\n`);

    expect((await buildReadmes(root)).map(({ stale }) => stale)).toEqual([true]);
  });

  it('should mark a README stale when a section changes', async () => {
    const root = createRepo();
    const [status] = await buildReadmes(root);

    if (status) {
      writeReadme(status);
    }

    write(root, 'docs/components/button/sections/web/basic-usage.md', '## Basic Usage\n\nChanged.\n');

    expect((await buildReadmes(root)).map(({ stale }) => stale)).toEqual([true]);
  });

  it('should fail when the requested component has no README configured', async () => {
    await expect(buildReadmes(createRepo(), 'tag')).rejects.toThrow(
      'component "tag" has no "spirit.readme" in its spec.',
    );
  });
});
