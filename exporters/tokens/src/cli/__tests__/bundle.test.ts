import { execFile } from 'node:child_process';
import { copyFile, mkdtemp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const bundlePath = path.resolve(__dirname, '../../../dist/standalone.mjs');

describe('standalone CLI bundle', () => {
  let isolatedDirectory: string;
  let isolatedBundle: string;

  beforeEach(async () => {
    // Node resolves the imports of a bundle from its own location, so run a copy outside the monorepo like the workflow.
    isolatedDirectory = await mkdtemp(path.join(os.tmpdir(), 'spirit-tokens-bundle-'));
    isolatedBundle = path.join(isolatedDirectory, 'standalone.mjs');

    if (existsSync(bundlePath)) {
      await copyFile(bundlePath, isolatedBundle);
    }
  });

  afterEach(async () => {
    await rm(isolatedDirectory, { recursive: true, force: true });
  });

  it('should start without the monorepo node_modules', async () => {
    expect(existsSync(bundlePath)).toBe(true);

    const { stdout: help } = await execFileAsync(process.execPath, [isolatedBundle, '--help'], {
      cwd: isolatedDirectory,
      timeout: 10_000,
    });
    const { stdout: deliverHelp } = await execFileAsync(process.execPath, [isolatedBundle, 'deliver', '--help'], {
      cwd: isolatedDirectory,
      timeout: 10_000,
    });

    expect(help).toContain('sync');
    expect(help).toContain('deliver');
    expect(deliverHelp).toContain('--branch');
  });

  it('should exit with a message for a missing repository root', async () => {
    await expect(
      execFileAsync(process.execPath, [isolatedBundle, 'sync'], { cwd: isolatedDirectory, timeout: 10_000 }),
    ).rejects.toMatchObject({
      stderr: expect.stringContaining('--repository-root is required.'),
    });
  });
});
