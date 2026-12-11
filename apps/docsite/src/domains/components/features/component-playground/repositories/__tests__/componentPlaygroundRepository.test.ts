import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { getComponentPlayground } from '../componentPlaygroundRepository';

describe('getComponentPlayground', () => {
  const writePlayground = async (raw: string) => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'component-playground-'));
    const docsDir = path.join(root, 'packages/web-react/src/components/Button/docs');

    await fs.mkdir(docsDir, { recursive: true });
    await fs.writeFile(path.join(docsDir, 'playground.json'), raw, 'utf8');

    return root;
  };

  it('should return null for a broken control', async () => {
    const broken = await writePlayground(JSON.stringify({ component: 'Button', controls: [{ name: 'color' }] }));

    await expect(getComponentPlayground('button', broken)).resolves.toBeNull();
  });

  it('returns null for invalid JSON', async () => {
    const root = await writePlayground('{');

    await expect(getComponentPlayground('button', root)).resolves.toBeNull();
  });

  it('returns a valid playground', async () => {
    const root = await writePlayground(
      JSON.stringify({
        component: 'Button',
        controls: [{ name: 'isDisabled', type: 'boolean' }],
        storybookUrl: 'https://example.com/storybook',
      }),
    );

    await expect(getComponentPlayground('button', root)).resolves.toEqual({
      storybookUrl: 'https://example.com/storybook',
      playground: {
        component: 'Button',
        controls: [{ name: 'isDisabled', type: 'boolean' }],
        storybookUrl: 'https://example.com/storybook',
      },
    });
  });

  it('should read the Button playground from the repository', async () => {
    const playground = await getComponentPlayground('button');

    expect(playground?.playground?.component).toBe('Button');
    expect(playground?.playground?.controls.length).toBeGreaterThan(0);
  });

  it('should return links without a playground for a component that is not registered', async () => {
    const root = await writePlayground(
      JSON.stringify({ component: 'Missing', figmaUrl: 'https://www.figma.com/design/abc/Kit?node-id=1-2' }),
    );

    await expect(getComponentPlayground('button', root)).resolves.toEqual({
      figmaUrl: 'https://www.figma.com/design/abc/Kit?node-id=1-2',
      playground: null,
    });
  });

  it('should read the Figma link of a component without a playground from the repository', async () => {
    await expect(getComponentPlayground('tabs')).resolves.toEqual({
      figmaUrl: expect.stringMatching(/^https:\/\/www\.figma\.com\/design\/.+node-id=\d+-\d+$/),
      playground: null,
    });
  });
});
