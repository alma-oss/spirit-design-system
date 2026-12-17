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

  it('should return the Storybook link of a registered component without controls', async () => {
    const root = await writeDocsConfig(
      JSON.stringify({ component: 'Button', storybookUrl: 'https://example.com/storybook' }),
    );

    await expect(getComponentMetadata('button', root)).resolves.toEqual({
      storybookUrl: 'https://example.com/storybook',
    });
  });

  it('should keep the Storybook link of a registered component with broken controls', async () => {
    const root = await writeDocsConfig(
      JSON.stringify({
        component: 'Button',
        controls: [{ name: 'color' }],
        storybookUrl: 'https://example.com/storybook',
      }),
    );

    await expect(getComponentMetadata('button', root)).resolves.toEqual({
      storybookUrl: 'https://example.com/storybook',
    });
  });

  it('should return null for invalid JSON, a missing file, or an invalid slug', async () => {
    const root = await writeDocsConfig('{');

    await expect(getComponentMetadata('button', root)).resolves.toBeNull();
    await expect(getComponentMetadata('tabs', root)).resolves.toBeNull();
    await expect(getComponentMetadata('../button', root)).resolves.toBeNull();
  });
});
