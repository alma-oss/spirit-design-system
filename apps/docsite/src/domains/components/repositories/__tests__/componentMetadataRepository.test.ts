import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { getComponentMetadata } from '../componentMetadataRepository';

describe('getComponentMetadata', () => {
  const writeDocsConfig = async (raw: string) => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'component-metadata-'));
    const docsDir = path.join(root, 'packages/web-react/src/components/Button/docs');

    await fs.mkdir(docsDir, { recursive: true });
    await fs.writeFile(path.join(docsDir, 'playground.json'), raw, 'utf8');

    return root;
  };

  it('should return the Figma link of a registered component without controls', async () => {
    const root = await writeDocsConfig(
      JSON.stringify({ component: 'Button', figmaUrl: 'https://www.figma.com/design/abc/Kit?node-id=1-2' }),
    );

    await expect(getComponentMetadata('button', root)).resolves.toEqual({
      figmaUrl: 'https://www.figma.com/design/abc/Kit?node-id=1-2',
    });
  });

  it('should keep the links and hidden tabs of a registered component with broken controls', async () => {
    const root = await writeDocsConfig(
      JSON.stringify({
        component: 'Button',
        controls: [{ name: 'color' }],
        figmaUrl: 'https://example.com/figma',
        hiddenTabs: ['web-preview'],
      }),
    );

    await expect(getComponentMetadata('button', root)).resolves.toEqual({
      figmaUrl: 'https://example.com/figma',
      hiddenTabs: ['web-preview'],
    });
  });

  it('should return null for invalid JSON, a missing file, or an invalid slug', async () => {
    const root = await writeDocsConfig('{');

    await expect(getComponentMetadata('button', root)).resolves.toBeNull();
    await expect(getComponentMetadata('tabs', root)).resolves.toBeNull();
    await expect(getComponentMetadata('../button', root)).resolves.toBeNull();
  });

  it('should read the Figma link of a component without a playground from the repository', async () => {
    await expect(getComponentMetadata('tabs')).resolves.toEqual({
      figmaUrl: expect.stringMatching(/^https:\/\/www\.figma\.com\/design\/.+node-id=\d+-\d+$/),
    });
  });
});
